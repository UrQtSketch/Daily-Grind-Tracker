/* Full-Stack Authentication Client with Hybrid Backend Sync and Offline Fallback */
(function () {
  const USERS_KEY = "daily-grind-users";
  const SESSION_KEY = "daily-grind-session";
  const TOKEN_KEY = "daily-grind-token";

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; }
  }
  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  function setSession(user, token = null) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      id: user.id || "",
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl || ""
    }));
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else if (token === false) localStorage.removeItem(TOKEN_KEY);
  }

  function isHttp() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  function validateGmail(email) {
    if (!email || typeof email !== "string") return false;
    const clean = email.trim().toLowerCase();
    const parts = clean.split("@");
    return parts.length === 2 && parts[0].length >= 1 && parts[1] === "gmail.com";
  }

  window.DailyGrindAuth = {
    current() {
      try {
        const sess = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (sess && (sess.isDemo || sess.email === "guest@dailygrind.local")) {
          localStorage.removeItem(SESSION_KEY);
          return null;
        }
        return sess;
      } catch { return null; }
    },
    getUser() {
      return this.current();
    },
    getToken() {
      return localStorage.getItem(TOKEN_KEY) || "";
    },

    async sendRegistrationOtp(name, email, password) {
      if (!validateGmail(email)) {
        throw new Error("Only @gmail.com email addresses are allowed.");
      }
      if (isHttp()) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 25000);
        try {
          const res = await fetch("/api/auth/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase(), password }),
            signal: controller.signal
          });
          clearTimeout(timeoutId);
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to send verification code.");
          return data;
        } catch (err) {
          clearTimeout(timeoutId);
          if (err.name === "AbortError") {
            throw new Error("Server took too long to respond. It may be waking up—please try clicking Send again.");
          }
          throw err;
        }
      }
      // Offline fallback
      return { success: true, message: "Verification code sent: 123456", devOtp: "123456" };
    },

    async verifyRegistrationOtp(email, otp) {
      if (!validateGmail(email)) {
        throw new Error("Only @gmail.com email addresses are allowed.");
      }
      if (isHttp()) {
        const res = await fetch("/api/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim().toLowerCase(), otp: otp.trim() })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Invalid verification code.");
        setSession(data.user, data.token);
        return data.user;
      }
      // Offline fallback
      if (otp.trim() !== "123456") throw new Error("Incorrect verification code.");
      const users = getUsers();
      let user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!user) {
        user = { name: "Grinder", email: email.trim().toLowerCase() };
        users.push(user);
        saveUsers(users);
      }
      setSession(user);
      return user;
    },

    async resendRegistrationOtp(email) {
      if (isHttp()) {
        const res = await fetch("/api/auth/resend-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim().toLowerCase() })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to resend verification code.");
        return data;
      }
      return { success: true, message: "Code resent: 123456" };
    },
    async register(name, email, password) {
      if (!validateGmail(email)) {
        throw new Error("Only @gmail.com email addresses are allowed.");
      }
      if (isHttp()) {
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email: email.trim().toLowerCase(), password })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Registration failed");
          setSession(data.user, data.token);
          // Also save in local cache
          const users = getUsers();
          if (!users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
            users.push({ name: data.user.name, email: data.user.email, password });
            saveUsers(users);
          }
          return data.user;
        } catch (err) {
          // If server is not reachable on localhost, fallback to client-side
          if (err.message.includes("failed to fetch") || err.message.includes("NetworkError")) {
            console.warn("Backend server not reached, using local fallback");
          } else {
            throw err;
          }
        }
      }

      // Offline / file:/// fallback
      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error("An account with this email already exists.");
      }
      const user = { name: name.trim(), email: email.trim().toLowerCase(), password };
      users.push(user);
      saveUsers(users);
      setSession(user);
      return user;
    },

    async login(email, password) {
      if (!email || !email.trim()) {
        throw new Error("Please enter your email address.");
      }
      if (!password) {
        throw new Error("Please enter your password.");
      }
      const cleanEmail = email.trim().toLowerCase();
      if (isHttp()) {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: cleanEmail, password })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "That email or password doesn’t match.");
          setSession(data.user, data.token);
          return data.user;
        } catch (err) {
          if (err.message && (err.message.includes("failed to fetch") || err.message.includes("NetworkError"))) {
            console.warn("Backend server not reached, using local fallback");
          } else {
            throw err;
          }
        }
      }

      // Offline / file:/// fallback
      const user = getUsers().find((item) => item.email.toLowerCase() === cleanEmail && item.password === password);
      if (!user) throw new Error("That email or password doesn’t match.");
      setSession(user);
      return user;
    },

    updateSession(fields) {
      const cur = this.current() || {};
      const updated = { ...cur, ...fields };
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      return updated;
    },

    async sendForgotPasswordOtp(email) {
      if (!validateGmail(email)) {
        throw new Error("Only @gmail.com email addresses are allowed.");
      }
      if (isHttp()) {
        const res = await fetch("/api/auth/forgot-password/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim().toLowerCase() })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to send reset code.");
        return data;
      }
      return { success: true, message: "Reset code sent: 123456" };
    },

    async verifyForgotPasswordOtp(email, otp, newPassword) {
      if (!validateGmail(email)) {
        throw new Error("Only @gmail.com email addresses are allowed.");
      }
      if (isHttp()) {
        const res = await fetch("/api/auth/forgot-password/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim().toLowerCase(), otp: otp.trim(), newPassword })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to reset password.");
        if (data.user && data.token) {
          setSession(data.user, data.token);
        }
        return data;
      }
      return { success: true, message: "Password updated successfully." };
    },

    async updateProfile({ name, avatarUrl }) {
      if (isHttp()) {
        const token = this.getToken();
        const res = await fetch("/api/user/profile", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ name, avatarUrl })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to update profile.");
        this.updateSession(data.user);
        return data.user;
      }
      const cur = this.current() || {};
      const updated = { ...cur, name: name || cur.name, avatarUrl: avatarUrl !== undefined ? avatarUrl : cur.avatarUrl };
      this.updateSession(updated);
      return updated;
    },

    async signOut() {
      const token = this.getToken();
      if (isHttp() && token) {
        try {
          await fetch("/api/auth/logout", {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}` }
          });
        } catch {}
      }
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(TOKEN_KEY);
    },

    async getTransferRecipients() {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          try {
            const res = await fetch("/api/trophies/recipients", {
              headers: { "Authorization": `Bearer ${token}` }
            });
            if (res.ok) {
              const data = await res.json();
              return data.recipients || [];
            }
          } catch {}
        }
      }
      return [
        { name: "Siya", email: "siya@gmail.com", trophies: 2 },
        { name: "Kabir Verma", email: "kabir@test.com", trophies: 3 },
        { name: "Sneha Roy", email: "sneha@test.com", trophies: 4 },
        { name: "Aryan Sharma", email: "disciplined.warrior.1789542113463@gmail.com", trophies: 5 }
      ];
    },

    async transferTrophies(recipient, amount, note = "") {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          const res = await fetch("/api/trophies/transfer", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ recipient, amount, note })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to transfer trophies.");
          return data;
        }
      }
      return null;
    },

    async getMailboxMessages() {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          try {
            const res = await fetch("/api/trophies/mailbox", {
              headers: { "Authorization": `Bearer ${token}` }
            });
            if (res.ok) {
              const data = await res.json();
              return data;
            }
          } catch {}
        }
      }
      return null;
    },

    async markMailboxRead() {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          try {
            await fetch("/api/trophies/mailbox/read", {
              method: "POST",
              headers: { "Authorization": `Bearer ${token}` }
            });
          } catch {}
        }
      }
    },

    async getMysteryBoxStatus(clientDate = null) {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          try {
            const dateQuery = clientDate ? `?date=${encodeURIComponent(clientDate)}` : "";
            const res = await fetch(`/api/mystery-box/status${dateQuery}`, {
              headers: { "Authorization": `Bearer ${token}` }
            });
            if (res.ok) return await res.json();
          } catch {}
        }
      }
      return null;
    },

    async openMysteryBox(clientDate = null) {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          const res = await fetch("/api/mystery-box/open", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ date: clientDate })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to open mystery box.");
          return data;
        }
      }
      throw new Error("You must be logged in to open the Mystery Box.");
    },

    async getShopCatalog() {
      if (isHttp()) {
        try {
          const res = await fetch("/api/shop/catalog");
          if (res.ok) return await res.json();
        } catch {}
      }
      return null;
    },

    async buyShopItem(itemId, customInput = "") {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          const res = await fetch("/api/shop/buy", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ itemId, customInput })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to buy item.");
          return data;
        }
      }
      throw new Error("You must be logged in to buy items from the Shop.");
    },

    async equipInventoryItem(uid, unequipCategory = null) {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          const res = await fetch("/api/inventory/equip", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ uid, unequipCategory })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to equip item.");
          return data;
        }
      }
      throw new Error("You must be logged in to manage Inventory.");
    },

    async useInventoryItem(itemId) {
      if (isHttp()) {
        const token = this.getToken();
        if (token) {
          const res = await fetch("/api/inventory/use", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ itemId })
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Failed to use item.");
          return data;
        }
      }
      throw new Error("You must be logged in to use Inventory items.");
    }
  };
})();
