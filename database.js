const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mongoose = require("mongoose");

const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "tracker_db.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Local JSON file helpers
function initLocalDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = {
      users: [],
      trackerStates: {},
      sessions: {},
      supportTickets: [],
      bannedEmails: {}
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
  }
}

function readLocalDb() {
  initLocalDb();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw);
    parsed.bannedEmails = parsed.bannedEmails || {};
    return parsed;
  } catch (err) {
    console.error("Error reading local database file:", err);
    return { users: [], trackerStates: {}, sessions: {}, supportTickets: [], bannedEmails: {} };
  }
}

function writeLocalDb(data) {
  const tempFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tempFile, DB_FILE);
}

function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
}

// MongoDB Schemas
const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  salt: { type: String, required: true },
  hash: { type: String, required: true },
  avatarUrl: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

const trackerStateSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  dailyTasks: { type: mongoose.Schema.Types.Mixed, default: {} },
  goals: { type: mongoose.Schema.Types.Mixed, default: [] },
  notes: { type: mongoose.Schema.Types.Mixed, default: [] },
  journal: { type: mongoose.Schema.Types.Mixed, default: [] },
  rewards: { type: mongoose.Schema.Types.Mixed, default: {} },
  quizRewards: { type: mongoose.Schema.Types.Mixed, default: [] },
  quizDailyUsage: { type: mongoose.Schema.Types.Mixed, default: null },
  trophies: { type: Number, default: 0 },
  trophyTransfers: { type: mongoose.Schema.Types.Mixed, default: [] },
  mysteryBox: { type: mongoose.Schema.Types.Mixed, default: { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] } },
  inventory: { type: mongoose.Schema.Types.Mixed, default: { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false } },
  lastActiveDate: { type: String },
  lastReminderDate: { type: String, default: null },
  recentPenalty: { type: mongoose.Schema.Types.Mixed, default: null },
  updatedAt: { type: Date, default: Date.now }
});

const sessionSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  user: {
    id: String,
    name: String,
    email: String,
    avatarUrl: String
  },
  createdAt: { type: Date, default: Date.now, expires: "30d" }
});

const supportTicketSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  email: { type: String, default: "anonymous" },
  name: { type: String, default: "Anonymous User" },
  category: { type: String, default: "General" },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  otp: { type: String, required: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, expires: "10m" }
});

const bannedEmailSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  reason: { type: String, default: "Violation of rules" },
  bannedAt: { type: Date, default: Date.now }
});

const UserModel = mongoose.models.User || mongoose.model("User", userSchema);
const TrackerStateModel = mongoose.models.TrackerState || mongoose.model("TrackerState", trackerStateSchema);
const SessionModel = mongoose.models.Session || mongoose.model("Session", sessionSchema);
const SupportTicketModel = mongoose.models.SupportTicket || mongoose.model("SupportTicket", supportTicketSchema);
const OtpModel = mongoose.models.Otp || mongoose.model("Otp", otpSchema);
const BannedEmailModel = mongoose.models.BannedEmail || mongoose.model("BannedEmail", bannedEmailSchema);

let isMongoConnected = false;
const localOtpStore = new Map();

// Inactivity check (Trophies and titles are 100% permanent and NEVER deducted)
function applyInactivityPenalty(state) {
  if (!state) return { state, penalty: null };
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (!state.lastActiveDate) {
    state.lastActiveDate = todayStr;
  }
  // User trophies and titles are strictly permanent and immutable across logins
  return { state, penalty: null };
}

async function init() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log("ℹ️ MONGODB_URI not provided. Using local JSON storage (data/tracker_db.json).");
    return;
  }

  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    isMongoConnected = true;
    console.log("✅ Successfully connected to MongoDB Atlas!");

    try {
      const count = await UserModel.countDocuments();
      if (count === 0) {
        const local = readLocalDb();
        if (local.users && local.users.length > 0) {
          console.log(`Migrating ${local.users.length} users to MongoDB...`);
          for (const u of local.users) {
            await UserModel.create(u);
          }
          for (const [email, state] of Object.entries(local.trackerStates || {})) {
            await TrackerStateModel.create({ email, ...state });
          }
          console.log("✅ Migration from local JSON to MongoDB completed!");
        }
      }
    } catch (migErr) {
      console.warn("Migration notice:", migErr.message);
    }
    try {
      await applySketchpapaUpdate();
    } catch (sketchErr) {
      console.warn("Sketchpapa sync notice:", sketchErr.message);
    }
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    console.log("⚠️ Falling back to local JSON storage.");
    isMongoConnected = false;
    try {
      await applySketchpapaUpdate();
    } catch (e) {}
  }
}

async function applySketchpapaUpdate() {
  const targetEmail = "sketchpapa69@gmail.com";
  try {
    const now = new Date();
    const totalDays = 77;
    const targetTrophies = 80;

    if (isMongoConnected) {
      const existing = await TrackerStateModel.findOne({ email: targetEmail }).lean();
      const existingRewardsCount = existing?.rewards ? Object.keys(existing.rewards).length : 0;
      if (existing && existingRewardsCount >= 77 && (existing.trophies || 0) >= 80) {
        console.log(`ℹ️ [MongoDB] ${targetEmail} is already initialized with ${existingRewardsCount} days and ${existing.trophies} trophies. Preserving state.`);
        return { success: true, trophies: existing.trophies, days: existingRewardsCount };
      }
    } else {
      const db = readLocalDb();
      const existing = db.trackerStates ? db.trackerStates[targetEmail] : null;
      const existingRewardsCount = existing?.rewards ? Object.keys(existing.rewards).length : 0;
      if (existing && existingRewardsCount >= 77 && (existing.trophies || 0) >= 80) {
        console.log(`ℹ️ [Local] ${targetEmail} is already initialized with ${existingRewardsCount} days and ${existing.trophies} trophies. Preserving state.`);
        return { success: true, trophies: existing.trophies, days: existingRewardsCount };
      }
    }

    const dailyTasks = {};
    const rewards = {};

    const starterTaskList = [
      { id: 1, label: "Gym / Workout", icon: "⌁", type: "fitness", done: true },
      { id: 2, label: "Coding Practice", icon: "‹/›", type: "learning", done: true },
      { id: 3, label: "GrindNation Work", icon: "▣", type: "focus", done: true },
      { id: 4, label: "Journaling", icon: "▤", type: "mindset", done: true },
      { id: 5, label: "Meditation / Detox", icon: "◒", type: "mindset", done: true },
      { id: 6, label: "Water Intake", icon: "◈", type: "fitness", done: true }
    ];

    for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
      const daysAgo = totalDays - dayNum;
      const d = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
      const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

      dailyTasks[dateKey] = starterTaskList.map((t, idx) => ({ ...t, id: dayNum * 100 + idx, done: true }));

      // 74 days of 1 trophy + 3 days of 2 trophies = exactly 80 trophies
      let dayTrophies = 1;
      if (dayNum >= 75) dayTrophies = 2;

      rewards[dateKey] = {
        day: dayNum,
        trophiesEarned: dayTrophies,
        quote: `Day ${dayNum} conquered! Unbroken discipline builds legendary character.`,
        author: `DAY ${dayNum} · 751-DAY QUEST`,
        completedAt: d.toISOString()
      };
    }

    if (isMongoConnected) {
      // Ensure user exists in UserModel if not present
      const userExists = await UserModel.findOne({ email: targetEmail });
      if (!userExists) {
        const crypto = require("crypto");
        const salt = crypto.randomBytes(16).toString("hex");
        const hash = crypto.pbkdf2Sync("grind123", salt, 1000, 64, "sha512").toString("hex");
        await UserModel.create({
          id: `usr_${Date.now()}`,
          name: "Deepak",
          email: targetEmail,
          salt,
          hash,
          createdAt: new Date().toISOString()
        });
      }

      const existingDoc = await TrackerStateModel.findOne({ email: targetEmail }).lean();
      const preservedTransfers = Array.isArray(existingDoc?.trophyTransfers) ? existingDoc.trophyTransfers : [];
      const preservedMysteryBox = existingDoc?.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] };
      const preservedInventory = existingDoc?.inventory || { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false };

      await TrackerStateModel.findOneAndUpdate(
        { email: targetEmail },
        {
          $set: {
            dailyTasks: dailyTasks,
            rewards: rewards,
            trophies: targetTrophies,
            quizRewards: existingDoc?.quizRewards || [],
            quizDailyUsage: existingDoc?.quizDailyUsage || null,
            trophyTransfers: preservedTransfers,
            mysteryBox: preservedMysteryBox,
            inventory: preservedInventory,
            lastActiveDate: now.toISOString().slice(0, 10),
            updatedAt: new Date()
          }
        },
        { upsert: true, new: true }
      );
      console.log(`✅ [MongoDB] Successfully updated ${targetEmail} to 80 trophies and 77 days!`);
    }

    // Also update local JSON storage
    const db = readLocalDb();
    if (!db.users.find(u => u.email.toLowerCase() === targetEmail)) {
      db.users.push({
        id: `usr_local_${Date.now()}`,
        name: "Deepak",
        email: targetEmail,
        salt: "localsalt",
        hash: "localhash",
        createdAt: new Date().toISOString()
      });
    }
    if (!db.trackerStates) db.trackerStates = {};
    const existingLocalState = db.trackerStates[targetEmail] || {};
    db.trackerStates[targetEmail] = {
      ...existingLocalState,
      dailyTasks: dailyTasks,
      rewards: rewards,
      trophies: targetTrophies,
      quizRewards: existingLocalState.quizRewards || [],
      trophyTransfers: existingLocalState.trophyTransfers || [],
      mysteryBox: existingLocalState.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] },
      inventory: existingLocalState.inventory || { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false },
      lastActiveDate: now.toISOString().slice(0, 10),
      updatedAt: now.toISOString()
    };
    writeLocalDb(db);
    console.log(`✅ [Local] Successfully updated ${targetEmail} to 80 trophies and 77 days!`);
    return { success: true, trophies: targetTrophies, days: totalDays };
  } catch (err) {
    console.error("applySketchpapaUpdate error:", err);
    return { success: false, error: err.message };
  }
}

const SHOP_CATALOG = [
  // 1. Famous Anime Characters (1-2 iconic fighters from each top anime)
  {
    id: "char_naruto",
    name: "Naruto Uzumaki",
    subtitle: "Naruto Shippuden · Sage Mode",
    category: "character",
    rarity: "RARE",
    price: 15,
    icon: "🦊",
    kanji: "忍",
    accent: "#ff8c00",
    description: "Never goes back on his word. Fuel your 751-day ninja way with relentless grit.",
    repeatable: false
  },
  {
    id: "char_itachi",
    name: "Itachi Uchiha",
    subtitle: "Naruto Shippuden · Mangekyo Sharingan",
    category: "character",
    rarity: "EPIC",
    price: 45,
    icon: "🦅",
    kanji: "写",
    accent: "#ef4444",
    description: "Silent sacrifice, supreme composure, and crystal-clear vision under pressure.",
    repeatable: false
  },
  {
    id: "char_tanjiro",
    name: "Tanjiro Kamado",
    subtitle: "Demon Slayer · Hinokami Kagura",
    category: "character",
    rarity: "RARE",
    price: 20,
    icon: "🌊",
    kanji: "日",
    accent: "#f97316",
    description: "Total concentration breathing through every tough workout and study session.",
    repeatable: false
  },
  {
    id: "char_rengoku",
    name: "Kyojuro Rengoku",
    subtitle: "Demon Slayer · Flame Hashira",
    category: "character",
    rarity: "EPIC",
    price: 35,
    icon: "🔥",
    kanji: "炎",
    accent: "#fb7185",
    description: "Set your heart ablaze! Zero excuses until every daily task is conquered.",
    repeatable: false
  },
  {
    id: "char_zoro",
    name: "Roronoa Zoro",
    subtitle: "One Piece · King of Hell",
    category: "character",
    rarity: "RARE",
    price: 25,
    icon: "⚔️",
    kanji: "剣",
    accent: "#22c55e",
    description: "Nothing happened. Carries the heaviest discipline when nobody else is watching.",
    repeatable: false
  },
  {
    id: "char_luffy",
    name: "Monkey D. Luffy",
    subtitle: "One Piece · Gear 5 Sun God",
    category: "character",
    rarity: "LEGENDARY",
    price: 60,
    icon: "👒",
    kanji: "王",
    accent: "#f8fafc",
    description: "Fearless conqueror energy chasing the #1 Pirate King spot on the leaderboard.",
    repeatable: false
  },
  {
    id: "char_vegeta",
    name: "Vegeta",
    subtitle: "Dragon Ball Super · Ultra Ego",
    category: "character",
    rarity: "EPIC",
    price: 40,
    icon: "👑",
    kanji: "誇",
    accent: "#a855f7",
    description: "Saiyan Prince pride: trains harder every single day to surpass everyone above.",
    repeatable: false
  },
  {
    id: "char_goku",
    name: "Son Goku",
    subtitle: "Dragon Ball Super · Ultra Instinct",
    category: "character",
    rarity: "LEGENDARY",
    price: 50,
    icon: "⚡",
    kanji: "超",
    accent: "#eab308",
    description: "Breaks past every limit wall and awakens a blinding silver-gold aura.",
    repeatable: false
  },
  {
    id: "char_levi",
    name: "Levi Ackerman",
    subtitle: "Attack on Titan · Survey Captain",
    category: "character",
    rarity: "EPIC",
    price: 35,
    icon: "🗡️",
    kanji: "翼",
    accent: "#14b8a6",
    description: "Humanity's strongest soldier: cold precision, zero excuses, unmatched execution.",
    repeatable: false
  },
  {
    id: "char_eren",
    name: "Eren Yeager",
    subtitle: "Attack on Titan · Founding Titan",
    category: "character",
    rarity: "EPIC",
    price: 45,
    icon: "⚡",
    kanji: "進",
    accent: "#10b981",
    description: "Keep moving forward until all obstacles and procrastination are destroyed.",
    repeatable: false
  },
  {
    id: "char_gojo",
    name: "Satoru Gojo",
    subtitle: "Jujutsu Kaisen · Limitless Six Eyes",
    category: "character",
    rarity: "LEGENDARY",
    price: 55,
    icon: "🔮",
    kanji: "∞",
    accent: "#38bdf8",
    description: "Domain Expansion: Infinite Void. Throughout heaven and earth, you alone are locked in.",
    repeatable: false
  },
  {
    id: "char_sukuna",
    name: "Ryomen Sukuna",
    subtitle: "Jujutsu Kaisen · King of Curses",
    category: "character",
    rarity: "MYTHIC",
    price: 85,
    icon: "👹",
    kanji: "呪",
    accent: "#f43f5e",
    description: "Malevolent Shrine mythic presence reserved for grinders who dominate every arena.",
    repeatable: false
  },
  {
    id: "char_jinwoo",
    name: "Sung Jin-Woo",
    subtitle: "Solo Leveling · Shadow Monarch",
    category: "character",
    rarity: "LEGENDARY",
    price: 70,
    icon: "👤",
    kanji: "影",
    accent: "#c084fc",
    description: "The System chose you. Arise and command an unstoppable streak across all 751 days.",
    repeatable: false
  },
  {
    id: "char_ichigo",
    name: "Ichigo Kurosaki",
    subtitle: "Bleach · True Bankai",
    category: "character",
    rarity: "EPIC",
    price: 50,
    icon: "🌙",
    kanji: "斬",
    accent: "#fb923c",
    description: "Unleashes Getsuga Tenshou focus to slice right through daily resistance.",
    repeatable: false
  },

  // 2. Customized Titles
  {
    id: "title_forged",
    name: "Forge Your Own Custom Title",
    subtitle: "1-of-1 Personalized Title",
    category: "title",
    rarity: "LEGENDARY",
    price: 35,
    icon: "✍️",
    accent: "#f59e0b",
    description: "Write your own custom title (up to 28 characters) and equip it on your profile & leaderboard!",
    repeatable: true,
    customizable: true
  },
  {
    id: "title_lonewolf",
    name: "Silent Alpha",
    subtitle: "Custom Profile Title",
    category: "title",
    rarity: "COMMON",
    price: 12,
    icon: "🐺",
    accent: "#94a3b8",
    description: "Equippable title: Silent Alpha. Work in silence, let your vault speak.",
    repeatable: false
  },
  {
    id: "title_hashira",
    name: "Hashira of Focus",
    subtitle: "Custom Profile Title",
    category: "title",
    rarity: "RARE",
    price: 18,
    icon: "🔥",
    accent: "#fb7185",
    description: "Equippable title: Hashira of Focus. Peak pillar-grade daily discipline.",
    repeatable: false
  },
  {
    id: "title_hokage",
    name: "Grind Hokage",
    subtitle: "Custom Profile Title",
    category: "title",
    rarity: "RARE",
    price: 20,
    icon: "🍃",
    accent: "#f97316",
    description: "Equippable title: Grind Hokage. Leader of the Hidden Consistency Village.",
    repeatable: false
  },
  {
    id: "title_monarch",
    name: "Shadow Monarch",
    subtitle: "Custom Profile Title",
    category: "title",
    rarity: "EPIC",
    price: 25,
    icon: "👑",
    accent: "#c084fc",
    description: "Equippable title: Shadow Monarch. Arise above every missed habit.",
    repeatable: false
  },
  {
    id: "title_saiyan",
    name: "Ultra Instinct Grinder",
    subtitle: "Custom Profile Title",
    category: "title",
    rarity: "LEGENDARY",
    price: 40,
    icon: "⚡",
    accent: "#facc15",
    description: "Equippable title: Ultra Instinct Grinder. Effortless autonomous execution.",
    repeatable: false
  },
  {
    id: "title_sovereign",
    name: "Cosmic Sovereign",
    subtitle: "Custom Profile Title",
    category: "title",
    rarity: "MYTHIC",
    price: 75,
    icon: "🌌",
    accent: "#38bdf8",
    description: "Equippable title: Cosmic Sovereign. Ultimate prestige across all 751 days.",
    repeatable: false
  },

  // 3. Profile Auras & Name Frames
  {
    id: "aura_cyber",
    name: "Cyber Neon Frame",
    subtitle: "Animated Profile Aura",
    category: "aura",
    rarity: "RARE",
    price: 22,
    icon: "💠",
    accent: "#06b6d4",
    description: "Wraps your profile card, avatar, and leaderboard entry in an electric cyan neon pulse.",
    repeatable: false
  },
  {
    id: "aura_crimson",
    name: "Crimson Sharingan Aura",
    subtitle: "Animated Battle Aura",
    category: "aura",
    rarity: "EPIC",
    price: 40,
    icon: "🩸",
    accent: "#ef4444",
    description: "Fierce crimson-black battle aura that radiates pure intensity on your name & avatar.",
    repeatable: false
  },
  {
    id: "aura_golden",
    name: "Super Golden Aura",
    subtitle: "Radiant Saiyan Glow",
    category: "aura",
    rarity: "LEGENDARY",
    price: 55,
    icon: "✨",
    accent: "#fbbf24",
    description: "Supercharged golden shimmer effect around your profile and leaderboard badge.",
    repeatable: false
  },
  {
    id: "aura_void",
    name: "Void Monarch Aura",
    subtitle: "Mythic Shadow Mist",
    category: "aura",
    rarity: "MYTHIC",
    price: 80,
    icon: "🟣",
    accent: "#a855f7",
    description: "Royal violet eclipse glow reserved for top-tier warriors.",
    repeatable: false
  },

  // 4. Power-Ups & Relics
  {
    id: "boost_shield",
    name: "Streak Freeze Shield",
    subtitle: "Inactivity Protection Consumable",
    category: "booster",
    rarity: "RARE",
    price: 15,
    icon: "🛡️",
    accent: "#3b82f6",
    description: "Keep in Inventory as a discipline shield & safety emblem for your quest.",
    repeatable: true
  },
  {
    id: "boost_luck",
    name: "Mystery Box 2x Luck Elixir",
    subtitle: "Active Mystery Box Booster",
    category: "booster",
    rarity: "EPIC",
    price: 18,
    icon: "🍀",
    accent: "#22c55e",
    description: "Activate from Inventory before opening your Daily Mystery Box for guaranteed Rare/Epic/Legendary odds!",
    repeatable: true
  },
  {
    id: "relic_katana",
    name: "Obsidian Katana Relic",
    subtitle: "Collectible Vault Relic",
    category: "relic",
    rarity: "EPIC",
    price: 30,
    icon: "🗡️",
    accent: "#64748b",
    description: "A razor-sharp obsidian blade displayed inside your Inventory showcase.",
    repeatable: false
  },
  {
    id: "relic_dragon",
    name: "Imperial Dragon Relic",
    subtitle: "Mythic Trophy Collectible",
    category: "relic",
    rarity: "MYTHIC",
    price: 100,
    icon: "🐉",
    accent: "#f59e0b",
    description: "A golden dragon statue crafted for legends who conquer hundreds of quests.",
    repeatable: false
  }
];

function normalizeInventory(rawInv) {
  const base = (rawInv && typeof rawInv === "object") ? rawInv : {};
  const items = Array.isArray(base.items) ? base.items.filter(Boolean) : [];
  const purchases = Array.isArray(base.purchases) ? base.purchases.filter(Boolean) : [];
  const equippedRaw = (base.equipped && typeof base.equipped === "object") ? base.equipped : {};
  return {
    items,
    purchases,
    equipped: {
      character: equippedRaw.character || null,
      title: equippedRaw.title || null,
      aura: equippedRaw.aura || null
    },
    activeLuckBoost: !!base.activeLuckBoost
  };
}

function resolveEquippedCosmetics(inv) {
  const norm = normalizeInventory(inv);
  let character = null;
  let titleText = null;
  let aura = null;

  if (norm.equipped.character) {
    const ownedChar = norm.items.find(i => i.itemId === norm.equipped.character || i.uid === norm.equipped.character);
    if (ownedChar) {
      const cat = SHOP_CATALOG.find(c => c.id === ownedChar.itemId);
      character = { itemId: ownedChar.itemId, name: cat?.name || ownedChar.name, icon: cat?.icon || "🎌", kanji: cat?.kanji || "", accent: cat?.accent || "#a855f7" };
    }
  }
  if (norm.equipped.title) {
    const ownedTitle = norm.items.find(i => i.uid === norm.equipped.title || i.itemId === norm.equipped.title);
    if (ownedTitle) {
      titleText = ownedTitle.customText || ownedTitle.name;
    }
  }
  if (norm.equipped.aura) {
    const ownedAura = norm.items.find(i => i.itemId === norm.equipped.aura || i.uid === norm.equipped.aura);
    if (ownedAura) {
      aura = ownedAura.itemId;
    }
  }
  return { character, titleText, aura };
}

// Auto-initialize connection
init();

module.exports = {
  SHOP_CATALOG,
  applySketchpapaUpdate,
  isMongoActive() {
    return isMongoConnected;
  },

  async findUserByEmail(email) {
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      return await UserModel.findOne({ email: cleanEmail }).lean();
    }
    const db = readLocalDb();
    return db.users.find((u) => u.email.toLowerCase() === cleanEmail) || null;
  },

  async getAllUsers() {
    if (isMongoConnected) {
      return await UserModel.find({}, "id name email createdAt").lean();
    }
    const db = readLocalDb();
    return (db.users || []).map((u) => ({ id: u.id, name: u.name, email: u.email, createdAt: u.createdAt }));
  },

  async createUser(name, email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const parts = cleanEmail.split("@");
    if (parts.length !== 2 || parts[0].length < 1 || parts[1] !== "gmail.com") {
      throw new Error("Only @gmail.com email addresses are allowed.");
    }
    if (await this.isEmailBanned(cleanEmail)) {
      throw new Error("This email has been permanently banned from accessing Daily Grind Tracker.");
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const hash = hashPassword(password, salt);
    const user = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: cleanEmail,
      salt,
      hash,
      avatarUrl: "",
      createdAt: new Date().toISOString()
    };

    const todayStr = new Date().toISOString().slice(0, 10);

    if (isMongoConnected) {
      const exists = await UserModel.findOne({ email: cleanEmail });
      if (exists) {
        throw new Error("An account with this email already exists.");
      }
      await UserModel.create(user);
      await TrackerStateModel.create({
        email: cleanEmail,
        dailyTasks: {},
        goals: [],
        notes: [],
        journal: [],
        rewards: {},
        trophies: 0,
        lastActiveDate: todayStr,
        recentPenalty: null,
        updatedAt: new Date()
      });
      return { id: user.id, name: user.name, email: user.email, avatarUrl: "" };
    }

    const db = readLocalDb();
    if (db.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      throw new Error("An account with this email already exists.");
    }
    db.users.push(user);
    db.trackerStates[cleanEmail] = {
      dailyTasks: {},
      goals: [],
      notes: [],
      journal: [],
      rewards: {},
      trophies: 0,
      lastActiveDate: todayStr,
      recentPenalty: null,
      updatedAt: new Date().toISOString()
    };
    writeLocalDb(db);
    return { id: user.id, name: user.name, email: user.email, avatarUrl: "" };
  },

  async verifyUser(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    if (await this.isEmailBanned(cleanEmail)) {
      throw new Error("This account has been permanently suspended by the website administrator.");
    }

    let user;
    if (isMongoConnected) {
      user = await UserModel.findOne({ email: cleanEmail }).lean();
    } else {
      const db = readLocalDb();
      user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
    }

    if (!user) {
      throw new Error("That email or password doesn’t match.");
    }
    const checkHash = hashPassword(password, user.salt);
    if (checkHash !== user.hash) {
      throw new Error("That email or password doesn’t match.");
    }
    return { id: user.id, name: user.name, email: user.email, avatarUrl: user.avatarUrl || "" };
  },

  async createSession(user) {
    const token = crypto.randomBytes(32).toString("hex");
    const sessionData = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl || ""
    };

    if (isMongoConnected) {
      await SessionModel.create({
        token,
        user: sessionData,
        createdAt: new Date()
      });
      return token;
    }

    const db = readLocalDb();
    db.sessions[token] = {
      user: sessionData,
      createdAt: new Date().toISOString()
    };
    writeLocalDb(db);
    return token;
  },

  async getUserBySession(token) {
    if (!token) return null;
    if (isMongoConnected) {
      const sess = await SessionModel.findOne({ token }).lean();
      return sess ? sess.user : null;
    }
    const db = readLocalDb();
    const sess = db.sessions[token];
    return sess ? sess.user : null;
  },

  async deleteSession(token) {
    if (!token) return;
    if (isMongoConnected) {
      await SessionModel.deleteOne({ token });
      return;
    }
    const db = readLocalDb();
    if (db.sessions[token]) {
      delete db.sessions[token];
      writeLocalDb(db);
    }
  },

  async getTrackerState(email) {
    const cleanEmail = email.trim().toLowerCase();
    const todayStr = new Date().toISOString().slice(0, 10);
    const defaultState = {
      dailyTasks: {},
      goals: [],
      notes: [],
      journal: [],
      rewards: {},
      quizRewards: [],
      quizDailyUsage: null,
      trophies: 0,
      trophyTransfers: [],
      mysteryBox: { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] },
      inventory: { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false },
      lastActiveDate: todayStr,
      lastReminderDate: null,
      recentPenalty: null,
      updatedAt: new Date().toISOString()
    };

    let state;
    if (isMongoConnected) {
      state = await TrackerStateModel.findOne({ email: cleanEmail }).lean();
    } else {
      const db = readLocalDb();
      state = db.trackerStates[cleanEmail];
    }

    if (!state) return defaultState;

    const inventory = normalizeInventory(state.inventory);

    // Calculate earned trophies ledger (auto-heal if trophies were corrupted or zeroed by previous bugs)
    const taskRewards = state.rewards || {};
    let ledgerTrophies = 0;
    for (const r of Object.values(taskRewards)) {
      ledgerTrophies += (Number(r.trophiesEarned) || (r.day ? (r.day >= 301 ? 4 : r.day >= 201 ? 3 : r.day >= 101 ? 2 : 1) : 1));
    }
    const quizRewards = Array.isArray(state.quizRewards) ? state.quizRewards : [];
    for (const q of quizRewards) {
      ledgerTrophies += (Number(q.trophies) || 0);
    }
    const mysteryHistory = (state.mysteryBox && Array.isArray(state.mysteryBox.history)) ? state.mysteryBox.history : [];
    for (const m of mysteryHistory) {
      ledgerTrophies += (Number(m.trophies) || 0);
    }
    const transfers = Array.isArray(state.trophyTransfers) ? state.trophyTransfers : [];
    transfers.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
    let netTransfers = 0;
    for (const t of transfers) {
      if (t.id && String(t.id).startsWith("mb_")) continue;
      if (t.type === "received") netTransfers += (Number(t.amount) || 0);
      else if (t.type === "sent") netTransfers -= (Number(t.amount) || 0);
    }
    let shopSpent = 0;
    for (const p of inventory.purchases) {
      shopSpent += (Number(p.price) || 0);
    }
    const minLegitimateTrophies = Math.max(0, ledgerTrophies + netTransfers - shopSpent);
    const storedTrophies = Number(state.trophies) || 0;
    const finalTrophies = Math.max(storedTrophies, minLegitimateTrophies);

    if (storedTrophies < finalTrophies) {
      state.trophies = finalTrophies;
      if (isMongoConnected) {
        await TrackerStateModel.findOneAndUpdate(
          { email: cleanEmail },
          { $set: { trophies: finalTrophies, updatedAt: new Date() } }
        );
      } else {
        const db = readLocalDb();
        if (db.trackerStates && db.trackerStates[cleanEmail]) {
          db.trackerStates[cleanEmail].trophies = finalTrophies;
          writeLocalDb(db);
        }
      }
    }

    return {
      dailyTasks: state.dailyTasks || {},
      goals: state.goals || [],
      notes: state.notes || [],
      journal: state.journal || [],
      rewards: state.rewards || {},
      quizRewards: state.quizRewards || [],
      quizDailyUsage: state.quizDailyUsage || null,
      trophies: finalTrophies,
      trophyTransfers: transfers,
      mysteryBox: state.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] },
      inventory,
      lastActiveDate: state.lastActiveDate || todayStr,
      lastReminderDate: state.lastReminderDate || null,
      recentPenalty: null,
      updatedAt: state.updatedAt ? (state.updatedAt.toISOString ? state.updatedAt.toISOString() : state.updatedAt) : new Date().toISOString()
    };
  },

  async saveTrackerState(email, state) {
    const cleanEmail = email.trim().toLowerCase();
    const todayStr = new Date().toISOString().slice(0, 10);

    // Fetch existing database state so peer transfers, mailbox logs & inventory are PERMANENT
    let existingTransfers = [];
    let existingMysteryBox = null;
    let existingInventoryRaw = null;
    if (isMongoConnected) {
      const existingDoc = await TrackerStateModel.findOne({ email: cleanEmail }, "trophyTransfers mysteryBox inventory").lean();
      existingTransfers = Array.isArray(existingDoc?.trophyTransfers) ? existingDoc.trophyTransfers : [];
      existingMysteryBox = existingDoc?.mysteryBox || null;
      existingInventoryRaw = existingDoc?.inventory || null;
    } else {
      const db = readLocalDb();
      const existingDoc = db.trackerStates ? db.trackerStates[cleanEmail] : null;
      existingTransfers = Array.isArray(existingDoc?.trophyTransfers) ? existingDoc.trophyTransfers : [];
      existingMysteryBox = existingDoc?.mysteryBox || null;
      existingInventoryRaw = existingDoc?.inventory || null;
    }

    // Merge transfers by unique ID so transactions can NEVER be accidentally overwritten or deleted
    const incomingTransfers = Array.isArray(state.trophyTransfers) ? state.trophyTransfers : [];
    const transferMap = new Map();
    // 1. Seed with existing DB transfers (never drop any past sent/received transfers)
    for (const t of existingTransfers) {
      if (t && (t.id || t.timestamp)) {
        const key = String(t.id || `tx_${t.timestamp}`);
        transferMap.set(key, t);
      }
    }
    // 2. Merge incoming transfers (can update isRead status or add new client-side transactions)
    for (const t of incomingTransfers) {
      if (t && (t.id || t.timestamp)) {
        const key = String(t.id || `tx_${t.timestamp}`);
        if (transferMap.has(key)) {
          transferMap.set(key, { ...transferMap.get(key), ...t });
        } else {
          transferMap.set(key, t);
        }
      }
    }

    const mergedTransfers = Array.from(transferMap.values()).sort((a, b) => {
      const timeA = new Date(a.timestamp || 0).getTime();
      const timeB = new Date(b.timestamp || 0).getTime();
      return timeB - timeA;
    });

    // Preserve mysteryBox history if incoming payload was missing or empty
    let finalMysteryBox = state.mysteryBox;
    if (!finalMysteryBox || !Array.isArray(finalMysteryBox.history) || finalMysteryBox.history.length === 0) {
      if (existingMysteryBox && Array.isArray(existingMysteryBox.history) && existingMysteryBox.history.length > 0) {
        finalMysteryBox = existingMysteryBox;
      }
    }
    if (!finalMysteryBox) {
      finalMysteryBox = { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] };
    }

    // Preserve & merge Inventory safely (purchases ledger is immutable & append-only)
    const existingInv = normalizeInventory(existingInventoryRaw);
    const incomingInv = normalizeInventory(state.inventory);
    let finalInventory;
    if (state._directInventoryWrite) {
      // Called directly by shop/inventory backend endpoints (buy, equip, use)
      const purchaseMap = new Map();
      for (const p of existingInv.purchases) if (p?.id) purchaseMap.set(p.id, p);
      for (const p of incomingInv.purchases) if (p?.id) purchaseMap.set(p.id, p);
      finalInventory = {
        ...incomingInv,
        purchases: Array.from(purchaseMap.values()).sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0))
      };
    } else {
      // Normal client sync: never let stale client wipe existing DB inventory items or purchases
      const itemMap = new Map();
      for (const it of existingInv.items) if (it?.uid) itemMap.set(it.uid, it);
      for (const it of incomingInv.items) if (it?.uid && !itemMap.has(it.uid)) itemMap.set(it.uid, it);
      const purchaseMap = new Map();
      for (const p of existingInv.purchases) if (p?.id) purchaseMap.set(p.id, p);
      for (const p of incomingInv.purchases) if (p?.id) purchaseMap.set(p.id, p);
      finalInventory = {
        items: Array.from(itemMap.values()),
        purchases: Array.from(purchaseMap.values()).sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0)),
        equipped: {
          character: existingInv.equipped.character || incomingInv.equipped.character || null,
          title: existingInv.equipped.title || incomingInv.equipped.title || null,
          aura: existingInv.equipped.aura || incomingInv.equipped.aura || null
        },
        activeLuckBoost: existingInv.activeLuckBoost
      };
    }

    // Ensure trophies cannot be accidentally reduced below legitimate ledger rewards
    const taskRewards = state.rewards || {};
    let ledgerTrophies = 0;
    for (const r of Object.values(taskRewards)) {
      ledgerTrophies += (Number(r.trophiesEarned) || (r.day ? (r.day >= 301 ? 4 : r.day >= 201 ? 3 : r.day >= 101 ? 2 : 1) : 1));
    }
    const quizRewards = Array.isArray(state.quizRewards) ? state.quizRewards : [];
    for (const q of quizRewards) {
      ledgerTrophies += (Number(q.trophies) || 0);
    }
    const mysteryHistory = (finalMysteryBox && Array.isArray(finalMysteryBox.history)) ? finalMysteryBox.history : [];
    for (const m of mysteryHistory) {
      ledgerTrophies += (Number(m.trophies) || 0);
    }
    let netTransfers = 0;
    for (const t of mergedTransfers) {
      if (t.id && String(t.id).startsWith("mb_")) continue;
      if (t.type === "received") netTransfers += (Number(t.amount) || 0);
      else if (t.type === "sent") netTransfers -= (Number(t.amount) || 0);
    }
    let shopSpent = 0;
    for (const p of finalInventory.purchases) {
      shopSpent += (Number(p.price) || 0);
    }
    const minLegitimateTrophies = Math.max(0, ledgerTrophies + netTransfers - shopSpent);
    const givenTrophies = Number(state.trophies) || 0;
    const finalTrophies = Math.max(givenTrophies, minLegitimateTrophies);

    const payload = {
      dailyTasks: state.dailyTasks || {},
      goals: state.goals || [],
      notes: state.notes || [],
      journal: state.journal || [],
      rewards: state.rewards || {},
      quizRewards: state.quizRewards || [],
      quizDailyUsage: state.quizDailyUsage !== undefined ? state.quizDailyUsage : null,
      trophies: finalTrophies,
      trophyTransfers: mergedTransfers,
      mysteryBox: finalMysteryBox,
      inventory: finalInventory,
      lastActiveDate: state.lastActiveDate || todayStr,
      lastReminderDate: state.lastReminderDate !== undefined ? state.lastReminderDate : null,
      recentPenalty: null,
      updatedAt: new Date()
    };

    if (isMongoConnected) {
      const updated = await TrackerStateModel.findOneAndUpdate(
        { email: cleanEmail },
        { $set: payload },
        { upsert: true, new: true }
      ).lean();
      return updated;
    }

    const db = readLocalDb();
    db.trackerStates[cleanEmail] = {
      ...payload,
      updatedAt: new Date().toISOString()
    };
    writeLocalDb(db);
    return db.trackerStates[cleanEmail];
  },

  async resetUserData(email) {
    if (!email) return false;
    const cleanEmail = email.trim().toLowerCase();
    const todayStr = new Date().toISOString().slice(0, 10);
    const freshState = {
      dailyTasks: {},
      goals: [],
      notes: [],
      journal: [],
      rewards: {},
      quizRewards: [],
      quizDailyUsage: null,
      trophies: 0,
      trophyTransfers: [],
      mysteryBox: { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] },
      inventory: { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false },
      lastActiveDate: todayStr,
      lastReminderDate: null,
      recentPenalty: null,
      updatedAt: new Date()
    };

    if (isMongoConnected) {
      await TrackerStateModel.findOneAndUpdate(
        { email: cleanEmail },
        { $set: freshState },
        { upsert: true, new: true }
      );
      return true;
    }

    const db = readLocalDb();
    db.trackerStates[cleanEmail] = {
      ...freshState,
      updatedAt: new Date().toISOString()
    };
    writeLocalDb(db);
    return true;
  },

  async getLeaderboard(currentUserEmail = "") {
    const cleanUserEmail = (currentUserEmail || "").trim().toLowerCase();
    let usersList = [];
    const statesMap = {};
    const bansMap = {};

    if (isMongoConnected) {
      const dbUsers = await UserModel.find({}, "id name email createdAt").lean();
      const dbStates = await TrackerStateModel.find({}, "email trophies inventory lastActiveDate updatedAt").lean();
      const dbBans = await BannedEmailModel.find({}, "email").lean();
      usersList = dbUsers || [];
      for (const s of dbStates || []) {
        if (s && s.email) statesMap[s.email.toLowerCase()] = s;
      }
      for (const b of dbBans || []) {
        if (b && b.email) bansMap[b.email.toLowerCase()] = true;
      }
    } else {
      const db = readLocalDb();
      usersList = db.users || [];
      Object.assign(statesMap, db.trackerStates || {});
      for (const bEmail of Object.keys(db.bannedEmails || {})) {
        bansMap[bEmail.toLowerCase()] = true;
      }
    }

    function maskEmail(email) {
      if (!email || !email.includes("@")) return "Anonymous";
      const [user, domain] = email.split("@");
      if (user.length <= 2) return user + "***@" + domain;
      return user.slice(0, 2) + "***@" + domain;
    }

    const competitors = usersList
      .filter((u) => !bansMap[(u.email || "").toLowerCase()])
      .map((u) => {
        const email = (u.email || "").toLowerCase();
        const state = statesMap[email] || {};
        const trophies = Number(state.trophies) || 0;
        const lastActive = state.lastActiveDate || (state.updatedAt ? String(state.updatedAt).slice(0, 10) : "");
        const cosmetics = resolveEquippedCosmetics(state.inventory);
        return {
          id: u.id,
          name: u.name || "Disciplined Grinder",
          emailMasked: maskEmail(email),
          email,
          trophies,
          lastActive,
          cosmetics
        };
      });

    for (const [emailKey, state] of Object.entries(statesMap)) {
      if (bansMap[emailKey.toLowerCase()]) continue;
      if (!competitors.some((c) => c.email === emailKey.toLowerCase())) {
        const cosmetics = resolveEquippedCosmetics(state.inventory);
        competitors.push({
          id: emailKey,
          name: "Disciplined Grinder",
          emailMasked: maskEmail(emailKey),
          email: emailKey.toLowerCase(),
          trophies: Number(state.trophies) || 0,
          lastActive: state.lastActiveDate || "",
          cosmetics
        });
      }
    }

    // Sort descending by trophies, tie breaker: recent active date
    competitors.sort((a, b) => {
      if (b.trophies !== a.trophies) {
        return b.trophies - a.trophies;
      }
      return (b.lastActive || "").localeCompare(a.lastActive || "");
    });

    const rankedList = competitors.map((c, index) => {
      const isCurrentUser = cleanUserEmail && c.email === cleanUserEmail;
      return {
        rank: index + 1,
        name: c.name,
        emailMasked: c.emailMasked,
        trophies: c.trophies,
        lastActive: c.lastActive,
        isCurrentUser: !!isCurrentUser,
        equippedCharacter: c.cosmetics?.character || null,
        equippedTitle: c.cosmetics?.titleText || null,
        equippedAura: c.cosmetics?.aura || null
      };
    });

    const top10 = rankedList.slice(0, 10);
    const userRank = cleanUserEmail
      ? rankedList.find((r) => r.isCurrentUser) || null
      : null;

    return {
      top10,
      allRanks: rankedList,
      userRank,
      totalUsers: rankedList.length,
      updatedAt: new Date().toISOString()
    };
  },

  async saveSupportFeedback(feedback) {
    const ticket = {
      id: crypto.randomUUID(),
      email: feedback.email,
      name: feedback.name,
      category: feedback.category,
      message: feedback.message,
      createdAt: new Date().toISOString()
    };

    if (isMongoConnected) {
      await SupportTicketModel.create(ticket);
      return ticket;
    }

    const db = readLocalDb();
    db.supportTickets = db.supportTickets || [];
    db.supportTickets.push(ticket);
    writeLocalDb(db);
    return ticket;
  },

  async getSupportTickets() {
    if (isMongoConnected) {
      try {
        const list = await SupportTicketModel.find({}).sort({ createdAt: -1 }).limit(100).lean();
        return list.map(t => ({
          id: t.id || t._id.toString(),
          email: t.email,
          name: t.name || "Grinder",
          category: t.category || "General Question",
          message: t.message,
          createdAt: t.createdAt
        }));
      } catch (err) {
        console.warn("MongoDB fetch support tickets error:", err.message);
      }
    }
    const db = readLocalDb();
    const tickets = db.supportTickets || [];
    return [...tickets].reverse();
  },

  async saveOtp(email, name, password, otp) {
    const cleanEmail = email.trim().toLowerCase();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    if (isMongoConnected) {
      await OtpModel.findOneAndUpdate(
        { email: cleanEmail },
        {
          $set: {
            email: cleanEmail,
            otp,
            name: name.trim(),
            password,
            attempts: 0,
            createdAt: new Date()
          }
        },
        { upsert: true, new: true }
      );
      return;
    }
    localOtpStore.set(cleanEmail, {
      email: cleanEmail,
      otp,
      name: name.trim(),
      password,
      attempts: 0,
      expiresAt
    });
    const db = readLocalDb();
    db.otps = db.otps || {};
    db.otps[cleanEmail] = { email: cleanEmail, otp, name: name.trim(), password, attempts: 0, expiresAt };
    writeLocalDb(db);
  },

  async getOtp(email) {
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      return await OtpModel.findOne({ email: cleanEmail }).lean();
    }
    const db = readLocalDb();
    const item = (db.otps && db.otps[cleanEmail]) || localOtpStore.get(cleanEmail);
    if (!item) return null;
    if (Date.now() > item.expiresAt) {
      localOtpStore.delete(cleanEmail);
      if (db.otps && db.otps[cleanEmail]) {
        delete db.otps[cleanEmail];
        writeLocalDb(db);
      }
      return null;
    }
    return item;
  },

  async incrementOtpAttempts(email) {
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      const res = await OtpModel.findOneAndUpdate(
        { email: cleanEmail },
        { $inc: { attempts: 1 } },
        { new: true }
      ).lean();
      return res ? res.attempts : 1;
    }
    const db = readLocalDb();
    db.otps = db.otps || {};
    let attempts = 1;
    if (db.otps[cleanEmail]) {
      db.otps[cleanEmail].attempts = (db.otps[cleanEmail].attempts || 0) + 1;
      attempts = db.otps[cleanEmail].attempts;
      writeLocalDb(db);
    }
    const item = localOtpStore.get(cleanEmail);
    if (item) {
      item.attempts = (item.attempts || 0) + 1;
      attempts = item.attempts;
    }
    return attempts;
  },

  async deleteOtp(email) {
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      await OtpModel.deleteOne({ email: cleanEmail });
      return;
    }
    localOtpStore.delete(cleanEmail);
    const db = readLocalDb();
    if (db.otps && db.otps[cleanEmail]) {
      delete db.otps[cleanEmail];
      writeLocalDb(db);
    }
  },

  async isEmailBanned(email) {
    if (!email) return false;
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      const found = await BannedEmailModel.findOne({ email: cleanEmail }).lean();
      return !!found;
    }
    const db = readLocalDb();
    return !!(db.bannedEmails && db.bannedEmails[cleanEmail]);
  },

  async banUser(email, reason = "Permanent ban by Admin") {
    if (!email) throw new Error("Email is required to ban user");
    const cleanEmail = email.trim().toLowerCase();
    const bannedRecord = {
      email: cleanEmail,
      reason: reason || "Permanent ban by Admin",
      bannedAt: new Date().toISOString(),
      bannedBy: "Owner Admin"
    };

    if (isMongoConnected) {
      await BannedEmailModel.findOneAndUpdate(
        { email: cleanEmail },
        { $set: { ...bannedRecord, bannedAt: new Date() } },
        { upsert: true, new: true }
      );
      // Invalidate all active sessions for this banned user immediately
      await SessionModel.deleteMany({ "user.email": cleanEmail });
      return bannedRecord;
    }

    const db = readLocalDb();
    db.bannedEmails = db.bannedEmails || {};
    db.bannedEmails[cleanEmail] = bannedRecord;
    // Invalidate sessions immediately
    for (const [t, s] of Object.entries(db.sessions || {})) {
      if (s && s.user && s.user.email && s.user.email.toLowerCase() === cleanEmail) {
        delete db.sessions[t];
      }
    }
    writeLocalDb(db);
    return bannedRecord;
  },

  async unbanUser(email) {
    if (!email) return false;
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      await BannedEmailModel.deleteOne({ email: cleanEmail });
      return true;
    }
    const db = readLocalDb();
    if (db.bannedEmails) {
      let found = false;
      for (const k of Object.keys(db.bannedEmails)) {
        if (k.toLowerCase() === cleanEmail) {
          delete db.bannedEmails[k];
          found = true;
        }
      }
      if (found) writeLocalDb(db);
      return true;
    }
    return true;
  },

  async getAdminUsersList() {
    const todayStr = new Date().toISOString().slice(0, 10);
    let usersList = [];
    const statesMap = {};
    const bansMap = {};

    if (isMongoConnected) {
      const dbUsers = await UserModel.find({}, "id name email createdAt").lean();
      const dbStates = await TrackerStateModel.find({}, "email trophies lastActiveDate updatedAt").lean();
      const dbBans = await BannedEmailModel.find({}).lean();
      usersList = dbUsers || [];
      for (const s of dbStates || []) {
        if (s && s.email) statesMap[s.email.toLowerCase()] = s;
      }
      for (const b of dbBans || []) {
        if (b && b.email) bansMap[b.email.toLowerCase()] = b;
      }
    } else {
      const db = readLocalDb();
      usersList = db.users || [];
      Object.assign(statesMap, db.trackerStates || {});
      Object.assign(bansMap, db.bannedEmails || {});
    }

    const adminUsers = usersList.map((u) => {
      const email = (u.email || "").toLowerCase();
      const state = statesMap[email] || {};
      const ban = bansMap[email];
      const trophies = Number(state.trophies) || 0;
      const lastActive = state.lastActiveDate || (state.updatedAt ? String(state.updatedAt).slice(0, 10) : "");
      return {
        id: u.id,
        name: u.name || "Disciplined Grinder",
        email: u.email,
        createdAt: u.createdAt || "",
        trophies,
        lastActiveDate: lastActive,
        isActiveToday: lastActive === todayStr,
        isBanned: !!ban,
        banReason: ban ? ban.reason : null,
        bannedAt: ban ? ban.bannedAt : null
      };
    });

    // Also include any banned emails that might have been created without a User record
    for (const [bEmail, ban] of Object.entries(bansMap)) {
      if (!adminUsers.some((u) => (u.email || "").toLowerCase() === bEmail.toLowerCase())) {
        adminUsers.push({
          id: bEmail,
          name: "Banned Account",
          email: bEmail,
          createdAt: ban.bannedAt || "",
          trophies: 0,
          lastActiveDate: "",
          isActiveToday: false,
          isBanned: true,
          banReason: ban.reason || "Permanent Ban",
          bannedAt: ban.bannedAt || null
        });
      }
    }

    // Sort: banned at bottom or top? Let's sort active today first, then most trophies, then banned at bottom
    adminUsers.sort((a, b) => {
      if (a.isBanned !== b.isBanned) return a.isBanned ? 1 : -1;
      if (a.isActiveToday !== b.isActiveToday) return a.isActiveToday ? -1 : 1;
      return (b.trophies || 0) - (a.trophies || 0);
    });

    return adminUsers;
  },

  async updateUserPassword(email, newPassword) {
    const cleanEmail = email.trim().toLowerCase();
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = hashPassword(newPassword, salt);
    if (isMongoConnected) {
      const updated = await UserModel.findOneAndUpdate(
        { email: cleanEmail },
        { $set: { salt, hash } },
        { new: true }
      );
      if (!updated) throw new Error("Account not found.");
      return true;
    }
    const db = readLocalDb();
    const user = db.users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!user) throw new Error("Account not found.");
    user.salt = salt;
    user.hash = hash;
    writeLocalDb(db);
    return true;
  },

  async updateUserProfile(email, { name, avatarUrl }) {
    const cleanEmail = email.trim().toLowerCase();
    if (isMongoConnected) {
      const update = {};
      if (name) update.name = name.trim();
      if (avatarUrl !== undefined) update.avatarUrl = avatarUrl;
      const updated = await UserModel.findOneAndUpdate(
        { email: cleanEmail },
        { $set: update },
        { new: true }
      ).lean();
      if (!updated) throw new Error("Account not found.");
      // Also update any active sessions for this user
      await SessionModel.updateMany(
        { "user.email": cleanEmail },
        { $set: { "user.name": updated.name, "user.avatarUrl": updated.avatarUrl || "" } }
      );
      return { id: updated.id, name: updated.name, email: updated.email, avatarUrl: updated.avatarUrl || "" };
    }

    const db = readLocalDb();
    const user = db.users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!user) throw new Error("Account not found.");
    if (name) user.name = name.trim();
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
    // update active sessions in local JSON
    if (db.sessions) {
      for (const tok of Object.keys(db.sessions)) {
        if (db.sessions[tok] && db.sessions[tok].user && db.sessions[tok].user.email.toLowerCase() === cleanEmail) {
          if (name) db.sessions[tok].user.name = name.trim();
          if (avatarUrl !== undefined) db.sessions[tok].user.avatarUrl = avatarUrl;
        }
      }
    }
    writeLocalDb(db);
    return { id: user.id, name: user.name, email: user.email, avatarUrl: user.avatarUrl || "" };
  },

  applyInactivityPenalty(state) {
    if (!state) return state;
    state.recentPenalty = null;
    return state;
  },

  async getTransferRecipients(excludeEmail = "") {
    const cleanExclude = (excludeEmail || "").trim().toLowerCase();
    const users = await this.getAllUsers();
    let statesMap = {};

    if (isMongoConnected) {
      const dbStates = await TrackerStateModel.find({}, "email trophies").lean();
      for (const s of dbStates || []) {
        if (s && s.email) statesMap[s.email.toLowerCase()] = s;
      }
    } else {
      const db = readLocalDb();
      statesMap = db.trackerStates || {};
    }

    const recipients = [];
    for (const u of users) {
      const email = (u.email || "").toLowerCase();
      if (email === cleanExclude) continue;
      const state = statesMap[email] || {};
      recipients.push({
        id: u.id,
        name: u.name || email.split("@")[0],
        email: email,
        trophies: Number(state.trophies) || 0
      });
    }

    for (const [sEmail, sState] of Object.entries(statesMap)) {
      const cleanSEmail = sEmail.toLowerCase();
      if (cleanSEmail === cleanExclude) continue;
      if (!recipients.some(r => r.email === cleanSEmail)) {
        recipients.push({
          id: cleanSEmail,
          name: cleanSEmail.split("@")[0],
          email: cleanSEmail,
          trophies: Number(sState.trophies) || 0
        });
      }
    }

    recipients.sort((a, b) => a.name.localeCompare(b.name));
    return recipients;
  },

  async transferTrophies(senderEmail, recipientIdentifier, amount, note = "") {
    const cleanSenderEmail = (senderEmail || "").trim().toLowerCase();
    const cleanRecipientId = (recipientIdentifier || "").trim();
    const numAmount = parseInt(amount, 10);

    if (!cleanSenderEmail) {
      throw new Error("Authentication required to transfer trophies.");
    }
    if (!cleanRecipientId) {
      throw new Error("Please specify a recipient by name or email.");
    }
    if (isNaN(numAmount) || numAmount < 1) {
      throw new Error("Transfer amount must be at least 1 trophy.");
    }

    // 1. Get Sender info & balance
    const sender = await this.findUserByEmail(cleanSenderEmail);
    const senderState = await this.getTrackerState(cleanSenderEmail);
    const senderTrophies = Number(senderState.trophies) || 0;

    if (senderTrophies < numAmount) {
      throw new Error(`Insufficient trophies in your vault. You currently have ${senderTrophies} ${senderTrophies === 1 ? 'trophy' : 'trophies'}, but tried to transfer ${numAmount}.`);
    }

    // 2. Identify Recipient
    let recipient = null;
    let recipientEmail = "";

    if (cleanRecipientId.includes("@")) {
      recipient = await this.findUserByEmail(cleanRecipientId);
      if (recipient) recipientEmail = recipient.email.toLowerCase();
    } else {
      const allUsers = await this.getAllUsers();
      const matches = allUsers.filter(u => u.name && u.name.trim().toLowerCase() === cleanRecipientId.toLowerCase());
      if (matches.length > 1) {
        const emailList = matches.map(m => m.email).join(", ");
        throw new Error(`Multiple grinders found with name "${cleanRecipientId}" (${emailList}). Please enter their specific Gmail address to ensure your trophies reach the right friend.`);
      } else if (matches.length === 1) {
        recipient = matches[0];
        recipientEmail = recipient.email.toLowerCase();
      }
    }

    if (!recipient) {
      if (cleanRecipientId.includes("@")) {
        recipientEmail = cleanRecipientId.toLowerCase();
      } else {
        throw new Error(`Grinder "${cleanRecipientId}" was not found. Please verify the name or Gmail.`);
      }
    }

    if (recipientEmail === cleanSenderEmail) {
      throw new Error("You cannot send trophies to yourself.");
    }

    const recipientName = recipient ? recipient.name : recipientEmail.split("@")[0];
    const senderName = sender ? sender.name : cleanSenderEmail.split("@")[0];

    const recipientState = await this.getTrackerState(recipientEmail);
    const recipientCurrentTrophies = Number(recipientState.trophies) || 0;

    // 3. Transactions
    const txId = `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const nowIso = new Date().toISOString();
    const cleanNote = (note || "").trim().slice(0, 140);

    const senderTx = {
      id: txId,
      type: "sent",
      counterpartyEmail: recipientEmail,
      counterpartyName: recipientName,
      amount: numAmount,
      note: cleanNote,
      timestamp: nowIso,
      isRead: true
    };

    const recipientTx = {
      id: txId,
      type: "received",
      counterpartyEmail: cleanSenderEmail,
      counterpartyName: senderName,
      amount: numAmount,
      note: cleanNote,
      timestamp: nowIso,
      isRead: false
    };

    const newSenderTrophies = Math.max(0, senderTrophies - numAmount);
    const newRecipientTrophies = recipientCurrentTrophies + numAmount;

    senderState.trophies = newSenderTrophies;
    senderState.trophyTransfers = senderState.trophyTransfers || [];
    senderState.trophyTransfers.unshift(senderTx);

    recipientState.trophies = newRecipientTrophies;
    recipientState.trophyTransfers = recipientState.trophyTransfers || [];
    recipientState.trophyTransfers.unshift(recipientTx);

    if (isMongoConnected) {
      await TrackerStateModel.findOneAndUpdate(
        { email: cleanSenderEmail },
        {
          $set: { trophies: newSenderTrophies, updatedAt: new Date() },
          $push: { trophyTransfers: { $each: [senderTx], $position: 0 } }
        },
        { upsert: true }
      );
      await TrackerStateModel.findOneAndUpdate(
        { email: recipientEmail },
        {
          $set: { trophies: newRecipientTrophies, updatedAt: new Date() },
          $push: { trophyTransfers: { $each: [recipientTx], $position: 0 } }
        },
        { upsert: true }
      );
    } else {
      const db = readLocalDb();
      if (!db.trackerStates[cleanSenderEmail]) {
        db.trackerStates[cleanSenderEmail] = senderState;
      } else {
        db.trackerStates[cleanSenderEmail].trophies = newSenderTrophies;
        db.trackerStates[cleanSenderEmail].trophyTransfers = senderState.trophyTransfers;
      }

      if (!db.trackerStates[recipientEmail]) {
        db.trackerStates[recipientEmail] = recipientState;
      } else {
        db.trackerStates[recipientEmail].trophies = newRecipientTrophies;
        db.trackerStates[recipientEmail].trophyTransfers = recipientState.trophyTransfers;
      }
      writeLocalDb(db);
    }

    return {
      success: true,
      senderTrophies: newSenderTrophies,
      recipientTrophies: newRecipientTrophies,
      senderName,
      senderEmail: cleanSenderEmail,
      recipientName,
      recipientEmail,
      amount: numAmount,
      transaction: senderTx
    };
  },

  async getMailboxMessages(email) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const state = await this.getTrackerState(cleanEmail);
    const transfers = Array.isArray(state.trophyTransfers) ? state.trophyTransfers : [];
    const unreadCount = transfers.filter(t => t.type === "received" && t.isRead === false).length;
    return {
      messages: transfers,
      unreadCount
    };
  },

  async markMailboxRead(email) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const state = await this.getTrackerState(cleanEmail);
    const transfers = Array.isArray(state.trophyTransfers) ? state.trophyTransfers : [];
    let updatedAny = false;
    for (const t of transfers) {
      if (t.type === "received" && t.isRead === false) {
        t.isRead = true;
        updatedAny = true;
      }
    }
    if (updatedAny) {
      if (isMongoConnected) {
        await TrackerStateModel.findOneAndUpdate(
          { email: cleanEmail },
          { $set: { trophyTransfers: transfers } }
        );
      } else {
        const db = readLocalDb();
        if (db.trackerStates && db.trackerStates[cleanEmail]) {
          db.trackerStates[cleanEmail].trophyTransfers = transfers;
          writeLocalDb(db);
        }
      }
    }
    return { success: true };
  },

  async getMysteryBoxStatus(email, clientDate = null) {
    if (!email) throw new Error("Email required");
    const cleanEmail = email.trim().toLowerCase();
    const state = await this.getTrackerState(cleanEmail);
    const mb = state.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] };

    const serverDate = new Date().toISOString().slice(0, 10);
    let todayStr = serverDate;
    if (clientDate && typeof clientDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(clientDate)) {
      const diffHours = Math.abs(new Date(clientDate + "T12:00:00Z").getTime() - new Date(serverDate + "T12:00:00Z").getTime()) / 3600000;
      if (diffHours <= 36) {
        todayStr = clientDate;
      }
    }
    const d = new Date(todayStr + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() - 1);
    const yesterdayStr = d.toISOString().slice(0, 10);

    const alreadyOpenedToday = (mb.lastOpenedDate === todayStr);

    let prospectiveStreak = 1;
    if (alreadyOpenedToday) {
      prospectiveStreak = mb.streak || 1;
    } else if (mb.lastOpenedDate === yesterdayStr) {
      prospectiveStreak = (mb.streak || 0) + 1;
    } else {
      prospectiveStreak = 1;
    }

    // Time until next reset (UTC midnight)
    const now = new Date();
    const nextMidnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
    const nextResetMs = Math.max(0, nextMidnight.getTime() - now.getTime());

    const lastReward = (mb.history && mb.history.length > 0) ? mb.history[0].trophies : null;

    return {
      canOpen: !alreadyOpenedToday,
      streak: mb.streak || 0,
      prospectiveStreak,
      totalOpened: mb.totalOpened || 0,
      lastOpenedDate: mb.lastOpenedDate || null,
      lastReward,
      nextResetMs
    };
  },

  async openMysteryBox(email, clientDate = null) {
    if (!email) throw new Error("Email required");
    const cleanEmail = email.trim().toLowerCase();
    const state = await this.getTrackerState(cleanEmail);
    const mb = state.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] };

    const serverDate = new Date().toISOString().slice(0, 10);
    let todayStr = serverDate;
    if (clientDate && typeof clientDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(clientDate)) {
      const diffHours = Math.abs(new Date(clientDate + "T12:00:00Z").getTime() - new Date(serverDate + "T12:00:00Z").getTime()) / 3600000;
      if (diffHours <= 36) {
        todayStr = clientDate;
      }
    }
    const d = new Date(todayStr + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() - 1);
    const yesterdayStr = d.toISOString().slice(0, 10);

    if (mb.lastOpenedDate === todayStr) {
      throw new Error("You have already opened today's Mystery Box! Return tomorrow for higher streak luck.");
    }

    let newStreak = 1;
    if (mb.lastOpenedDate === yesterdayStr) {
      newStreak = (mb.streak || 0) + 1;
    } else {
      newStreak = 1;
    }

    // Check if user has an active Mystery Box 2x Luck Elixir from Inventory!
    const inv = normalizeInventory(state.inventory);
    const luckElixirActive = !!inv.activeLuckBoost;
    const effectiveStreak = luckElixirActive ? Math.max(newStreak, 8) : newStreak;

    // Luck ratio calculation (range 1 - 50)
    // Daily consecutive openers enjoy significantly boosted probabilities for Epic & Legendary rolls.
    // At the same time, any player on any day has a shot at higher rolls.
    const roll = Math.random();
    let wonTrophies = 1;
    let rarity = "COMMON";

    if (effectiveStreak >= 8) {
      // Relentless Master (High Luck Tier)
      if (roll < (luckElixirActive ? 0.50 : 0.35)) { // Legendary (41-50)
        wonTrophies = Math.floor(Math.random() * 10) + 41;
        rarity = "LEGENDARY";
      } else if (roll < 0.90) { // Epic (26-40)
        wonTrophies = Math.floor(Math.random() * 15) + 26;
        rarity = "EPIC";
      } else { // Rare (15-25)
        wonTrophies = Math.floor(Math.random() * 11) + 15;
        rarity = "RARE";
      }
    } else if (effectiveStreak >= 5) {
      // Hardcore Consistency Tier
      if (roll < 0.20) { // 20% Legendary (41-50)
        wonTrophies = Math.floor(Math.random() * 10) + 41;
        rarity = "LEGENDARY";
      } else if (roll < 0.50) { // 30% Epic (26-40)
        wonTrophies = Math.floor(Math.random() * 15) + 26;
        rarity = "EPIC";
      } else if (roll < 0.85) { // 35% Rare (12-25)
        wonTrophies = Math.floor(Math.random() * 14) + 12;
        rarity = "RARE";
      } else { // 15% Common (5-11)
        wonTrophies = Math.floor(Math.random() * 7) + 5;
        rarity = "COMMON";
      }
    } else if (effectiveStreak >= 2) {
      // Consistent Grinder Tier
      if (roll < 0.12) { // 12% Legendary (41-50)
        wonTrophies = Math.floor(Math.random() * 10) + 41;
        rarity = "LEGENDARY";
      } else if (roll < 0.32) { // 20% Epic (26-40)
        wonTrophies = Math.floor(Math.random() * 15) + 26;
        rarity = "EPIC";
      } else if (roll < 0.70) { // 38% Rare (10-25)
        wonTrophies = Math.floor(Math.random() * 16) + 10;
        rarity = "RARE";
      } else { // 30% Common (2-9)
        wonTrophies = Math.floor(Math.random() * 8) + 2;
        rarity = "COMMON";
      }
    } else {
      // Day 1 / Reset Tier (Anyone can get lucky!)
      if (roll < 0.06) { // 6% Legendary Jackpot (41-50)
        wonTrophies = Math.floor(Math.random() * 10) + 41;
        rarity = "LEGENDARY";
      } else if (roll < 0.18) { // 12% Epic (26-40)
        wonTrophies = Math.floor(Math.random() * 15) + 26;
        rarity = "EPIC";
      } else if (roll < 0.45) { // 27% Rare (11-25)
        wonTrophies = Math.floor(Math.random() * 15) + 11;
        rarity = "RARE";
      } else { // 55% Common (1-10)
        wonTrophies = Math.floor(Math.random() * 10) + 1;
        rarity = "COMMON";
      }
    }

    wonTrophies = Math.max(1, Math.min(50, wonTrophies));

    if (luckElixirActive) {
      inv.activeLuckBoost = false;
      state.inventory = inv;
      state._directInventoryWrite = true;
    }

    const historyEntry = {
      date: todayStr,
      trophies: wonTrophies,
      rarity,
      streak: newStreak,
      boostedByElixir: luckElixirActive,
      timestamp: new Date().toISOString()
    };

    mb.lastOpenedDate = todayStr;
    mb.streak = newStreak;
    mb.totalOpened = (mb.totalOpened || 0) + 1;
    mb.history = Array.isArray(mb.history) ? mb.history : [];
    mb.history.unshift(historyEntry);
    if (mb.history.length > 50) mb.history.length = 50;

    const mbTx = {
      id: `mb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type: "received",
      counterpartyName: "Daily Mystery Box 🎁",
      counterpartyEmail: "mysterybox@dailygrind.local",
      amount: wonTrophies,
      note: `Daily Mystery Box (${rarity} · ${newStreak}-Day Streak${luckElixirActive ? ' · 🍀 2x Elixir' : ''})`,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    state.trophies = (Number(state.trophies) || 0) + wonTrophies;
    state.mysteryBox = mb;
    state.trophyTransfers = Array.isArray(state.trophyTransfers) ? state.trophyTransfers : [];
    state.trophyTransfers.unshift(mbTx);

    await this.saveTrackerState(cleanEmail, state);

    return {
      success: true,
      trophiesWon: wonTrophies,
      rarity,
      streak: newStreak,
      totalOpened: mb.totalOpened,
      newTotalTrophies: state.trophies,
      transaction: mbTx,
      lastOpenedDate: todayStr,
      luckElixirUsed: luckElixirActive,
      inventory: inv
    };
  },

  getShopCatalog() {
    return SHOP_CATALOG;
  },

  async buyShopItem(email, itemId, customInput = "") {
    if (!email) throw new Error("Email required");
    const cleanEmail = email.trim().toLowerCase();
    const catalogItem = SHOP_CATALOG.find(item => item.id === itemId);
    if (!catalogItem) throw new Error("Shop item not found.");

    const state = await this.getTrackerState(cleanEmail);
    const currentTrophies = Number(state.trophies) || 0;
    const inv = normalizeInventory(state.inventory);

    if (currentTrophies < catalogItem.price) {
      throw new Error(`Insufficient trophies! Need ${catalogItem.price} 🏆, you have ${currentTrophies} 🏆.`);
    }

    let cleanCustomText = null;
    if (catalogItem.customizable) {
      cleanCustomText = String(customInput || "").trim().replace(/\s+/g, " ");
      if (cleanCustomText.length < 2) {
        throw new Error("Please enter a custom title (at least 2 characters).");
      }
      if (cleanCustomText.length > 28) {
        throw new Error("Custom title must be 28 characters or fewer.");
      }
    }

    if (!catalogItem.repeatable) {
      const alreadyOwned = inv.items.some(i => i.itemId === catalogItem.id);
      if (alreadyOwned) {
        throw new Error(`You already own "${catalogItem.name}" in your Inventory!`);
      }
    }

    const nowIso = new Date().toISOString();
    const purchaseRecord = {
      id: `shop_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      itemId: catalogItem.id,
      name: cleanCustomText ? `Custom Title: ${cleanCustomText}` : catalogItem.name,
      category: catalogItem.category,
      price: catalogItem.price,
      rarity: catalogItem.rarity,
      customText: cleanCustomText,
      timestamp: nowIso
    };

    let addedItem = null;
    if (catalogItem.category === "booster") {
      const existingBooster = inv.items.find(i => i.itemId === catalogItem.id);
      if (existingBooster) {
        existingBooster.qty = (Number(existingBooster.qty) || 1) + 1;
        existingBooster.lastPurchasedAt = nowIso;
        addedItem = existingBooster;
      } else {
        addedItem = {
          uid: `inv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          itemId: catalogItem.id,
          name: catalogItem.name,
          subtitle: catalogItem.subtitle,
          category: catalogItem.category,
          rarity: catalogItem.rarity,
          icon: catalogItem.icon,
          accent: catalogItem.accent,
          pricePaid: catalogItem.price,
          qty: 1,
          purchasedAt: nowIso
        };
        inv.items.unshift(addedItem);
      }
    } else {
      addedItem = {
        uid: `inv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        itemId: catalogItem.id,
        name: cleanCustomText || catalogItem.name,
        subtitle: catalogItem.customizable ? "Forged 1-of-1 Custom Title" : catalogItem.subtitle,
        category: catalogItem.category,
        rarity: catalogItem.rarity,
        icon: catalogItem.icon,
        kanji: catalogItem.kanji || "",
        accent: catalogItem.accent,
        customText: cleanCustomText,
        pricePaid: catalogItem.price,
        qty: 1,
        purchasedAt: nowIso
      };
      inv.items.unshift(addedItem);

      // Auto-equip newly bought character, title, or aura for instant gratification!
      if (catalogItem.category === "character") {
        inv.equipped.character = catalogItem.id;
      } else if (catalogItem.category === "title") {
        inv.equipped.title = addedItem.uid;
      } else if (catalogItem.category === "aura") {
        inv.equipped.aura = catalogItem.id;
      }
    }

    inv.purchases.unshift(purchaseRecord);

    state.trophies = Math.max(0, currentTrophies - catalogItem.price);
    state.inventory = inv;
    state._directInventoryWrite = true;

    await this.saveTrackerState(cleanEmail, state);

    return {
      success: true,
      purchasedItem: addedItem,
      purchaseRecord,
      newTotalTrophies: state.trophies,
      inventory: inv
    };
  },

  async equipInventoryItem(email, uid, unequipCategory = null) {
    if (!email) throw new Error("Email required");
    const cleanEmail = email.trim().toLowerCase();
    const state = await this.getTrackerState(cleanEmail);
    const inv = normalizeInventory(state.inventory);

    if (unequipCategory && ["character", "title", "aura"].includes(unequipCategory)) {
      inv.equipped[unequipCategory] = null;
      state.inventory = inv;
      state._directInventoryWrite = true;
      await this.saveTrackerState(cleanEmail, state);
      return { success: true, inventory: inv };
    }

    const owned = inv.items.find(i => i.uid === uid || i.itemId === uid);
    if (!owned) throw new Error("Item not found in your Inventory.");

    if (owned.category === "character") {
      inv.equipped.character = owned.itemId;
    } else if (owned.category === "title") {
      inv.equipped.title = owned.uid;
    } else if (owned.category === "aura") {
      inv.equipped.aura = owned.itemId;
    } else {
      throw new Error("This item cannot be equipped.");
    }

    state.inventory = inv;
    state._directInventoryWrite = true;
    await this.saveTrackerState(cleanEmail, state);

    return { success: true, inventory: inv };
  },

  async useInventoryItem(email, itemId) {
    if (!email) throw new Error("Email required");
    const cleanEmail = email.trim().toLowerCase();
    const state = await this.getTrackerState(cleanEmail);
    const inv = normalizeInventory(state.inventory);

    const owned = inv.items.find(i => i.itemId === itemId || i.uid === itemId);
    if (!owned || (Number(owned.qty) || 0) < 1) {
      throw new Error("You don't have any left in your Inventory.");
    }

    if (owned.itemId === "boost_luck") {
      if (inv.activeLuckBoost) {
        throw new Error("Mystery Box 2x Luck Elixir is already active! Open your Mystery Box first.");
      }
      owned.qty = Math.max(0, (Number(owned.qty) || 1) - 1);
      if (owned.qty === 0) {
        inv.items = inv.items.filter(i => i.uid !== owned.uid);
      }
      inv.activeLuckBoost = true;
      state.inventory = inv;
      state._directInventoryWrite = true;
      await this.saveTrackerState(cleanEmail, state);
      return {
        success: true,
        message: "🍀 Mystery Box 2x Luck Elixir activated! Open your next Mystery Box for guaranteed high-tier odds.",
        inventory: inv
      };
    }

    if (owned.itemId === "boost_shield") {
      return {
        success: true,
        message: `🛡️ You have ${owned.qty} Streak Freeze Shield${owned.qty > 1 ? 's' : ''} guarding your Inventory!`,
        inventory: inv
      };
    }

    throw new Error("This item is a permanent collectible or cosmetic.");
  }
};
