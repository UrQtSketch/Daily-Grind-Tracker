(function () {
  const auth = window.DailyGrindAuth;
  const page = document.body;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const escapeHtml = (value) => value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));

  const spiritualQuotes = [
    { quote: "Arise, awake, and stop not until the goal is reached.", author: "SWAMI VIVEKANANDA" },
    { quote: "Karmanye vadhikaraste ma phaleshu kadachana (Focus entirely on your action, conquer all distraction).", author: "BHAGAVAD GITA 2.47" },
    { quote: "You have power over your mind - not outside events. Realize this, and you will find immense strength.", author: "MARCUS AURELIUS" },
    { quote: "Before you start any work, always ask yourself: Why am I doing it? What might the results be? Will I be successful?", author: "CHANAKYA" },
    { quote: "To succeed in your mission, you must have single-minded devotion to your goal.", author: "DR. A.P.J. ABDUL KALAM" },
    { quote: "The mind is everything. What you think you become. Guard your thoughts with unbroken discipline.", author: "BUDDHA" }
  ];

  const animeQuotes = [
    { quote: "I will never go back on my word. That is my nindo, my ninja way!", author: "NARUTO UZUMAKI" },
    { quote: "Power comes in response to a need, not a desire. You have to create that need.", author: "GOKU · DRAGON BALL Z" },
    { quote: "I alone level up. Stop hesitating. Slay the weakness inside you right now.", author: "SUNG JIN-WOO · SOLO LEVELING" },
    { quote: "Set your heart ablaze. Go beyond your limits. Grit your teeth and push forward.", author: "KYOJURO RENGOKU · DEMON SLAYER" },
    { quote: "Push past your limits. Right here, right now. That's the only way to grow.", author: "YAMI SUKEHIRO · BLACK CLOVER" },
    { quote: "Throughout heaven and earth, I alone am the honored one. Master your domain.", author: "SATORU GOJO · JUJUTSU KAISEN" },
    { quote: "You don't have enemies. No one has enemies. Conquer yourself first.", author: "THORFINN · VINLAND SAGA" },
    { quote: "The future belongs to those who build it today with their own hands.", author: "SHOYO HINATA · HAIKYUU!!" }
  ];

  function startSpiritualCanvas() {
    const canvas = document.getElementById("spiritualCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const particles = [];
    const count = 46;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.4 + 0.8,
        speedY: Math.random() * 0.7 + 0.25,
        speedX: (Math.random() - 0.5) * 0.45,
        alpha: Math.random() * 0.65 + 0.25,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.4 ? "255, 193, 7" : "255, 122, 69"
      });
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      // Radial warmth for sacred glow
      const gradient = ctx.createRadialGradient(width * 0.5, height * 0.6, 20, width * 0.5, height * 0.6, width * 0.65);
      gradient.addColorStop(0, "rgba(255, 193, 7, 0.06)");
      gradient.addColorStop(0.5, "rgba(255, 112, 67, 0.025)");
      gradient.addColorStop(1, "rgba(8, 11, 19, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x -= p.speedX;
        p.pulsePhase += p.pulseSpeed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        const currentAlpha = Math.max(0.08, p.alpha + Math.sin(p.pulsePhase) * 0.25);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${currentAlpha})`;
        ctx.shadowBlur = p.radius * 4;
        ctx.shadowColor = `rgba(${p.color}, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(render);
    }
    render();
  }

  function startSpiritualQuoteRotation() {
    const quoteEl = document.getElementById("spiritualQuote");
    const authorEl = document.getElementById("spiritualAuthor");
    if (!quoteEl || !authorEl) return;

    let index = 0;
    setInterval(() => {
      const mode = getAppMode();
      const activeList = mode === "anime" ? animeQuotes : spiritualQuotes;
      index = (index + 1) % activeList.length;
      quoteEl.style.transition = "opacity 0.4s ease";
      authorEl.style.transition = "opacity 0.4s ease";
      quoteEl.style.opacity = "0";
      authorEl.style.opacity = "0";
      setTimeout(() => {
        quoteEl.textContent = `“${activeList[index].quote}”`;
        authorEl.textContent = `— ${activeList[index].author}`;
        quoteEl.style.opacity = "1";
        authorEl.style.opacity = "1";
      }, 400);
    }, 7500);
  }

  function bindLegalModals() {
    const termsModal = document.getElementById("termsModal");
    const privacyModal = document.getElementById("privacyModal");

    const openTerms = (e) => { if (e) e.preventDefault(); if (termsModal) termsModal.showModal(); };
    const openPrivacy = (e) => { if (e) e.preventDefault(); if (privacyModal) privacyModal.showModal(); };

    const termsBtn = document.getElementById("openTermsBtn");
    if (termsBtn) termsBtn.addEventListener("click", openTerms);

    const privacyBtn = document.getElementById("openPrivacyBtn");
    if (privacyBtn) privacyBtn.addEventListener("click", openPrivacy);

    const sidebarTermsBtn = document.getElementById("sidebarTermsBtn");
    if (sidebarTermsBtn) sidebarTermsBtn.addEventListener("click", openTerms);

    const sidebarPrivacyBtn = document.getElementById("sidebarPrivacyBtn");
    if (sidebarPrivacyBtn) sidebarPrivacyBtn.addEventListener("click", openPrivacy);
  }

  function getAppMode() {
    return localStorage.getItem("daily-grind-mode") || "basic";
  }

  function getModeDisplayName(mode) {
    if (mode === "classic") return "Classic Mode";
    if (mode === "anime") return "Anime Mode";
    return "Basic Mode";
  }

  function getModeIcon(mode) {
    if (mode === "classic") return "🏛️";
    if (mode === "anime") return "⚔️";
    return "⚡";
  }

  function applyMode(mode, showNotification = false) {
    const validMode = (mode === "classic" || mode === "anime") ? mode : "basic";
    document.body.classList.toggle("classic-mode", validMode === "classic");
    document.body.classList.toggle("anime-mode", validMode === "anime");
    localStorage.setItem("daily-grind-mode", validMode);

    const modeIcon = document.getElementById("modeIcon");
    const modeLabel = document.getElementById("modeLabel");
    if (modeIcon && modeLabel) {
      modeIcon.textContent = getModeIcon(validMode);
      modeLabel.textContent = getModeDisplayName(validMode);
    }

    const settingsLabel = document.getElementById("settingsModeLabel");
    if (settingsLabel) {
      settingsLabel.textContent = getModeDisplayName(validMode);
    }

    const settingsIcon = document.getElementById("settingsModeIcon");
    const settingsText = document.getElementById("settingsModeLabelText");
    if (settingsIcon) settingsIcon.textContent = getModeIcon(validMode);
    if (settingsText) settingsText.textContent = getModeDisplayName(validMode);

    const themeCards = document.querySelectorAll("[data-set-theme]");
    themeCards.forEach((card) => {
      const isActive = card.dataset.setTheme === validMode;
      card.classList.toggle("is-active", isActive);
      const badge = card.querySelector(".theme-badge-check");
      if (badge) badge.textContent = isActive ? "ACTIVE ✓" : "SELECT";
    });

    if (showNotification && typeof showToast === "function") {
      if (validMode === "anime") {
        showToast("⚔️ Anime Mode awakened: Solo Leveling shadow aura, neon surges & battle warrior quotes!");
      } else if (validMode === "classic") {
        showToast("🏛️ Classic Mode activated: Sacred aura & ancient discipline wisdom.");
      } else {
        showToast("⚡ Basic Mode activated: Distraction-free clean focus.");
      }
    }
  }

  function initModeSelector() {
    const savedMode = getAppMode();
    applyMode(savedMode || "basic", false);
  }

  function isGmailAddress(email) {
    if (!email || typeof email !== "string") return false;
    const clean = email.trim().toLowerCase();
    const parts = clean.split("@");
    return parts.length === 2 && parts[0].length >= 1 && parts[1] === "gmail.com";
  }

  function showAuthPage() {
    startSpiritualCanvas();
    startSpiritualQuoteRotation();
    bindLegalModals();

    // Universal password visibility toggle
    document.addEventListener("click", (event) => {
      const btn = event.target.closest(".password-toggle-btn");
      if (!btn) return;
      event.preventDefault();
      const wrap = btn.closest(".password-input-wrap");
      if (!wrap) return;
      const input = wrap.querySelector("input");
      if (!input) return;
      if (input.type === "password") {
        input.type = "text";
        btn.textContent = "🙈";
        btn.setAttribute("aria-label", "Hide password");
      } else {
        input.type = "password";
        btn.textContent = "👁️";
        btn.setAttribute("aria-label", "Show password");
      }
    });

    const form = $("#loginForm");
    if (form) {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const error = $("#loginError");
        if (error) error.textContent = "";
        const email = ($("#loginEmail")?.value || "").trim().toLowerCase();
        const password = $("#loginPassword")?.value || "";
        if (!email) {
          if (error) error.textContent = "Please enter your email address.";
          return;
        }
        if (!password) {
          if (error) error.textContent = "Please enter your password.";
          return;
        }
        const submitBtn = form.querySelector(".auth-submit");
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Entering your grind...";
        }
        try {
          await auth.login(email, password);
          window.location.assign("index.html");
        } catch (err) {
          if (error) error.textContent = (err && err.message) || String(err) || "That email or password doesn’t match.";
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `Enter your grind <span>→</span>`;
          }
        }
      });

      // Forgot Password Modal Wiring
      const openForgotBtn = $("#openForgotPassBtn");
      const forgotModal = $("#forgotPassModal");
      const forgotStep1 = $("#forgotStep1");
      const forgotStep2 = $("#forgotStep2");
      const forgotForm1 = $("#forgotForm1");
      const forgotForm2 = $("#forgotForm2");
      const forgotEmailInput = $("#forgotEmailInput");
      const forgotEmailDisplay = $("#forgotEmailDisplay");
      const forgotError1 = $("#forgotError1");
      const forgotError2 = $("#forgotError2");
      const forgotSuccess = $("#forgotSuccess");
      const sendResetCodeBtn = $("#sendResetCodeBtn");
      const confirmResetBtn = $("#confirmResetBtn");
      const resendForgotOtpBtn = $("#resendForgotOtpBtn");
      const forgotResendTimer = $("#forgotResendTimer");
      const backToStep1Btn = $("#backToStep1Btn");

      let forgotPendingEmail = "";
      let forgotCountdown = 30;
      let forgotInterval = null;

      function startForgotResendTimer() {
        forgotCountdown = 30;
        if (resendForgotOtpBtn) resendForgotOtpBtn.disabled = true;
        if (forgotResendTimer) forgotResendTimer.textContent = `${forgotCountdown}s`;
        clearInterval(forgotInterval);
        forgotInterval = setInterval(() => {
          forgotCountdown--;
          if (forgotResendTimer) forgotResendTimer.textContent = `${forgotCountdown}s`;
          if (forgotCountdown <= 0) {
            clearInterval(forgotInterval);
            if (resendForgotOtpBtn) {
              resendForgotOtpBtn.disabled = false;
              resendForgotOtpBtn.textContent = "Resend Code";
            }
          }
        }, 1000);
      }

      if (openForgotBtn && forgotModal) {
        openForgotBtn.addEventListener("click", () => {
          if (forgotEmailInput && $("#loginEmail")) {
            forgotEmailInput.value = $("#loginEmail").value.trim();
          }
          if (forgotError1) { forgotError1.textContent = ""; forgotError1.style.display = "none"; }
          if (forgotError2) { forgotError2.textContent = ""; forgotError2.style.display = "none"; }
          if (forgotSuccess) { forgotSuccess.textContent = ""; forgotSuccess.style.display = "none"; }
          if (forgotStep1) forgotStep1.style.display = "block";
          if (forgotStep2) forgotStep2.style.display = "none";
          forgotModal.showModal();
        });

        if (forgotForm1) {
          forgotForm1.addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = (forgotEmailInput ? forgotEmailInput.value : "").trim().toLowerCase();
            if (!isGmailAddress(email)) {
              if (forgotError1) {
                forgotError1.textContent = "Please enter a valid @gmail.com address.";
                forgotError1.style.display = "block";
              }
              return;
            }
            if (forgotError1) forgotError1.style.display = "none";
            if (sendResetCodeBtn) {
              sendResetCodeBtn.disabled = true;
              sendResetCodeBtn.textContent = "Sending Code...";
            }
            try {
              await auth.sendForgotPasswordOtp(email);
              forgotPendingEmail = email;
              if (forgotEmailDisplay) forgotEmailDisplay.textContent = email;
              if (forgotStep1) forgotStep1.style.display = "none";
              if (forgotStep2) forgotStep2.style.display = "block";
              startForgotResendTimer();
            } catch (err) {
              if (forgotError1) {
                forgotError1.textContent = err.message || "Failed to send reset code.";
                forgotError1.style.display = "block";
              }
            } finally {
              if (sendResetCodeBtn) {
                sendResetCodeBtn.disabled = false;
                sendResetCodeBtn.textContent = "Send Reset Code ⚡";
              }
            }
          });
        }

        if (forgotForm2) {
          forgotForm2.addEventListener("submit", async (e) => {
            e.preventDefault();
            const otp = ($("#resetOtpInput") ? $("#resetOtpInput").value : "").trim();
            const newPassword = ($("#newPasswordInput") ? $("#newPasswordInput").value : "");
            if (otp.length !== 6) {
              if (forgotError2) {
                forgotError2.textContent = "Please enter the complete 6-digit code.";
                forgotError2.style.display = "block";
              }
              return;
            }
            if (newPassword.length < 6) {
              if (forgotError2) {
                forgotError2.textContent = "Password must be at least 6 characters long.";
                forgotError2.style.display = "block";
              }
              return;
            }
            if (forgotError2) forgotError2.style.display = "none";
            if (confirmResetBtn) {
              confirmResetBtn.disabled = true;
              confirmResetBtn.textContent = "Updating Password...";
            }
            try {
              await auth.verifyForgotPasswordOtp(forgotPendingEmail, otp, newPassword);
              if (forgotSuccess) {
                forgotSuccess.textContent = "Password updated! Redirecting to grind...";
                forgotSuccess.style.display = "block";
              }
              setTimeout(() => {
                window.location.assign("index.html");
              }, 1000);
            } catch (err) {
              if (forgotError2) {
                forgotError2.textContent = err.message || "Failed to reset password.";
                forgotError2.style.display = "block";
              }
              if (confirmResetBtn) {
                confirmResetBtn.disabled = false;
                confirmResetBtn.textContent = "Update Password & Login 🔒";
              }
            }
          });
        }

        if (resendForgotOtpBtn) {
          resendForgotOtpBtn.addEventListener("click", async () => {
            if (forgotCountdown > 0 || !forgotPendingEmail) return;
            resendForgotOtpBtn.disabled = true;
            resendForgotOtpBtn.textContent = "Sending...";
            try {
              await auth.sendForgotPasswordOtp(forgotPendingEmail);
              startForgotResendTimer();
              if (forgotError2) forgotError2.style.display = "none";
            } catch (err) {
              if (forgotError2) {
                forgotError2.textContent = err.message || "Failed to resend code.";
                forgotError2.style.display = "block";
              }
            }
          });
        }

        if (backToStep1Btn) {
          backToStep1Btn.addEventListener("click", () => {
            clearInterval(forgotInterval);
            if (forgotStep1) forgotStep1.style.display = "block";
            if (forgotStep2) forgotStep2.style.display = "none";
            if (forgotError1) forgotError1.style.display = "none";
            if (forgotError2) forgotError2.style.display = "none";
          });
        }
      }
    }

    const register = $("#registerForm");
    const stepDetails = $("#stepDetails");
    const stepOtp = $("#stepOtp");
    const otpForm = $("#otpForm");
    const sendOtpBtn = $("#sendOtpBtn");
    const verifyOtpBtn = $("#verifyOtpBtn");
    const resendOtpBtn = $("#resendOtpBtn");
    const changeEmailBtn = $("#changeEmailBtn");
    const otpEmailTarget = $("#otpEmailTarget");
    const otpCodeInput = $("#otpCodeInput");
    const otpError = $("#otpError");
    const otpSuccess = $("#otpSuccess");
    const registerError = $("#registerError");

    let pendingEmail = "";
    let resendCountdown = 30;
    let resendInterval = null;

    function startResendTimer() {
      if (resendInterval) clearInterval(resendInterval);
      resendCountdown = 30;
      if (!resendOtpBtn) return;
      resendOtpBtn.disabled = true;
      resendOtpBtn.style.opacity = "0.6";
      resendOtpBtn.innerHTML = `Resend Code (<span id="resendTimer">${resendCountdown}s</span>)`;

      resendInterval = setInterval(() => {
        resendCountdown--;
        const timerSpan = $("#resendTimer");
        if (timerSpan) timerSpan.textContent = `${resendCountdown}s`;
        if (resendCountdown <= 0) {
          clearInterval(resendInterval);
          resendOtpBtn.disabled = false;
          resendOtpBtn.style.opacity = "1";
          resendOtpBtn.textContent = "Resend Code ↻";
        }
      }, 1000);
    }

    if (register) {
      register.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (registerError) registerError.textContent = "";
        const name = $("#registerName")?.value.trim();
        const email = $("#registerEmail")?.value.trim();
        const password = $("#registerPassword")?.value;

        if (!name || name.length < 2) {
          if (registerError) registerError.textContent = "Please tell us your name (at least 2 characters).";
          return;
        }
        if (!email || !isGmailAddress(email)) {
          if (registerError) registerError.textContent = "Only @gmail.com email addresses are allowed.";
          return;
        }
        if (!password || password.length < 6) {
          if (registerError) registerError.textContent = "Password must be at least 6 characters.";
          return;
        }

        let statusTimer = null;
        if (sendOtpBtn) {
          sendOtpBtn.disabled = true;
          sendOtpBtn.textContent = "Sending Code to Gmail...";
          statusTimer = setTimeout(() => {
            if (sendOtpBtn && sendOtpBtn.disabled) {
              sendOtpBtn.textContent = "Connecting to email server...";
            }
          }, 3500);
        }

        try {
          const resData = await auth.sendRegistrationOtp(name, email, password);
          if (statusTimer) clearTimeout(statusTimer);
          pendingEmail = email.toLowerCase();
          if (otpEmailTarget) otpEmailTarget.textContent = pendingEmail;

          // Transition to Step 2
          if (stepDetails) stepDetails.style.display = "none";
          if (stepOtp) stepOtp.style.display = "block";
          if (otpCodeInput) {
            otpCodeInput.value = "";
            otpCodeInput.focus();
          }
          if (otpError) otpError.textContent = "";
          if (otpSuccess) {
            otpSuccess.style.display = "block";
            otpSuccess.textContent = `A 6-digit verification code has been sent to ${pendingEmail}. Please check your Gmail inbox (or Spam folder).`;
            setTimeout(() => { if (otpSuccess) otpSuccess.style.display = "none"; }, 10000);
          }
          startResendTimer();
        } catch (err) {
          if (statusTimer) clearTimeout(statusTimer);
          if (registerError) registerError.textContent = err.message || "Failed to send verification code.";
        } finally {
          if (sendOtpBtn) {
            sendOtpBtn.disabled = false;
            sendOtpBtn.textContent = "Send Verification Code ⚡";
          }
        }
      });
    }

    if (otpForm) {
      otpForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (otpError) otpError.textContent = "";
        const code = otpCodeInput?.value.trim() || "";
        if (code.length !== 6) {
          if (otpError) otpError.textContent = "Please enter the complete 6-digit code.";
          return;
        }

        if (verifyOtpBtn) {
          verifyOtpBtn.disabled = true;
          verifyOtpBtn.textContent = "Verifying...";
        }

        try {
          await auth.verifyRegistrationOtp(pendingEmail, code);
          sessionStorage.setItem("just_registered", "true");
          window.location.assign("index.html");
        } catch (err) {
          if (otpError) otpError.textContent = err.message || "Verification failed.";
        } finally {
          if (verifyOtpBtn) {
            verifyOtpBtn.disabled = false;
            verifyOtpBtn.innerHTML = "Verify & Enter Grind <span>→</span>";
          }
        }
      });
    }

    if (resendOtpBtn) {
      resendOtpBtn.addEventListener("click", async () => {
        if (!pendingEmail) return;
        if (resendCountdown > 0 && resendOtpBtn.disabled) return;
        try {
          resendOtpBtn.disabled = true;
          resendOtpBtn.textContent = "Resending...";
          const resendData = await auth.resendRegistrationOtp(pendingEmail);
          if (otpSuccess) {
            otpSuccess.style.display = "block";
            otpSuccess.textContent = `A fresh verification code has been sent to ${pendingEmail}.`;
            setTimeout(() => { if (otpSuccess) otpSuccess.style.display = "none"; }, 10000);
          }
          startResendTimer();
        } catch (err) {
          if (otpError) otpError.textContent = err.message || "Failed to resend code.";
          resendOtpBtn.disabled = false;
          resendOtpBtn.textContent = "Resend Code ↻";
        }
      });
    }

    if (changeEmailBtn) {
      changeEmailBtn.addEventListener("click", () => {
        if (stepOtp) stepOtp.style.display = "none";
        if (stepDetails) stepDetails.style.display = "block";
        if (registerError) registerError.textContent = "";
        if (otpError) otpError.textContent = "";
        if (resendInterval) clearInterval(resendInterval);
      });
    }
  }

  if (!$("#taskList")) { showAuthPage(); return; }

  // Require active authentication: if not logged in, redirect to login page
  if (!auth.current()) {
    window.location.assign("login.html");
    return;
  }

  const seededTasks = [
    { id: 1, label: "Gym / Workout", icon: "⌁", type: "fitness", done: true },
    { id: 2, label: "Coding Practice", icon: "‹/›", type: "learning", done: true },
    { id: 3, label: "GrindNation Work", icon: "▣", type: "focus", done: false },
    { id: 4, label: "Journaling", icon: "▤", type: "mindset", done: true },
    { id: 5, label: "Meditation / Detox", icon: "◒", type: "mindset", done: false },
    { id: 6, label: "Language Learning", icon: "A", type: "learning", done: false },
    { id: 7, label: "Mock Test / Revision", icon: "▥", type: "learning", done: true },
    { id: 8, label: "Water Intake", icon: "◈", type: "fitness", done: true },
    { id: 9, label: "Sleep (Hours)", icon: "☾", type: "mindset", done: false }
  ];
  let query = "";
  let currentView = "dashboard";
  let quizSelectedDomain = "core";
  let quizSelectedTopic = "datascience";
  let quizSelectedLevel = "beginner";
  let activeQuizReport = null;
  let currentQuestionSelectedOption = null;
  const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const validViews = ["dashboard", "inventory", "shop", "vault", "mailbox", "quiz", "leaderboard", "habits", "goals", "analytics", "history", "journal", "notes", "settings", "support", "admin"];

  let shopActiveCategory = "all";
  let invActiveCategory = "all";
  let shopCatalogCache = null;

  const DEFAULT_SHOP_CATALOG = [
    { id: "char_naruto", name: "Naruto Uzumaki", subtitle: "Naruto Shippuden · Sage Mode", category: "character", rarity: "RARE", price: 15, icon: "🦊", kanji: "忍", accent: "#ff8c00", description: "Never goes back on his word. Fuel your 751-day ninja way with relentless grit.", repeatable: false },
    { id: "char_itachi", name: "Itachi Uchiha", subtitle: "Naruto Shippuden · Mangekyo Sharingan", category: "character", rarity: "EPIC", price: 45, icon: "🦅", kanji: "写", accent: "#ef4444", description: "Silent sacrifice, supreme composure, and crystal-clear vision under pressure.", repeatable: false },
    { id: "char_tanjiro", name: "Tanjiro Kamado", subtitle: "Demon Slayer · Hinokami Kagura", category: "character", rarity: "RARE", price: 20, icon: "🌊", kanji: "日", accent: "#f97316", description: "Total concentration breathing through every tough workout and study session.", repeatable: false },
    { id: "char_rengoku", name: "Kyojuro Rengoku", subtitle: "Demon Slayer · Flame Hashira", category: "character", rarity: "EPIC", price: 35, icon: "🔥", kanji: "炎", accent: "#fb7185", description: "Set your heart ablaze! Zero excuses until every daily task is conquered.", repeatable: false },
    { id: "char_zoro", name: "Roronoa Zoro", subtitle: "One Piece · King of Hell", category: "character", rarity: "RARE", price: 25, icon: "⚔️", kanji: "剣", accent: "#22c55e", description: "Nothing happened. Carries the heaviest discipline when nobody else is watching.", repeatable: false },
    { id: "char_luffy", name: "Monkey D. Luffy", subtitle: "One Piece · Gear 5 Sun God", category: "character", rarity: "LEGENDARY", price: 60, icon: "👒", kanji: "王", accent: "#f8fafc", description: "Fearless conqueror energy chasing the #1 Pirate King spot on the leaderboard.", repeatable: false },
    { id: "char_vegeta", name: "Vegeta", subtitle: "Dragon Ball Super · Ultra Ego", category: "character", rarity: "EPIC", price: 40, icon: "👑", kanji: "誇", accent: "#a855f7", description: "Saiyan Prince pride: trains harder every single day to surpass everyone above.", repeatable: false },
    { id: "char_goku", name: "Son Goku", subtitle: "Dragon Ball Super · Ultra Instinct", category: "character", rarity: "LEGENDARY", price: 50, icon: "⚡", kanji: "超", accent: "#eab308", description: "Breaks past every limit wall and awakens a blinding silver-gold aura.", repeatable: false },
    { id: "char_levi", name: "Levi Ackerman", subtitle: "Attack on Titan · Survey Captain", category: "character", rarity: "EPIC", price: 35, icon: "🗡️", kanji: "翼", accent: "#14b8a6", description: "Humanity's strongest soldier: cold precision, zero excuses, unmatched execution.", repeatable: false },
    { id: "char_eren", name: "Eren Yeager", subtitle: "Attack on Titan · Founding Titan", category: "character", rarity: "EPIC", price: 45, icon: "⚡", kanji: "進", accent: "#10b981", description: "Keep moving forward until all obstacles and procrastination are destroyed.", repeatable: false },
    { id: "char_gojo", name: "Satoru Gojo", subtitle: "Jujutsu Kaisen · Limitless Six Eyes", category: "character", rarity: "LEGENDARY", price: 55, icon: "🔮", kanji: "∞", accent: "#38bdf8", description: "Domain Expansion: Infinite Void. Throughout heaven and earth, you alone are locked in.", repeatable: false },
    { id: "char_sukuna", name: "Ryomen Sukuna", subtitle: "Jujutsu Kaisen · King of Curses", category: "character", rarity: "MYTHIC", price: 85, icon: "👹", kanji: "呪", accent: "#f43f5e", description: "Malevolent Shrine mythic presence reserved for grinders who dominate every arena.", repeatable: false },
    { id: "char_jinwoo", name: "Sung Jin-Woo", subtitle: "Solo Leveling · Shadow Monarch", category: "character", rarity: "LEGENDARY", price: 70, icon: "👤", kanji: "影", accent: "#c084fc", description: "The System chose you. Arise and command an unstoppable streak across all 751 days.", repeatable: false },
    { id: "char_ichigo", name: "Ichigo Kurosaki", subtitle: "Bleach · True Bankai", category: "character", rarity: "EPIC", price: 50, icon: "🌙", kanji: "斬", accent: "#fb923c", description: "Unleashes Getsuga Tenshou focus to slice right through daily resistance.", repeatable: false },

    { id: "title_forged", name: "Forge Your Own Custom Title", subtitle: "1-of-1 Personalized Title", category: "title", rarity: "LEGENDARY", price: 35, icon: "✍️", accent: "#f59e0b", description: "Write your own custom title (up to 28 characters) and equip it on your profile & leaderboard!", repeatable: true, customizable: true },
    { id: "title_lonewolf", name: "Silent Alpha", subtitle: "Custom Profile Title", category: "title", rarity: "COMMON", price: 12, icon: "🐺", accent: "#94a3b8", description: "Equippable title: Silent Alpha. Work in silence, let your inventory speak.", repeatable: false },
    { id: "title_hashira", name: "Hashira of Focus", subtitle: "Custom Profile Title", category: "title", rarity: "RARE", price: 18, icon: "🔥", accent: "#fb7185", description: "Equippable title: Hashira of Focus. Peak pillar-grade daily discipline.", repeatable: false },
    { id: "title_hokage", name: "Grind Hokage", subtitle: "Custom Profile Title", category: "title", rarity: "RARE", price: 20, icon: "🍃", accent: "#f97316", description: "Equippable title: Grind Hokage. Leader of the Hidden Consistency Village.", repeatable: false },
    { id: "title_monarch", name: "Shadow Monarch", subtitle: "Custom Profile Title", category: "title", rarity: "EPIC", price: 25, icon: "👑", accent: "#c084fc", description: "Equippable title: Shadow Monarch. Arise above every missed habit.", repeatable: false },
    { id: "title_saiyan", name: "Ultra Instinct Grinder", subtitle: "Custom Profile Title", category: "title", rarity: "LEGENDARY", price: 40, icon: "⚡", accent: "#facc15", description: "Equippable title: Ultra Instinct Grinder. Effortless autonomous execution.", repeatable: false },
    { id: "title_sovereign", name: "Cosmic Sovereign", subtitle: "Custom Profile Title", category: "title", rarity: "MYTHIC", price: 75, icon: "🌌", accent: "#38bdf8", description: "Equippable title: Cosmic Sovereign. Ultimate prestige across all 751 days.", repeatable: false },

    { id: "aura_cyber", name: "Cyber Neon Frame", subtitle: "Animated Profile Aura", category: "aura", rarity: "RARE", price: 22, icon: "💠", accent: "#06b6d4", description: "Wraps your profile card, avatar, and leaderboard entry in an electric cyan neon pulse.", repeatable: false },
    { id: "aura_crimson", name: "Crimson Sharingan Aura", subtitle: "Animated Battle Aura", category: "aura", rarity: "EPIC", price: 40, icon: "🩸", accent: "#ef4444", description: "Fierce crimson-black battle aura that radiates pure intensity on your name & avatar.", repeatable: false },
    { id: "aura_golden", name: "Super Golden Aura", subtitle: "Radiant Saiyan Glow", category: "aura", rarity: "LEGENDARY", price: 55, icon: "✨", accent: "#fbbf24", description: "Supercharged golden shimmer effect around your profile and leaderboard badge.", repeatable: false },
    { id: "aura_void", name: "Void Monarch Aura", subtitle: "Mythic Shadow Mist", category: "aura", rarity: "MYTHIC", price: 80, icon: "🟣", accent: "#a855f7", description: "Royal violet eclipse glow reserved for top-tier warriors.", repeatable: false },

    { id: "boost_shield", name: "Streak Freeze Shield", subtitle: "Inactivity Protection Consumable", category: "booster", rarity: "RARE", price: 15, icon: "🛡️", accent: "#3b82f6", description: "Keep in Inventory as a discipline shield & safety emblem for your quest.", repeatable: true },
    { id: "boost_luck", name: "Mystery Box 2x Luck Elixir", subtitle: "Active Mystery Box Booster", category: "booster", rarity: "EPIC", price: 18, icon: "🍀", accent: "#22c55e", description: "Activate from Inventory before opening your Daily Mystery Box for guaranteed Rare/Epic/Legendary odds!", repeatable: true },
    { id: "relic_katana", name: "Obsidian Katana Relic", subtitle: "Collectible Relic", category: "relic", rarity: "EPIC", price: 30, icon: "🗡️", accent: "#64748b", description: "A razor-sharp obsidian blade displayed inside your Inventory showcase.", repeatable: false },
    { id: "relic_dragon", name: "Imperial Dragon Relic", subtitle: "Mythic Trophy Collectible", category: "relic", rarity: "MYTHIC", price: 100, icon: "🐉", accent: "#f59e0b", description: "A golden dragon statue crafted for legends who conquer hundreds of quests.", repeatable: false }
  ];

  function getShopCatalogList() {
    return (Array.isArray(shopCatalogCache) && shopCatalogCache.length) ? shopCatalogCache : DEFAULT_SHOP_CATALOG;
  }

  function renderAnimeArtworkSvg(itemId, size = 64) {
    const configs = {
      char_naruto: { bg1: "#ff7b00", bg2: "#451a03", hair: "#facc15", eye: "#38bdf8", kanji: "忍", accent: "#fb923c" },
      char_itachi: { bg1: "#b91c1c", bg2: "#09090b", hair: "#18181b", eye: "#ef4444", kanji: "写", accent: "#f87171" },
      char_tanjiro: { bg1: "#dc2626", bg2: "#064e3b", hair: "#450a0a", eye: "#f97316", kanji: "日", accent: "#34d399" },
      char_rengoku: { bg1: "#ea580c", bg2: "#450a0a", hair: "#fde047", eye: "#fb923c", kanji: "炎", accent: "#facc15" },
      char_zoro: { bg1: "#16a34a", bg2: "#052e16", hair: "#4ade80", eye: "#fde047", kanji: "剣", accent: "#22c55e" },
      char_luffy: { bg1: "#f1f5f9", bg2: "#1e1b4b", hair: "#e2e8f0", eye: "#ef4444", kanji: "王", accent: "#facc15" },
      char_vegeta: { bg1: "#7e22ce", bg2: "#0f172a", hair: "#c084fc", eye: "#a855f7", kanji: "誇", accent: "#d8b4fe" },
      char_goku: { bg1: "#eab308", bg2: "#1e1b4b", hair: "#fef08a", eye: "#e2e8f0", kanji: "超", accent: "#facc15" },
      char_levi: { bg1: "#0d9488", bg2: "#0f172a", hair: "#1e293b", eye: "#5eead4", kanji: "翼", accent: "#2dd4bf" },
      char_eren: { bg1: "#059669", bg2: "#061612", hair: "#27272a", eye: "#34d399", kanji: "進", accent: "#10b981" },
      char_gojo: { bg1: "#0284c7", bg2: "#1e1b4b", hair: "#f8fafc", eye: "#38bdf8", kanji: "∞", accent: "#7dd3fc" },
      char_sukuna: { bg1: "#be123c", bg2: "#18040a", hair: "#fda4af", eye: "#ef4444", kanji: "呪", accent: "#fb7185" },
      char_jinwoo: { bg1: "#7e22ce", bg2: "#090514", hair: "#1e1b4b", eye: "#a855f7", kanji: "影", accent: "#c084fc" },
      char_ichigo: { bg1: "#ea580c", bg2: "#18181b", hair: "#fb923c", eye: "#facc15", kanji: "斬", accent: "#fb923c" }
    };
    const c = configs[itemId] || configs.char_jinwoo;
    const uid = `${itemId}_${Math.random().toString(36).slice(2, 6)}`;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 80 80" class="anime-portrait-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="ag_${uid}" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="${c.bg1}" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="${c.bg2}" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="80" height="80" rx="20" fill="url(#ag_${uid})" stroke="${c.accent}" stroke-width="2.5"/>
        <circle cx="40" cy="40" r="31" fill="none" stroke="${c.accent}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="64" y="23" font-size="14" font-weight="900" fill="${c.accent}" fill-opacity="0.7" text-anchor="middle">${c.kanji}</text>
        <!-- Stylized Anime Silhouette Bust -->
        <path d="M18 76 C20 58, 60 58, 62 76 Z" fill="#0b101d" stroke="${c.accent}" stroke-width="1.5"/>
        <!-- Spiky Hair / Aura Crown -->
        <path d="M22 36 L16 24 L27 28 L33 14 L41 24 L49 13 L53 27 L64 23 L58 37 Z" fill="${c.hair}" opacity="0.95"/>
        <!-- Face Contour -->
        <path d="M26 34 C26 24, 54 24, 54 34 C54 48, 46 56, 40 57 C34 56, 26 48, 26 34 Z" fill="#f8fafc" fill-opacity="0.94"/>
        <!-- Fierce Anime Eyes -->
        <path d="M30 37 L37 39 L31 41 Z" fill="${c.eye}"/>
        <path d="M50 37 L43 39 L49 41 Z" fill="${c.eye}"/>
        <circle cx="34" cy="39" r="1.3" fill="#ffffff"/>
        <circle cx="46" cy="39" r="1.3" fill="#ffffff"/>
        <!-- Energy Flare -->
        <path d="M36 49 Q40 52 44 49" stroke="#0f172a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </svg>`;
  }

  function renderShopItemVisual(item, size = 64) {
    const id = item.itemId || item.id;
    if (item.category === "character") {
      return renderAnimeArtworkSvg(id, size);
    }
    if (item.category === "aura") {
      return `<div class="shop-aura-orb shop-aura-${id}" style="width:${size}px;height:${size}px;"><span>${item.icon || '✨'}</span></div>`;
    }
    if (item.category === "title") {
      return `<div class="shop-title-crest" style="width:${size}px;height:${size}px;border-color:${item.accent || '#fbbf24'};"><span>${item.icon || '👑'}</span></div>`;
    }
    return `<div class="shop-relic-orb" style="width:${size}px;height:${size}px;border-color:${item.accent || '#38bdf8'};"><span>${item.icon || '🎁'}</span></div>`;
  }

  function getUserInventory() {
    const raw = (trackerState && trackerState.inventory) ? trackerState.inventory : {};
    return {
      items: Array.isArray(raw.items) ? raw.items : [],
      purchases: Array.isArray(raw.purchases) ? raw.purchases : [],
      equipped: (raw.equipped && typeof raw.equipped === "object") ? raw.equipped : { character: null, title: null, aura: null },
      activeLuckBoost: !!raw.activeLuckBoost
    };
  }

  function getEquippedUserCosmetics() {
    const inv = getUserInventory();
    let character = null;
    let titleText = null;
    let aura = inv.equipped.aura || null;
    if (inv.equipped.character) {
      const cat = getShopCatalogList().find(c => c.id === inv.equipped.character);
      const owned = inv.items.find(i => i.itemId === inv.equipped.character);
      if (owned) {
        character = { itemId: owned.itemId, name: cat?.name || owned.name, icon: cat?.icon || owned.icon || "🎌", kanji: cat?.kanji || owned.kanji || "" };
      }
    }
    if (inv.equipped.title) {
      const ownedTitle = inv.items.find(i => i.uid === inv.equipped.title || i.itemId === inv.equipped.title);
      if (ownedTitle) {
        titleText = ownedTitle.customText || ownedTitle.name;
      }
    }
    if (aura) {
      const ownedAura = inv.items.find(i => i.itemId === aura || i.uid === aura);
      if (!ownedAura) aura = null;
    }
    return { character, titleText, aura };
  }

  /* -------------------------------------------------------------
     30-TIER DISCIPLINED TITLES PROGRESSION ROSTER
     Milestones strictly honor the 5, 10, 20, 40, 50, 100 pattern
     across Tier 1 (1-100), Tier 2 (101-200), Tier 3 (201-300),
     and Tier 4 (301-751 Endgame GOAT status).
  ------------------------------------------------------------- */
  const TITLES_ROSTER = [
    // Tier 1: 1 - 100 Trophies
    { id: 1, title: "The Starter", icon: "🌱", trophies: 5, tier: "Tier 1", energy: "First Spark of Commitment" },
    { id: 2, title: "The Initiator", icon: "⚡", trophies: 10, tier: "Tier 1", energy: "Ignition of Daily Momentum" },
    { id: 3, title: "The Grinder", icon: "🔥", trophies: 20, tier: "Tier 1", energy: "Forged in the Furnace of Repetition" },
    { id: 4, title: "The Warrior", icon: "⚔️", trophies: 40, tier: "Tier 1", energy: "Conquering Weakness & Excuses" },
    { id: 5, title: "Iron Discipline", icon: "🦾", trophies: 50, tier: "Tier 1", energy: "Unbending Will & Absolute Consistency" },
    { id: 6, title: "Locked In", icon: "👁️", trophies: 75, tier: "Tier 1", energy: "Pure Tunnel Vision & Zero Distraction" },
    { id: 7, title: "The Unbreakable", icon: "🗿", trophies: 100, tier: "Tier 1", energy: "A Century of Solid Granite Habits" },

    // Tier 2: 101 - 200 Trophies
    { id: 8, title: "Shadow Grinder", icon: "🥷", trophies: 105, tier: "Tier 2", energy: "Quiet Execution When Nobody Watches" },
    { id: 9, title: "Lone Grinder", icon: "🐺", trophies: 110, tier: "Tier 2", energy: "Hungry, Self-Sufficient & Relentless" },
    { id: 10, title: "The Relentless One", icon: "🔥", trophies: 120, tier: "Tier 2", energy: "An Unquenchable Hunger for Victory" },
    { id: 11, title: "Battle Hardened", icon: "⚔️", trophies: 140, tier: "Tier 2", energy: "Tested in Tough Days and Victorious" },
    { id: 12, title: "Momentum Master", icon: "⚡", trophies: 150, tier: "Tier 2", energy: "Effortless Flow & High Speed Output" },
    { id: 13, title: "Discipline Beast", icon: "🛡️", trophies: 175, tier: "Tier 2", energy: "Ferocious Focus & Fortress of Habit" },
    { id: 14, title: "Mind Over Matter", icon: "🧠", trophies: 200, tier: "Tier 2", energy: "Mastery Over Every Negative Impulse" },

    // Tier 3: 201 - 300 Trophies
    { id: 15, title: "Dark Horse", icon: "🌑", trophies: 205, tier: "Tier 3", energy: "The Silent Contender Ready to Rule" },
    { id: 16, title: "Peak Performer", icon: "🏆", trophies: 210, tier: "Tier 3", energy: "Operating at the Highest Level" },
    { id: 17, title: "Diamond Mind", icon: "💎", trophies: 220, tier: "Tier 3", energy: "Formed Under Pressure, Impossible to Shatter" },
    { id: 18, title: "The Conqueror", icon: "🔱", trophies: 240, tier: "Tier 3", energy: "Dominating Every Challenge in Sight" },
    { id: 19, title: "Built Different", icon: "🗿", trophies: 250, tier: "Tier 3", energy: "Standing Out From the Ordinary Crowd" },
    { id: 20, title: "The Elite", icon: "💎", trophies: 275, tier: "Tier 3", energy: "The Upper Echelon of True Grind" },
    { id: 21, title: "The Mastermind", icon: "👑", trophies: 300, tier: "Tier 3", energy: "Architect of Long-Term Greatness" },

    // Tier 4: 301 - 751 Trophies (Endgame & Immortal Legacy)
    { id: 22, title: "The Dominator", icon: "🐺", trophies: 320, tier: "Tier 4", energy: "Supreme Reign Over Daily Routines" },
    { id: 23, title: "No Quit", icon: "🔥", trophies: 350, tier: "Tier 4", energy: "Surrender is Erased From the Vocabulary" },
    { id: 24, title: "Unstoppable Force", icon: "⚡", trophies: 400, tier: "Tier 4", energy: "No Obstacle on Earth Can Slow You Down" },
    { id: 25, title: "Apex Legend", icon: "🐉", trophies: 450, tier: "Tier 4", energy: "At the Pinnacle of the Mountain" },
    { id: 26, title: "The Unmatched", icon: "👑", trophies: 500, tier: "Tier 4", energy: "In a Class Completely of Your Own" },
    { id: 27, title: "Limitless", icon: "💀", trophies: 550, tier: "Tier 4", energy: "Beyond Conventional Human Bounds" },
    { id: 28, title: "The Legend", icon: "🐉", trophies: 600, tier: "Tier 4", energy: "Stories Will Be Told of This Quest" },
    { id: 29, title: "Beyond Limits", icon: "🐐", trophies: 675, tier: "Tier 4", energy: "Transcendence of the Finite Mind" },
    { id: 30, title: "THE GOAT", icon: "🐐", trophies: 751, tier: "Tier 4", energy: "Greatest of All Time · 751 Days Unbroken" },

    // Tier 5: Immortal & Mythic God Tier (1,000 - 5,000 Trophies)
    { id: 31, title: "GRIND OVERLORD", icon: "👑", trophies: 1000, tier: "Tier 5 · God Tier", energy: "You don't chase consistency anymore. You ARE consistency." },
    { id: 32, title: "ETERNAL GRINDER", icon: "🐉", trophies: 3000, tier: "Tier 5 · God Tier", energy: "Thousands of wins. One mindset. Never stopped." },
    { id: 33, title: "THE UNTOUCHABLE", icon: "🐐", trophies: 5000, tier: "Tier 5 · Mythic Tier", energy: "5,000 trophies. A level almost nobody reaches." }
  ];

  function getTitleProgress(totalTrophies) {
    const t = Math.max(0, Number(totalTrophies) || 0);
    const unlocked = TITLES_ROSTER.filter(item => t >= item.trophies);
    const current = unlocked.length ? unlocked[unlocked.length - 1] : {
      id: 0,
      title: "Initiate Grinder",
      icon: "🌱",
      trophies: 0,
      tier: "Pre-Rank",
      energy: "Beginning the 751-day ascent."
    };
    const next = TITLES_ROSTER.find(item => t < item.trophies) || null;
    const needed = next ? Math.max(0, next.trophies - t) : 0;
    const base = current.trophies || 0;
    const pct = next ? Math.min(100, Math.max(0, Math.round(((t - base) / (next.trophies - base)) * 100))) : 100;

    return {
      current,
      next,
      needed,
      totalTrophies: t,
      unlocked,
      unlockedCount: unlocked.length,
      totalCount: TITLES_ROSTER.length,
      progressPercent: pct
    };
  }

  function getTrophyLedger() {
    const records = [];
    const rewards = (trackerState && trackerState.rewards) || {};
    Object.keys(rewards).forEach(date => {
      const r = rewards[date];
      records.push({
        id: `reward-${date}`,
        date: date,
        day: r.day || 1,
        type: "reward",
        trophies: Number(r.trophiesEarned) || getTrophiesForDay(r.day || 1),
        source: `Day ${r.day || 1} Quest Conquered · 100% Tasks Complete`,
        quote: r.quote || "",
        author: r.author || "",
        timestamp: r.completedAt || `${date}T20:00:00Z`
      });
    });

    if (trackerState && trackerState.recentPenalty && trackerState.recentPenalty.trophiesLost > 0) {
      const p = trackerState.recentPenalty;
      records.push({
        id: `penalty-${p.date}`,
        date: p.date,
        day: "—",
        type: "penalty",
        trophies: -Math.abs(Number(p.trophiesLost) || 1),
        source: `5-Day Inactivity Penalty (${p.daysInactive} days inactive)`,
        quote: "Discipline is what you do every day, not just when you feel like it.",
        author: "SYSTEM PENALTY",
        timestamp: `${p.date}T00:00:00Z`
      });
    }

    if (trackerState && Array.isArray(trackerState.quizRewards)) {
      trackerState.quizRewards.forEach((q, idx) => {
        records.push({
          id: `quiz-${q.timestamp || idx}`,
          date: q.date || localDateKey(),
          day: "Arena",
          type: "reward",
          trophies: Number(q.trophies) || 1,
          source: `Skill Arena: ${q.topicTitle} (${(q.level || 'Beginner').toUpperCase()}) · Score ${q.score}/10`,
          quote: q.rankTitle || "Knowledge meets relentless execution.",
          author: "SKILL ARENA",
          timestamp: new Date(q.timestamp || Date.now()).toISOString()
        });
      });
    }

    if (trackerState && Array.isArray(trackerState.trophyTransfers)) {
      trackerState.trophyTransfers.forEach((tx) => {
        const isSent = tx.type === "sent";
        records.push({
          id: tx.id || `tx-${tx.timestamp}`,
          date: (tx.timestamp || new Date().toISOString()).slice(0, 10),
          day: "Transfer",
          type: isSent ? "transfer_sent" : "transfer_received",
          trophies: isSent ? -Math.abs(Number(tx.amount)) : Math.abs(Number(tx.amount)),
          source: isSent
            ? `Gifted ${tx.amount} 🏆 to ${tx.counterpartyName || tx.counterpartyEmail}`
            : `Received ${tx.amount} 🏆 gift from ${tx.counterpartyName || tx.counterpartyEmail}`,
          quote: tx.note || (isSent ? "A gift of discipline and encouragement." : "Honored by a fellow grinder's generosity."),
          author: isSent ? "TROPHY SENT" : "TROPHY RECEIVED",
          timestamp: tx.timestamp || new Date().toISOString(),
          counterparty: tx.counterpartyName || tx.counterpartyEmail
        });
      });
    }

    const invPurchases = (trackerState && trackerState.inventory && Array.isArray(trackerState.inventory.purchases)) ? trackerState.inventory.purchases : [];
    invPurchases.forEach((p, idx) => {
      const pDate = (p.timestamp || new Date().toISOString()).slice(0, 10);
      records.push({
        id: p.id || `shop-${idx}`,
        date: pDate,
        day: "Shop",
        type: "shop_purchase",
        trophies: -Math.abs(Number(p.price) || 0),
        source: `Purchased "${p.name}" from Trophy Shop`,
        quote: `Added to Inventory (${p.rarity || 'RARE'} · ${(p.category || 'item').toUpperCase()})`,
        author: "TROPHY SHOP",
        timestamp: p.timestamp || new Date().toISOString()
      });
    });

    records.sort((a, b) => new Date(b.timestamp || b.date).getTime() - new Date(a.timestamp || a.date).getTime());
    return records;
  }

  function user() { return auth.current() || { name: "Grinder", email: "user@dailygrind.local" }; }
  function initials(name) { return (name || "G").split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase(); }
  function localDateKey(date = new Date()) { const local = new Date(date); return `${local.getFullYear()}-${String(local.getMonth() + 1).padStart(2, "0")}-${String(local.getDate()).padStart(2, "0")}`; }
  function dateKeyAtOffset(days) { const date = new Date(); date.setDate(date.getDate() + days); return localDateKey(date); }
  function getPreviousDateKey(dateStr) {
    if (!dateStr) return dateKeyAtOffset(-1);
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      d.setDate(d.getDate() - 1);
      return localDateKey(d);
    }
    return dateKeyAtOffset(-1);
  }
  function starterTasks(markComplete = false) { return seededTasks.map((task) => ({ ...task, done: markComplete ? task.done : false })); }
  function getTrophiesForDay(dayNum) {
    // Standard minimum quest reward
    return 2;
  }

  function getDailyQuizUsage() {
    const today = localDateKey();
    if (!trackerState || !trackerState.quizDailyUsage || trackerState.quizDailyUsage.date !== today) {
      if (trackerState) {
        trackerState.quizDailyUsage = { date: today, count: 0, sessions: [], playedDomainModes: {} };
      } else {
        return { date: today, count: 0, sessions: [], playedDomainModes: {} };
      }
    }
    if (!trackerState.quizDailyUsage.playedDomainModes) {
      trackerState.quizDailyUsage.playedDomainModes = {};
    }
    return trackerState.quizDailyUsage;
  }

  function getDomainForTopic(topicId) {
    if (typeof DailyGrindQuiz !== "undefined") {
      const domains = DailyGrindQuiz.getDomains();
      for (const [dKey, dVal] of Object.entries(domains)) {
        if (dVal.topics && dVal.topics.some(t => t.id === topicId)) {
          return dKey;
        }
      }
    }
    return quizSelectedDomain || "core";
  }

  function isDomainModeLockedToday(domKey, levelKey) {
    const usage = getDailyQuizUsage();
    if (usage.playedDomainModes && usage.playedDomainModes[domKey] && usage.playedDomainModes[domKey].includes(levelKey)) {
      return true;
    }
    if (usage.sessions && Array.isArray(usage.sessions)) {
      return usage.sessions.some(s => {
        const sDom = s.domain || getDomainForTopic(s.topic);
        return sDom === domKey && s.level === levelKey;
      });
    }
    return false;
  }

  function calculateTotalTrophies() {
    if (trackerState && trackerState.trophies != null && !isNaN(trackerState.trophies)) {
      return Number(trackerState.trophies);
    }

    const rewards = (typeof trackerState !== "undefined" && trackerState?.rewards) || {};
    let ledgerTotal = Object.values(rewards).reduce((acc, r) => acc + (Number(r.trophiesEarned) || 2), 0);
    const quizRewards = (typeof trackerState !== "undefined" && trackerState?.quizRewards) || [];
    ledgerTotal += quizRewards.reduce((acc, q) => acc + (Number(q.trophies) || 1), 0);

    const mysteryHistory = (typeof trackerState !== "undefined" && trackerState?.mysteryBox && Array.isArray(trackerState.mysteryBox.history)) ? trackerState.mysteryBox.history : [];
    ledgerTotal += mysteryHistory.reduce((acc, m) => acc + (Number(m.trophies) || 0), 0);

    const transfers = (typeof trackerState !== "undefined" && Array.isArray(trackerState?.trophyTransfers)) ? trackerState.trophyTransfers : [];
    let netTransfers = 0;
    for (const t of transfers) {
      if (t.id && String(t.id).startsWith("mb_")) continue;
      if (t.type === "received") netTransfers += (Number(t.amount) || 0);
      else if (t.type === "sent") netTransfers -= (Number(t.amount) || 0);
    }
    const shopPurchases = (typeof trackerState !== "undefined" && trackerState?.inventory && Array.isArray(trackerState.inventory.purchases)) ? trackerState.inventory.purchases : [];
    const shopSpent = shopPurchases.reduce((acc, p) => acc + (Number(p.price) || 0), 0);
    const minLegitimate = Math.max(0, ledgerTotal + netTransfers - shopSpent);

    const direct = (typeof trackerState !== "undefined" && trackerState && trackerState.trophies != null && !isNaN(trackerState.trophies))
      ? Number(trackerState.trophies)
      : 0;

    const finalTrophies = Math.max(direct, minLegitimate);
    if (typeof trackerState !== "undefined" && trackerState && trackerState.trophies !== finalTrophies) {
      trackerState.trophies = finalTrophies;
    }
    return finalTrophies;
  }

  function updateTrophyDisplay() {
    const count = calculateTotalTrophies();
    const progress = getTitleProgress(count);
    const cos = getEquippedUserCosmetics();
    const activeTitleDisplay = cos.titleText ? `✨ ${cos.titleText}` : `${progress.current.icon} ${progress.current.title}`;
    const userBadge = $("#userTrophyCount");
    if (userBadge) userBadge.textContent = count;
    const profileBadge = $("#profileTrophyCount");
    if (profileBadge) profileBadge.textContent = count;
    const historyBadge = $("#historyTrophiesVal");
    if (historyBadge) historyBadge.textContent = count;
    const vaultHero = $("#vaultHeroBalance");
    if (vaultHero) vaultHero.textContent = count;
    const shopHero = $("#shopTrophyBalance");
    if (shopHero) shopHero.textContent = `${count} 🏆`;
    if ($("#userTrophyBadge")) {
      $("#userTrophyBadge").title = `${count} Trophies · Active Title: ${activeTitleDisplay}`;
    }
  }

  function trackerStorageKey() { return `daily-grind-tracker:${user().email.toLowerCase()}`; }
  function freshTrackerState() { return { dailyTasks: {}, goals: [], notes: [], journal: [], rewards: {}, quizRewards: [], quizDailyUsage: null, trophies: 0, trophyTransfers: [], mysteryBox: { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] }, inventory: { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false }, lastActiveDate: localDateKey(), recentPenalty: null, songBaseOffset: null }; }

  function checkLocalInactivity(state) {
    if (!state) return state;
    state.lastActiveDate = localDateKey();
    state.recentPenalty = null;
    return state;
  }

  function loadTrackerState() {
    try {
      const saved = JSON.parse(localStorage.getItem(trackerStorageKey()));
      const rewards = saved?.rewards || {};
      let computedTrophies = Object.values(rewards).reduce((acc, r) => acc + (Number(r.trophiesEarned) || 2), 0);
      const quizRewards = saved?.quizRewards || [];
      computedTrophies += quizRewards.reduce((acc, q) => acc + (Number(q.trophies) || 1), 0);

      const transfers = Array.isArray(saved?.trophyTransfers) ? saved.trophyTransfers : [];
      let netTransfers = 0;
      for (const t of transfers) {
        if (t.id && String(t.id).startsWith("mb_")) continue;
        if (t.type === "received") netTransfers += (Number(t.amount) || 0);
        else if (t.type === "sent") netTransfers -= (Number(t.amount) || 0);
      }
      const savedInv = saved?.inventory || { items: [], purchases: [], equipped: { character: null, title: null, aura: null }, activeLuckBoost: false };
      const shopPurchases = Array.isArray(savedInv.purchases) ? savedInv.purchases : [];
      const shopSpent = shopPurchases.reduce((acc, p) => acc + (Number(p.price) || 0), 0);
      const minLegitimate = Math.max(0, computedTrophies + netTransfers - shopSpent);

      const stored = (saved?.trophies != null && !isNaN(saved.trophies)) ? Number(saved.trophies) : 0;
      const finalTrophies = Math.max(stored, minLegitimate);
      const state = {
        dailyTasks: saved?.dailyTasks || {},
        goals: saved?.goals || [],
        notes: saved?.notes || [],
        journal: saved?.journal || [],
        rewards: rewards,
        quizRewards: quizRewards,
        quizDailyUsage: saved?.quizDailyUsage || null,
        trophies: finalTrophies,
        trophyTransfers: transfers,
        mysteryBox: saved?.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] },
        inventory: savedInv,
        lastActiveDate: localDateKey(),
        recentPenalty: null
      };
      return checkLocalInactivity(state);
    } catch { return freshTrackerState(); }
  }

  let syncDebounceTimer = null;
  function saveTrackerState(syncToBackend = true) {
    trackerState.lastActiveDate = localDateKey();
    localStorage.setItem(trackerStorageKey(), JSON.stringify(trackerState));
      const token = auth.getToken();
      if (syncToBackend && token && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
        clearTimeout(syncDebounceTimer);
        syncDebounceTimer = setTimeout(() => {
          fetch("/api/tracker", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(trackerState)
          }).catch(() => {});
        }, 120);
      }
  }

  function showPenaltyModal(penalty, currentTrophies) {
    const modal = $("#penaltyModal");
    if (!modal) return;
    const daysEl = $("#penaltyDaysCount");
    const lossEl = $("#penaltyLossCount");
    const balanceEl = $("#penaltyCurrentTrophies");
    const descEl = $("#penaltyDesc");

    if (daysEl) daysEl.textContent = penalty.daysInactive || 6;
    if (lossEl) lossEl.textContent = `-${penalty.trophiesLost != null ? penalty.trophiesLost : 1}`;
    if (balanceEl) balanceEl.textContent = currentTrophies;
    if (descEl) {
      descEl.textContent = `You were inactive for ${penalty.daysInactive} days. The 5-day inactivity rule deducted ${penalty.trophiesLost} ${penalty.trophiesLost === 1 ? "trophy" : "trophies"} (-1 per day after 5 days).`;
    }

    try { modal.showModal(); } catch { modal.setAttribute("open", "true"); }
  }

  async function syncFromBackend() {
    const token = auth.getToken();
    if (!token || !(window.location.protocol === "http:" || window.location.protocol === "https:")) return;
    try {
      const res = await fetch("/api/tracker", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.state) {
          if (data.state.dailyTasks && Object.keys(data.state.dailyTasks).length > 0) {
            trackerState.dailyTasks = data.state.dailyTasks;
          }
          if (data.state.rewards && Object.keys(data.state.rewards).length > 0) {
            trackerState.rewards = data.state.rewards;
          }
          if (data.state.goals && data.state.goals.length) trackerState.goals = data.state.goals;
          if (data.state.notes && data.state.notes.length) trackerState.notes = data.state.notes;
          if (data.state.journal && data.state.journal.length) trackerState.journal = data.state.journal;
          if (Array.isArray(data.state.quizRewards)) {
            trackerState.quizRewards = data.state.quizRewards;
          }
          if (Array.isArray(data.state.trophyTransfers)) {
            const localTransfers = Array.isArray(trackerState.trophyTransfers) ? trackerState.trophyTransfers : [];
            const tMap = new Map();
            data.state.trophyTransfers.forEach(t => {
              if (t && (t.id || t.timestamp)) tMap.set(String(t.id || `tx_${t.timestamp}`), t);
            });
            localTransfers.forEach(t => {
              if (t && (t.id || t.timestamp)) {
                const k = String(t.id || `tx_${t.timestamp}`);
                if (!tMap.has(k)) tMap.set(k, t);
              }
            });
            trackerState.trophyTransfers = Array.from(tMap.values()).sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
            refreshMailboxBadges();
          }
          if (data.state.trophies != null && !isNaN(data.state.trophies)) {
            trackerState.trophies = Number(data.state.trophies);
          }
          if (data.state.mysteryBox) {
            trackerState.mysteryBox = data.state.mysteryBox;
          }
          if (data.state.inventory) {
            trackerState.inventory = data.state.inventory;
          }
          if (data.state.quizDailyUsage) {
            const today = localDateKey();
            if (data.state.quizDailyUsage.date === today) {
              trackerState.quizDailyUsage = data.state.quizDailyUsage;
            }
          }
          if (data.state.lastActiveDate) trackerState.lastActiveDate = data.state.lastActiveDate;
          trackerState.recentPenalty = null;

          saveTrackerState(false);
          tasks = tasksForDate(activeDate);
          renderTasks();
          renderChart();
          refreshMetrics();
          updateTrophyDisplay();
          applyProfile();
          if (currentView === "inventory" || currentView === "shop") {
            renderSecondaryView(currentView);
          }
        }
      }
    } catch {}
  }

  function tasksForDate(date) {
    if (!trackerState.dailyTasks[date]) {
      trackerState.dailyTasks[date] = starterTasks(false);
      saveTrackerState();
    }
    return trackerState.dailyTasks[date];
  }
  let trackerState = loadTrackerState();
  let activeDate = localDateKey();
  let tasks = tasksForDate(activeDate);

  function applyProfile() {
    const profile = user();
    const cos = getEquippedUserCosmetics();
    const auraClasses = ["has-aura-aura_cyber", "has-aura-aura_crimson", "has-aura-aura_golden", "has-aura-aura_void"];

    $$('[data-profile-name]').forEach((node) => { node.textContent = node.tagName === "SPAN" && node.closest(".sidebar-quote") ? profile.name.toUpperCase() : profile.name; });
    $$('[data-avatar]').forEach((node) => {
      node.classList.remove(...auraClasses);
      if (cos.aura) node.classList.add(`has-aura-${cos.aura}`);
      if (profile && profile.avatarUrl) {
        node.innerHTML = `<img src="${escapeHtml(profile.avatarUrl)}" alt="${escapeHtml(profile.name)}" class="topbar-avatar-img" />`;
      } else if (cos.character) {
        node.innerHTML = renderAnimeArtworkSvg(cos.character.itemId, 28);
      } else {
        node.textContent = initials(profile ? profile.name : "Grinder");
      }
    });
    const profBtn = $("#profileButton");
    if (profBtn) {
      profBtn.classList.remove(...auraClasses);
      if (cos.aura) profBtn.classList.add(`has-aura-${cos.aura}`);
      let companionEl = profBtn.querySelector(".profile-equipped-companion");
      if (cos.character) {
        if (!companionEl) {
          companionEl = document.createElement("span");
          companionEl.className = "profile-equipped-companion";
          profBtn.insertBefore(companionEl, profBtn.querySelector(".chevron"));
        }
        companionEl.title = `Equipped Companion: ${cos.character.name}`;
        companionEl.textContent = cos.character.icon;
      } else if (companionEl) {
        companionEl.remove();
      }
    }
    $$('[data-profile-email]').forEach((node) => { node.textContent = profile ? profile.email : ""; });
  }

  function renderTasks() {
    const list = $("#taskList");
    const visibleTasks = tasks.filter((task) => task.label.toLowerCase().includes(query));
    list.innerHTML = visibleTasks.map((task) => `
      <div class="task-row ${task.done ? "is-done" : ""}" data-task-id="${task.id}">
        <button class="check-button" type="button" aria-label="Mark ${escapeHtml(task.label)} as ${task.done ? "not done" : "done"}" aria-pressed="${task.done}">${task.done ? "✓" : ""}</button>
        <span class="task-symbol ${task.type}">${task.icon}</span>
        <span class="task-name">${escapeHtml(task.label)}</span>
        <span class="task-status">${task.done ? "Done" : "Not Done"}</span>
        <button class="more-button" type="button" aria-label="More options for ${escapeHtml(task.label)}">•••</button>
      </div>`).join("");
    $("#emptyTasks").hidden = visibleTasks.length !== 0;
    list.querySelectorAll(".check-button").forEach((button) => button.addEventListener("click", () => toggleTask(Number(button.closest(".task-row").dataset.taskId))));
    list.querySelectorAll(".more-button").forEach((button) => button.addEventListener("click", () => removeTask(Number(button.closest(".task-row").dataset.taskId))));
    refreshMetrics();
    if (currentView === "habits") renderSecondaryView("habits");
  }

  const DAILY_DISCIPLINE_QUOTES = [
    { text: "You didn't negotiate with your mind today. You showed up, executed every task, and earned your self-respect.", author: "DAY 1 · INITIATION" },
    { text: "Discipline is choosing between what you want now and what you want most. Today you chose who you will become.", author: "DAY 2 · COMMITMENT" },
    { text: "Two days was a start; three days is the birth of momentum. The hardest days are behind you.", author: "DAY 3 · MOMENTUM" },
    { text: "While the world made excuses today, you made progress. Consistency is your true competitive edge.", author: "DAY 4 · RESILIENCE" },
    { text: "Small promises kept to yourself every single day build an unbreakable character.", author: "DAY 5 · INTEGRITY" },
    { text: "You put in the reps when nobody was watching. The quiet work always speaks the loudest.", author: "DAY 6 · THE WORK" },
    { text: "One full week conquered. Look in the mirror—that is the person who follows through.", author: "DAY 7 · WEEK ONE" },
    { text: "Motivation gets you going, but discipline keeps you growing. You are mastering your impulses.", author: "DAY 8 · MASTERY" },
    { text: "Every completed task today was a vote of confidence in your future self.", author: "DAY 9 · IDENTITY" },
    { text: "Double digits achieved. The foundation is set. Your standard has permanently been elevated.", author: "DAY 10 · ELEVATION" },
    { text: "You don't need easy days. You just need the grit to conquer the hard ones. Another day done.", author: "DAY 11 · GRIT" },
    { text: "Success is the sum of small efforts repeated day in and day out. Today’s brick is firmly laid.", author: "DAY 12 · COMPOUNDING" },
    { text: "When you control your daily actions, you control your destiny. Day complete. Stand proud.", author: "DAY 13 · CONTROL" },
    { text: "Two weeks of showing up. You are no longer someone who just talks about goals—you execute them.", author: "DAY 14 · FORTITUDE" },
    { text: "Discipline is the bridge between intention and reality. You walked that bridge today.", author: "DAY 15 · FOCUS" },
    { text: "Comfort is the enemy of progress. Today you chose discomfort and grew stronger for it.", author: "DAY 16 · GROWTH" },
    { text: "The difference between who you were and who you want to be is what you did today.", author: "DAY 17 · TRANSFORMATION" },
    { text: "Do not count the days—make the days count. Today was made legendary.", author: "DAY 18 · IMPACT" },
    { text: "Your future is created by what you do today, not tomorrow. Outstanding follow-through.", author: "DAY 19 · PERSISTENCE" },
    { text: "Twenty days strong. The mind will quit a thousand times before the body. You conquered both.", author: "DAY 20 · WILLPOWER" },
    { text: "Three full weeks of relentless execution. This is no longer a challenge—it is your standard.", author: "DAY 21 · NEW HABIT" },
    { text: "Never shrink your ambition to fit your current comfort. You stretched your capability today.", author: "DAY 22 · AMBITION" },
    { text: "The man who loves walking will walk further than the man who loves the destination.", author: "DAY 23 · EMBRACE" },
    { text: "Tough situations never last, but tough, disciplined people do. Promise kept.", author: "DAY 24 · TOUGHNESS" },
    { text: "A quarter century of days in this quest. Look back at where you started. Feel that progress.", author: "DAY 25 · MILESTONE" },
    { text: "Victory is not an event—it is a daily collection of small, disciplined wins.", author: "DAY 26 · REPETITION" },
    { text: "You did what needed to be done, regardless of how you felt. That is the definition of power.", author: "DAY 27 · SOVEREIGNTY" },
    { text: "Four weeks unbroken. Most people gave up days ago. You are built differently.", author: "DAY 28 · ENDURANCE" },
    { text: "Doubt kills more dreams than failure ever will. Today, action killed all doubt.", author: "DAY 29 · ACTION" },
    { text: "One month of unbroken resolve. You have forged a shield of daily discipline.", author: "DAY 30 · CENTURY RUN" }
  ];

  function getDailyQuote(dayNum, dateStr = "") {
    if (dayNum > 0 && dayNum <= DAILY_DISCIPLINE_QUOTES.length) return DAILY_DISCIPLINE_QUOTES[dayNum - 1];
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) hash = (hash << 5) - hash + dateStr.charCodeAt(i);
    const idx = Math.abs(hash + dayNum) % DAILY_DISCIPLINE_QUOTES.length;
    return DAILY_DISCIPLINE_QUOTES[idx];
  }

  let confettiAnimId = null;
  function startConfetti() {
    const canvas = $("#rewardCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width || 440;
    canvas.height = rect.height || 480;

    const colors = ["#ff3d59", "#ff9500", "#ffd000", "#45eaa8", "#32b9ff", "#b65aff"];
    const particles = Array.from({ length: 65 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 14,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 12,
      opacity: 1,
      decay: Math.random() * 0.008 + 0.008
    }));

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.98;
        p.rotation += p.vrot;
        p.opacity -= p.decay;
        if (p.opacity > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });
      if (alive) confettiAnimId = requestAnimationFrame(frame);
    }
    frame();
  }

  /* -------------------------------------------------------------
     MOTIVATIONAL CELEBRATION ANTHEMS (ORIGINAL YOUTUBE SONGS)
     Full 51-Track Roster from songs.txt: 30 Hindi + 11 English + 10 Bhojpuri
     All verified official full songs/videos (0 trailers)
     Non-repeating 51-day rotation cycle (repeats on Day 52)
  ------------------------------------------------------------- */
  const CELEBRATION_TRACKS = [
    // 30 HINDI SONGS
    { id: 1, title: "Kar Har Maidaan Fateh — Sanju", ytId: "9iIX4PBplAY", lang: "HINDI", flag: "🇮🇳", energy: "Triumphant Warrior March · Sanju" },
    { id: 2, title: "Zinda — Bhaag Milkha Bhaag", ytId: "Ax0G_P2dSBw", lang: "HINDI", flag: "🇮🇳", energy: "High Voltage Fire & Agility · Bhaag Milkha Bhaag" },
    { id: 3, title: "Lakshya Title Track — Lakshya", ytId: "8DMF0U6xV78", lang: "HINDI", flag: "🇮🇳", energy: "Laser Focus & Unshakable Purpose · Lakshya" },
    { id: 4, title: "Aashayein — Iqbal", ytId: "bmyv0nRkDmc", lang: "HINDI", flag: "🇮🇳", energy: "Hope, Faith & Limitless Dreams · Iqbal" },
    { id: 5, title: "Besabriyaan — M.S. Dhoni", ytId: "UBBHpoW3AKA", lang: "HINDI", flag: "🇮🇳", energy: "Hunger For Excellence & Relentless Drive · M.S. Dhoni" },
    { id: 6, title: "Aarambh Hai Prachand — Gulaal", ytId: "x9feF5rtMAc", lang: "HINDI", flag: "🇮🇳", energy: "Sacred War Cry & High Voltage Prana · Gulaal" },
    { id: 7, title: "Chak De India — Chak De! India", ytId: "bnqLzCsffwY", lang: "HINDI", flag: "🇮🇳", energy: "Adrenaline Blood Rush · Chak De! India" },
    { id: 8, title: "Sultan Title Song — Sultan", ytId: "abiL84EAWSY", lang: "HINDI", flag: "🇮🇳", energy: "Khoon Mein Mitti, Akhaada Comeback · Sultan" },
    { id: 9, title: "Dangal Title Track — Dangal", ytId: "91ZI3IrojMU", lang: "HINDI", flag: "🇮🇳", energy: "Relentless Beast Mode & Iron Discipline · Dangal" },
    { id: 10, title: "Jhuk Na Paunga — Raid", ytId: "OV37j0SJy_U", lang: "HINDI", flag: "🇮🇳", energy: "Unbending Integrity & Spine of Steel · Raid" },
    { id: 11, title: "Ziddi Dil — Mary Kom", ytId: "puKD3nkB1h4", lang: "HINDI", flag: "🇮🇳", energy: "Unyielding Roar & Unbroken Spirit · Mary Kom" },
    { id: 12, title: "Apna Time Aayega — Gully Boy", ytId: "jFGKJBPFdUA", lang: "HINDI", flag: "🇮🇳", energy: "Raw Hustle & Manifesting Destiny · Gully Boy" },
    { id: 13, title: "Parwah Nahi — M.S. Dhoni", ytId: "PMXducIESQE", lang: "HINDI", flag: "🇮🇳", energy: "Fearless Execution, Zero Doubts · M.S. Dhoni" },
    { id: 14, title: "Brothers Anthem — Brothers", ytId: "IjBAgWKW12Y", lang: "HINDI", flag: "🇮🇳", energy: "Raw Power, Grit & Unstoppable Will · Brothers" },
    { id: 15, title: "Jag Ghoomeya — Sultan", ytId: "t10sQb0Zmjs", lang: "HINDI", flag: "🇮🇳", energy: "Soulful Inner Peace & Victory · Sultan" },
    { id: 16, title: "Chak Lein De — Chandni Chowk to China", ytId: "kd-6aw99DpA", lang: "HINDI", flag: "🇮🇳", energy: "Rise After Every Fall · Chandni Chowk to China" },
    { id: 17, title: "Ruk Jana Nahin — Imtihaan", ytId: "9XhkhCMHU7I", lang: "HINDI", flag: "🇮🇳", energy: "Timeless Resilience & The Long March · Imtihaan" },
    { id: 18, title: "Yun Hi Chala Chal — Swades", ytId: "JbNlkYQG5XI", lang: "HINDI", flag: "🇮🇳", energy: "Joy of The Journey & Inner Calling · Swades" },
    { id: 19, title: "Khoon Chala — Rang De Basanti", ytId: "fbbHNMXp5dU", lang: "HINDI", flag: "🇮🇳", energy: "Sacrifice & Unshakable Devotion · Rang De Basanti" },
    { id: 20, title: "Aazaadiyan — Udaan", ytId: "ugm2SOScEqA", lang: "HINDI", flag: "🇮🇳", energy: "Breaking Every Chain & Soaring Free · Udaan" },
    { id: 21, title: "Jeete Hain Chal — Neerja", ytId: "GZIh0bhuFtg", lang: "HINDI", flag: "🇮🇳", energy: "Celebrate Every Breath With Courage · Neerja" },
    { id: 22, title: "Phir Se Ud Chala — Rockstar", ytId: "2mWaqsC3U7k", lang: "HINDI", flag: "🇮🇳", energy: "Transcending Limits & Flying High · Rockstar" },
    { id: 23, title: "Kandhon Se Milte Hain Kandhe — Lakshya", ytId: "s_-tthrE0Hg", lang: "HINDI", flag: "🇮🇳", energy: "Brotherhood, Unity & War March · Lakshya" },
    { id: 24, title: "Roobaroo — Rang De Basanti", ytId: "8kMv5ssr6Dw", lang: "HINDI", flag: "🇮🇳", energy: "Rays of Dawn & Triumphant Glory · Rang De Basanti" },
    { id: 25, title: "Zindagi Aa Raha Hoon Main — Atif Aslam", ytId: "82eM7QRtoRo", lang: "HINDI", flag: "🇮🇳", energy: "Full Throttle Passion & Embracing Life" },
    { id: 26, title: "Soorma Anthem — Soorma", ytId: "cF2yqyiJACk", lang: "HINDI", flag: "🇮🇳", energy: "Unbreakable Comeback From The Ashes · Soorma" },
    { id: 27, title: "Mitwa — Lagaan", ytId: "uC3DmRfEigg", lang: "HINDI", flag: "🇮🇳", energy: "The Unconquered Spirit of Belief · Lagaan" },
    { id: 28, title: "Yahan Ke Hum Sikandar — JJWS", ytId: "YFKv-cpqMHw", lang: "HINDI", flag: "🇮🇳", energy: "The Swagger of Kings & Champions · Jo Jeeta Wohi Sikandar" },
    { id: 29, title: "Badal Pe Paon Hai — Chak De! India", ytId: "DmsOinqrPvQ", lang: "HINDI", flag: "🇮🇳", energy: "Walking on Clouds, Crowned Champions · Chak De! India" },
    { id: 30, title: "Naav — Udaan", ytId: "6RLRUNoTHRY", lang: "HINDI", flag: "🇮🇳", energy: "Navigating Wild Rapids & Overcoming Storms · Udaan" },

    // 11 ENGLISH SONGS
    { id: 31, title: "Golden Hour — JVKE", ytId: "PEM0Vs8jf1w", lang: "ENGLISH", flag: "🌍", energy: "Luminous Euphoria & Golden Triumphs" },
    { id: 32, title: "Die With A Smile — Lady Gaga & Bruno Mars", ytId: "kPa7bsKwL-c", lang: "ENGLISH", flag: "🌍", energy: "Timeless Emotion & Legendary Vocals" },
    { id: 33, title: "Birds of a Feather — Billie Eilish", ytId: "V9PVRfjEBTI", lang: "ENGLISH", flag: "🌍", energy: "Mesmerizing Harmony & Soul Resonance" },
    { id: 34, title: "Alone, Pt. II — Alan Walker & Ava Max", ytId: "HhjHYkPQ8F0", lang: "ENGLISH", flag: "🌍", energy: "Never Alone in The Grind · Anthemic Electronic" },
    { id: 35, title: "Let Me Love You — DJ Snake ft. Justin Bieber", ytId: "euCqAq6BRa4", lang: "ENGLISH", flag: "🌍", energy: "Don't You Give Up, Nah Nah Nah · Global Hit" },
    { id: 36, title: "Sugar & Brownies — DHARIA", ytId: "X-cQSTPie14", lang: "ENGLISH", flag: "🌍", energy: "Irresistible Groove & High Vibe Spark" },
    { id: 37, title: "Faded — Alan Walker", ytId: "60ItHLz5WEA", lang: "ENGLISH", flag: "🌍", energy: "Atmospheric Masterpiece & Legend Status" },
    { id: 38, title: "Cheap Thrills — Sia", ytId: "nYh-n7EOtMA", lang: "ENGLISH", flag: "🌍", energy: "Unstoppable Dance Groove & Pure Celebration" },
    { id: 39, title: "Starboy — The Weeknd", ytId: "34Na4j8AVgA", lang: "ENGLISH", flag: "🌍", energy: "Top of The World Swagger & Electric Nights" },
    { id: 40, title: "Love Me Like You Do — Ellie Goulding", ytId: "AJtDXIazrMo", lang: "ENGLISH", flag: "🌍", energy: "Soaring Cinematic Passion & Grace" },
    { id: 41, title: "The Spectre — Alan Walker", ytId: "wJnBTPUQS5A", lang: "ENGLISH", flag: "🌍", energy: "Hello World, Are You With Me · Stadium Energy" },

    // 10 BHOJPURI SONGS
    { id: 42, title: "Lollipop Lagelu — Pawan Singh", ytId: "Gr8G_ldltDE", lang: "BHOJPURI", flag: "🔥", energy: "All-Time Historic Desi Anthem · Wave Music" },
    { id: 43, title: "Raja Raja Kareja Mein Samaja — Pawan Singh", ytId: "1y57siuuoX8", lang: "BHOJPURI", flag: "🔥", energy: "Desi High-Adrenaline Folk Party · Classic Vibe" },
    { id: 44, title: "Raate Diya Butake — Pawan Singh & Aamrapali", ytId: "Q3sS5v2kQQU", lang: "BHOJPURI", flag: "🔥", energy: "Record-Breaking Mega Blockbuster · Wave Music" },
    { id: 45, title: "Kamariya Hila Rahi Hai — Pawan Singh & Payal Dev", ytId: "kayOHvB-vX8", lang: "BHOJPURI", flag: "🔥", energy: "High-Energy Holi Anthem · Jjust Music" },
    { id: 46, title: "Chhalakata Hamro Jawaniya — Pawan Singh", ytId: "c4JD7rEtIj8", lang: "BHOJPURI", flag: "🔥", energy: "Unstoppable Groove & Maximum Masti · Worldwide Records" },
    { id: 47, title: "Hello Koun — Ritesh Pandey & Sneh Upadhyay", ytId: "0hGGaVCCqPk", lang: "BHOJPURI", flag: "🔥", energy: "Viral Desi Rap Sensation · Riddhi Music" },
    { id: 48, title: "Lehenga Lucknowa — Khesari Lal Yadav", ytId: "VtoeHGD2fnw", lang: "BHOJPURI", flag: "🔥", energy: "Massive Dance Floor Power · Aadishakti Films" },
    { id: 49, title: "Pudina Ae Haseena — Pawan Singh", ytId: "WHU4Z3CZCK8", lang: "BHOJPURI", flag: "🔥", energy: "Chartbuster Summer Groove · Wave Music" },
    { id: 50, title: "Bani Laika — Pawan Singh & Shilpi Raj", ytId: "xE3BGWksJas", lang: "BHOJPURI", flag: "🔥", energy: "Fresh High-Speed Energy · Pammy Records" },
    { id: 51, title: "Kamar Me Dagi — Khesari Lal Yadav & Shilpi Raj", ytId: "EtynM6-FoNw", lang: "BHOJPURI", flag: "🔥", energy: "Electrifying Beat & Desi Swing · Aaradhya Films" }
  ];

  let activeCelebrationTrack = null;

  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  function getCelebrationTrack(dayNum, currentUser, dateStr) {
    if (typeof trackerState === "undefined" || !trackerState) {
      trackerState = {};
    }
    if (trackerState.songBaseOffset == null || isNaN(trackerState.songBaseOffset)) {
      const calendarDay = Math.floor(new Date(dateStr || localDateKey()).getTime() / (1000 * 60 * 60 * 24));
      const userIdent = (currentUser && (currentUser.email || currentUser.name)) || (typeof user === "function" ? (user().email || user().name) : "guest");
      const uHash = hashString(userIdent);
      trackerState.songBaseOffset = Math.abs(calendarDay + uHash) % CELEBRATION_TRACKS.length;
      if (typeof saveTrackerState === "function") saveTrackerState();
    }
    const offset = Number(trackerState.songBaseOffset) || 0;
    const trackIndex = (offset + (Number(dayNum || 1) - 1)) % CELEBRATION_TRACKS.length;
    return CELEBRATION_TRACKS[trackIndex];
  }

  function playMotivationalCelebration(dayNum, currentUser, dateStr) {
    stopMotivationalCelebration();

    const track = getCelebrationTrack(dayNum, currentUser, dateStr);
    activeCelebrationTrack = track;

    // Update UI Elements in #rewardSongCard
    const badge = $("#rewardSongLangBadge");
    const title = $("#rewardSongTitle");
    const desc = $("#rewardSongDesc");
    const ytLink = $("#rewardSongYtLink");
    const iframe = $("#rewardSongIframe");

    if (badge) badge.innerHTML = `${track.flag} ${track.lang} MOTIVATIONAL ANTHEM`;
    if (title) title.textContent = track.title;
    if (desc) desc.textContent = `${track.energy} · Day ${dayNum} Conquered`;
    if (ytLink) {
      ytLink.href = `https://www.youtube.com/watch?v=${track.ytId}`;
      ytLink.title = `Listen to ${track.title} on YouTube`;
    }

    if (iframe) {
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      const origin = window.location.origin ? encodeURIComponent(window.location.origin) : "";
      const originParam = origin ? `&origin=${origin}` : "";
      iframe.src = `https://www.youtube.com/embed/${track.ytId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1${originParam}`;
    }
  }

  function stopMotivationalCelebration() {
    const iframe = $("#rewardSongIframe");
    if (iframe && iframe.src) {
      iframe.src = "";
    }
  }

  function triggerDailyReward(date) {
    trackerState.rewards = trackerState.rewards || {};
    const metrics = trackerMetrics();
    const dayNum = metrics.day || 1;
    const quote = getDailyQuote(dayNum, date);

    // Daily consistency check:
    // User is daily consistent if yesterday had completed tasks/rewards, or active streak >= 2
    const prevDateKey = getPreviousDateKey(date);
    const yesterdayDone = hasCompletedTasks(prevDateKey) || !!(trackerState.rewards && trackerState.rewards[prevDateKey]);
    const streak = calculateStreak();
    const isDailyConsistent = yesterdayDone || streak >= 2;

    let earnedTrophies;
    if (isDailyConsistent) {
      earnedTrophies = 5; // Maximum 5 trophies for daily consistency
    } else {
      // Random between 2 and 4 trophies (2, 3, or 4)
      earnedTrophies = Math.floor(Math.random() * 3) + 2;
    }

    const alreadyRewarded = !!trackerState.rewards[date];
    if (!alreadyRewarded) {
      trackerState.trophies = (Number(trackerState.trophies) || calculateTotalTrophies()) + earnedTrophies;
    } else if (trackerState.rewards[date].trophiesEarned) {
      earnedTrophies = Number(trackerState.rewards[date].trophiesEarned);
    }

    trackerState.rewards[date] = {
      day: dayNum,
      quote: quote.text,
      author: quote.author,
      trophiesEarned: earnedTrophies,
      isConsistent: isDailyConsistent,
      completedAt: new Date().toISOString()
    };
    saveTrackerState();
    updateTrophyDisplay();

    const totalTrophies = calculateTotalTrophies();
    const modal = $("#rewardModal");
    if (!modal) return;
    const currentUser = user();
    if ($("#rewardHeading")) $("#rewardHeading").innerHTML = `Outstanding, <em>${escapeHtml(currentUser.name)}</em>!`;
    $("#rewardQuoteText").textContent = quote.text;
    $("#rewardQuoteAuthor").textContent = `— ${quote.author}`;
    $("#rewardStreakVal").textContent = metrics.streak;
    $("#rewardDayVal").textContent = `Day ${dayNum}`;
    $("#rewardTasksVal").textContent = `${tasks.length} / ${tasks.length}`;
    if ($("#rewardEyebrow")) $("#rewardEyebrow").textContent = `QUEST DAY ${dayNum} CONQUERED · 100% COMPLETE`;
    if ($("#rewardTrophiesEarned")) {
      if (isDailyConsistent) {
        $("#rewardTrophiesEarned").innerHTML = `+5 Trophies Added to Inventory!<br /><span class="reward-consistency-tag">⚡ DAILY CONSISTENCY MASTER REWARD (MAX 5 🏆)</span>`;
      } else {
        $("#rewardTrophiesEarned").innerHTML = `+${earnedTrophies} Trophies Added to Inventory!<br /><span class="reward-random-tag">🎲 DAILY REWARD (+${earnedTrophies} 🏆) · STAY CONSISTENT TOMORROW FOR 5 🏆</span>`;
      }
    }
    if ($("#rewardTotalTrophies")) {
      $("#rewardTotalTrophies").textContent = isDailyConsistent
        ? `Streak honored! You now have ${totalTrophies} Trophies in your inventory.`
        : `Stay consistent tomorrow to earn the maximum 5 trophies! Inventory balance: ${totalTrophies} 🏆`;
    }

    modal.showModal();
    startConfetti();
    playMotivationalCelebration(dayNum, currentUser, date);
  }

  /* -------------------------------------------------------------
     NEW USER GRAND WELCOME INITIATION CELEBRATION (10 SECONDS)
     Orchestral Synth Fanfare via Web Audio API + Particle Eruptions
  ------------------------------------------------------------- */
  let welcomeAudioCtx = null;
  let welcomeTimerInterval = null;
  let welcomeSparklesAnimId = null;

  function playGrandWelcomeMusic() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (welcomeAudioCtx) {
        try { welcomeAudioCtx.close(); } catch {}
      }
      const ctx = new AudioCtx();
      welcomeAudioCtx = ctx;

      const now = ctx.currentTime;

      // Dynamics Compressor to prevent clipping and give orchestral fullness
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-12, now);
      comp.knee.setValueAtTime(30, now);
      comp.ratio.setValueAtTime(10, now);
      comp.attack.setValueAtTime(0.003, now);
      comp.release.setValueAtTime(0.25, now);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.22, now);
      masterGain.connect(comp);
      comp.connect(ctx.destination);

      function playTone(freq, start, duration, type = "sawtooth", gainVal = 0.18) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1200, start);
        filter.frequency.exponentialRampToValueAtTime(3600, start + duration * 0.35);

        g.gain.setValueAtTime(0.001, start);
        g.gain.linearRampToValueAtTime(gainVal, start + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);

        osc.start(start);
        osc.stop(start + duration);
      }

      // 10-Second Heroic Epic Fanfare:
      // Section 1: Grand Initiation Call (0.0s - 2.5s)
      playTone(130.81, now + 0.0, 2.2, "triangle", 0.28); // C3 deep bass
      playTone(261.63, now + 0.0, 2.0, "sawtooth", 0.15); // C4
      playTone(329.63, now + 0.0, 2.0, "triangle", 0.14); // E4
      playTone(392.00, now + 0.0, 2.0, "sawtooth", 0.16); // G4

      playTone(392.00, now + 0.45, 0.45, "sawtooth", 0.20); // G4
      playTone(523.25, now + 0.95, 0.60, "sawtooth", 0.22); // C5
      playTone(659.25, now + 1.55, 1.10, "sawtooth", 0.26); // E5

      // Section 2: Warrior Ascent (2.6s - 5.5s)
      playTone(174.61, now + 2.6, 2.0, "triangle", 0.25); // F3 bass
      playTone(440.00, now + 2.6, 0.45, "sawtooth", 0.20); // A4
      playTone(493.88, now + 3.05, 0.45, "sawtooth", 0.20); // B4
      playTone(523.25, now + 3.50, 0.65, "sawtooth", 0.25); // C5
      playTone(587.33, now + 4.15, 0.60, "sawtooth", 0.25); // D5
      playTone(659.25, now + 4.75, 1.30, "sawtooth", 0.28); // E5

      // Section 3: Triumphant Grand Finale Chords (6.0s - 10.0s)
      playTone(130.81, now + 6.0, 3.9, "triangle", 0.32); // C3 bass
      playTone(196.00, now + 6.0, 3.9, "triangle", 0.25); // G3
      playTone(261.63, now + 6.0, 3.9, "sawtooth", 0.22); // C4
      playTone(392.00, now + 6.0, 3.9, "sawtooth", 0.25); // G4
      playTone(523.25, now + 6.0, 3.9, "sawtooth", 0.28); // C5
      playTone(659.25, now + 6.0, 3.9, "triangle", 0.24); // E5
      playTone(783.99, now + 6.0, 3.9, "sawtooth", 0.26); // G5
      playTone(1046.50, now + 6.2, 3.7, "sawtooth", 0.20); // High C6 crown
    } catch {}
  }

  function stopGrandWelcomeMusic() {
    if (welcomeAudioCtx) {
      try { welcomeAudioCtx.close(); } catch {}
      welcomeAudioCtx = null;
    }
  }

  function startWelcomeSparkles() {
    const canvas = document.getElementById("welcomeCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width || 560;
    canvas.height = rect.height || 540;

    const colors = ["#ffca42", "#ff405d", "#00f0ff", "#ffffff", "#ffd700", "#a855f7"];
    const sparkles = Array.from({ length: 70 }, () => ({
      x: canvas.width * 0.5 + (Math.random() - 0.5) * 80,
      y: canvas.height * 0.45 + (Math.random() - 0.5) * 60,
      vx: (Math.random() - 0.5) * 11,
      vy: (Math.random() - 0.8) * 12,
      size: Math.random() * 5 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: Math.random() * 0.007 + 0.005,
      rotation: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 10
    }));

    if (welcomeSparklesAnimId) cancelAnimationFrame(welcomeSparklesAnimId);

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      sparkles.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.2;
        s.vx *= 0.985;
        s.alpha -= s.decay;
        s.rotation += s.vrot;
        if (s.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate((s.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, s.alpha);
          ctx.fillStyle = s.color;
          ctx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size);
          ctx.restore();
        }
      });
      if (alive) welcomeSparklesAnimId = requestAnimationFrame(frame);
    }
    frame();
  }

  function closeGrandWelcome() {
    stopGrandWelcomeMusic();
    if (welcomeTimerInterval) {
      clearInterval(welcomeTimerInterval);
      welcomeTimerInterval = null;
    }
    if (welcomeSparklesAnimId) {
      cancelAnimationFrame(welcomeSparklesAnimId);
      welcomeSparklesAnimId = null;
    }
    const modal = document.getElementById("grandWelcomeModal");
    if (modal && modal.open) {
      modal.close();
      showToast("⚔️ Day 0 Commenced: 2 Trophies/Day bounty active in your daily task grind!");
    }
  }

  function showGrandWelcome(userName) {
    const modal = document.getElementById("grandWelcomeModal");
    if (!modal) return;

    const nameEl = document.getElementById("welcomeUserName");
    if (nameEl) nameEl.textContent = userName || "Warrior";

    modal.showModal();
    startWelcomeSparkles();
    playGrandWelcomeMusic();

    let remainingSeconds = 10;
    const timerFill = document.getElementById("welcomeTimerFill");
    const timerText = document.getElementById("welcomeTimerText");

    if (timerFill) timerFill.style.width = "100%";
    if (timerText) timerText.textContent = `Auto-starting quest in ${remainingSeconds}s...`;

    if (welcomeTimerInterval) clearInterval(welcomeTimerInterval);
    const startTime = Date.now();
    const durationMs = 10000;

    welcomeTimerInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.max(0, 1 - (elapsed / durationMs));
      const secsLeft = Math.max(0, Math.ceil((durationMs - elapsed) / 1000));

      if (timerFill) timerFill.style.width = `${progress * 100}%`;
      if (timerText) timerText.textContent = `Auto-starting quest in ${secsLeft}s...`;

      if (elapsed >= durationMs) {
        clearInterval(welcomeTimerInterval);
        welcomeTimerInterval = null;
        closeGrandWelcome();
      }
    }, 100);
  }

  function checkFirstTimeWelcome() {
    const p = user();
    if (!p) return;
    const email = (p.email || "").toLowerCase();
    if (!email) return;

    const welcomeKey = `welcome_celebrated_${email}`;
    const justRegistered = sessionStorage.getItem("just_registered") === "true";

    if (justRegistered || !localStorage.getItem(welcomeKey)) {
      localStorage.setItem(welcomeKey, "true");
      sessionStorage.removeItem("just_registered");
      setTimeout(() => {
        showGrandWelcome(p.name);
      }, 500);
    }
  }

  function toggleTask(id) {
    const wasAllDone = tasks.length > 0 && tasks.every((task) => task.done);
    tasks = tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task);
    trackerState.dailyTasks[activeDate] = tasks;
    saveTrackerState(); renderTasks(); renderChart();
    const isNowAllDone = tasks.length > 0 && tasks.every((task) => task.done);

    if (!wasAllDone && isNowAllDone) {
      triggerDailyReward(activeDate);
    } else {
      const task = tasks.find((t) => t.id === id);
      showToast(task.done ? "Task complete. Keep the streak alive." : "Task reopened. You’ve got this.");
    }
  }

  function removeTask(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task || !window.confirm(`Remove “${task.label}” from today?`)) return;
    tasks = tasks.filter((item) => item.id !== id); trackerState.dailyTasks[activeDate] = tasks; saveTrackerState(); renderTasks(); renderChart(); showToast("Task removed from today.");
  }

  function taskCompletion(taskList) { return taskList.length ? Math.round((taskList.filter((task) => task.done).length / taskList.length) * 100) : 0; }
  function hasCompletedTasks(date) {
    return (trackerState.dailyTasks[date] || []).some((task) => task.done) || !!(trackerState.rewards && trackerState.rewards[date]);
  }
  function getWeekProgress() {
    const today = new Date();
    const mondayOffset = (today.getDay() + 6) % 7;
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today); date.setDate(today.getDate() - mondayOffset + index);
      return taskCompletion(trackerState.dailyTasks[localDateKey(date)] || []);
    });
  }
  function calculateStreak() {
    let offset = 0;
    if (!hasCompletedTasks(dateKeyAtOffset(0))) {
      if (!hasCompletedTasks(dateKeyAtOffset(-1))) return 0;
      offset = -1;
    }
    let streak = 0;
    while (hasCompletedTasks(dateKeyAtOffset(offset))) { streak += 1; offset -= 1; }
    return streak;
  }
  function trackerMetrics() {
    const complete = tasks.filter((task) => task.done).length;
    const activeDates = new Set([
      ...Object.keys(trackerState.dailyTasks || {}).filter((date) => hasCompletedTasks(date)),
      ...Object.keys(trackerState.rewards || {})
    ]);
    const totalDone = Object.values(trackerState.dailyTasks || {}).flat().filter((task) => task.done).length;
    const weeklyValues = getWeekProgress().filter((value) => value > 0);
    const questDays = activeDates.size;
    const questPercent = Math.min(100, Math.round((questDays / 751) * 1000) / 10);
    return {
      complete,
      progress: taskCompletion(tasks),
      weekly: weeklyValues.length ? Math.round(weeklyValues.reduce((sum, value) => sum + value, 0) / weeklyValues.length) : 0,
      total: totalDone,
      streak: calculateStreak(),
      day: questDays,
      questDays,
      questPercent,
      goals: trackerState.goals.length
    };
  }

  function generateShareJourneyMessage() {
    const profile = user();
    const pName = (profile && profile.name) ? profile.name : "A fellow Grinder";
    const m = trackerMetrics();
    const currentDay = Math.max(1, m.questDays || 1);
    const streak = m.streak || 0;
    const trophies = calculateTotalTrophies();
    const origin = window.location.origin || "";
    const pathname = (window.location.pathname || "").replace(/index\.html$/, "").replace(/\/$/, "");
    const joinUrl = `${origin}${pathname}/register.html`;

    return `🔥 *Level Up With Me On Daily Grind Tracker!* 🚀\n\n` +
      `Hey! I'm building unshakeable daily discipline and mastering tech skills on *Daily Grind Tracker*:\n` +
      `👤 *Grinder:* ${pName}\n` +
      `📅 *Quest Progress:* Day ${currentDay} of the 751-Day Hard Grind Challenge\n` +
      `🏆 *Vault Trophies:* ${trophies} 🏆 earned in the Skill Quiz Arena\n` +
      `⚡ *Daily Streak:* ${streak} Days Unbroken\n\n` +
      `Stop waiting for motivation. Step up, conquer procrastination, and level up with me!\n` +
      `👉 *Join me now and start your Day 0:* ${joinUrl}\n\n` +
      `#DailyGrind #Discipline #LevelUp #Consistency`;
  }

  function refreshMetrics() {
    const metrics = trackerMetrics();
    if ($("#completeCount")) $("#completeCount").textContent = metrics.complete;
    if ($("#taskCount")) $("#taskCount").textContent = tasks.length;
    if ($("#progressValue")) $("#progressValue").textContent = `${metrics.weekly}%`;
    if ($("#totalValue")) $("#totalValue").textContent = metrics.total;
    if ($("#streakValue")) $("#streakValue").textContent = metrics.streak;
    if ($("#goalValue")) $("#goalValue").textContent = metrics.goals;
    if ($("#heroDay")) $("#heroDay").textContent = String(metrics.day).padStart(2, "0");
    if ($("#heroDayPlain")) $("#heroDayPlain").textContent = metrics.day;
    if ($("#momentumCurrent")) $("#momentumCurrent").textContent = metrics.complete;
    if ($("#momentumTotal")) $("#momentumTotal").textContent = tasks.length;
    if ($("#momentumPercent")) $("#momentumPercent").textContent = `${metrics.progress}%`;
    if ($("#momentumBar")) $("#momentumBar").style.width = `${metrics.progress}%`;
    const track = $(".progress-track");
    if (track) track.setAttribute("aria-valuenow", String(metrics.progress));

    if ($("#questCompletedDays")) $("#questCompletedDays").textContent = metrics.questDays;
    if ($("#questPercent")) $("#questPercent").textContent = `${metrics.questPercent.toFixed(1)}%`;
    if ($("#questBar")) $("#questBar").style.width = `${Math.max(metrics.questPercent, metrics.questDays > 0 ? 1.5 : 0)}%`;
    if ($("#questSubtext")) $("#questSubtext").textContent = `Day ${metrics.questDays} of 751 Days completed (${metrics.questPercent.toFixed(1)}%)`;

    const milestoneText = metrics.questDays >= 751 ? "Quest Complete! 🏆" : metrics.questDays >= 600 ? "Grandmaster Phase ⚡" : metrics.questDays >= 400 ? "Iron Will Phase 🔥" : metrics.questDays >= 200 ? "Mastery Phase ⚔️" : metrics.questDays >= 100 ? "Centurion Milestone 🛡️" : metrics.questDays > 0 ? "Momentum Building ✦" : "Day 0 · Starting Out";
    if ($("#questMilestoneBadge")) $("#questMilestoneBadge").textContent = `Day ${metrics.questDays} · ${milestoneText}`;

    ["0", "100", "200", "400", "600", "751"].forEach((num) => {
      const dot = $(`#ms${num}`);
      if (dot) dot.classList.toggle("is-reached", metrics.questDays >= Number(num));
    });
    updateTrophyDisplay();
  }

  function renderChart() {
    const chart = $("#barChart");
    if (!chart) return;
    const values = getWeekProgress();
    const todayIndex = (new Date().getDay() + 6) % 7;
    chart.innerHTML = values.map((value, index) => `<div class="bar-slot ${index === todayIndex ? "today" : ""}"><div class="bar" style="height:${Math.max(value, 2)}%"></div><span>${weekLabels[index]}</span></div>`).join("");
  }

  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message; toast.classList.add("is-visible");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function formatDate(value) {
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat("en-US", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(date);
  }

  function setDate(value, silent = false) {
    activeDate = value;
    tasks = tasksForDate(activeDate);
    const formatted = formatDate(value);
    $("#dateLabel").textContent = formatted;
    $("#taskDateLabel").textContent = formatted;
    $("#datePicker").value = value;
    renderTasks(); renderChart();
    if (!silent) showToast(`Showing your plan for ${formatted}.`);
  }

  function configureCapture(kind) {
    const settings = {
      note: ["QUICK CAPTURE", "Add a note", "What’s on your mind?", "Write it down before it disappears..."],
      journal: ["DAILY REFLECTION", "Journal your win", "What moved you forward today?", "A small reflection can sharpen tomorrow..."],
      goal: ["NEXT MILESTONE", "Set a goal", "What are you committing to?", "e.g. Finish two coding problems every day"],
    };
    const [kicker, title, label, placeholder] = settings[kind];
    $("#captureKicker").textContent = kicker; $("#captureTitle").textContent = title;
    $("#captureLabel").firstChild.textContent = label; $("#captureInput").placeholder = placeholder;
    $("#captureModal").dataset.kind = kind; $("#captureModal").showModal(); $("#captureInput").focus();
  }

  function goalCard(icon, title, detail, progress, tone) {
    return `<article class="goal-overview ${tone}"><span class="overview-icon">${icon}</span><div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(detail)}</p><div class="mini-progress"><span style="width:${progress}%"></span></div><strong>${progress}% complete</strong></div></article>`;
  }

  /* -------------------------------------------------------------
     REAL-TIME LIVE LEADERBOARD (SSE + TOP 10 + USER RANK + ALL RANKS)
     ------------------------------------------------------------- */
  let liveLeaderboardData = { top10: [], allRanks: [], userRank: null, totalUsers: 0, sseConnected: false };
  let leaderboardEventSource = null;
  let leaderboardActiveTab = "top10"; // "top10" | "all"
  let leaderboardSearchQuery = "";

  /* -------------------------------------------------------------
     OWNER ADMIN COMMAND CENTER STATE & HELPERS
     ------------------------------------------------------------- */
  let adminState = { unlocked: false, users: [], messages: [], totalUsers: 0, activeToday: 0, bannedCount: 0, searchQuery: "", activeTab: "users" };

  async function fetchAdminUsers() {
    try {
      const token = auth.getToken();
      const pin = localStorage.getItem("dgt_admin_pin") || "";
      const headers = {
        "x-admin-key": pin
      };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch("/api/admin/users", { headers });
      if (res.ok) {
        const data = await res.json();
        adminState.unlocked = true;
        adminState.users = data.users || [];
        adminState.messages = data.messages || [];
        adminState.totalUsers = data.totalUsers || 0;
        adminState.activeToday = data.activeToday || 0;
        adminState.bannedCount = data.bannedCount || 0;
        if (currentView === "admin") {
          renderSecondaryView("admin");
        }
      } else if (res.status === 403) {
        adminState.unlocked = false;
        if (currentView === "admin") {
          renderSecondaryView("admin");
        }
      }
    } catch (err) {
      console.warn("Admin fetch error:", err);
    }
  }

  async function handleBanUser(email, ban = true) {
    if (!email || !email.trim()) return;
    const cleanEmail = email.trim().toLowerCase();
    const token = auth.getToken();
    const pin = localStorage.getItem("dgt_admin_pin") || "grind751";
    const headers = {
      "Content-Type": "application/json",
      "x-admin-key": pin
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const endpoint = ban ? "/api/admin/ban" : "/api/admin/unban";
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({ email: cleanEmail, ban, reason: ban ? "Permanent ban by Owner Admin" : "" })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(ban ? `🚫 Permanently banned ${cleanEmail}` : `✅ Successfully unbanned ${cleanEmail}`);
        await fetchAdminUsers();
        await fetchLeaderboardData();
      } else {
        showToast(data.error || "Failed to update ban status.");
      }
    } catch (err) {
      showToast("Network error executing ban/unban action.");
    }
  }

  async function handleResetUserData(email) {
    const token = auth.getToken();
    const pin = localStorage.getItem("dgt_admin_pin") || "grind751";
    const headers = {
      "Content-Type": "application/json",
      "x-admin-key": pin
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const res = await fetch("/api/admin/reset-data", {
        method: "POST",
        headers,
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(`🗑️ Reset all data & trophies to 0 for ${email}`);
        if (user() && user().email && user().email.toLowerCase() === email.toLowerCase()) {
          trackerState = freshTrackerState();
          saveTrackerState(false);
          tasks = tasksForDate(activeDate);
          renderTasks();
          renderChart();
          refreshMetrics();
          updateTrophyDisplay();
        }
        await fetchAdminUsers();
        await fetchLeaderboardData();
      } else {
        showToast(data.error || "Failed to reset user data.");
      }
    } catch (err) {
      showToast("Network error executing data reset.");
    }
  }

  async function fetchLeaderboardData() {
    try {
      const token = auth.getToken();
      const headers = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch("/api/leaderboard", { headers });
      if (res.ok) {
        const data = await res.json();
        liveLeaderboardData.top10 = data.top10 || [];
        liveLeaderboardData.allRanks = data.allRanks || [];
        liveLeaderboardData.userRank = data.userRank || null;
        liveLeaderboardData.totalUsers = data.totalUsers || (data.allRanks && data.allRanks.length) || (data.top10 ? data.top10.length : 0);
        renderDashboardLeaderboardWidget();
        if (currentView === "leaderboard") {
          renderSecondaryView("leaderboard");
        }
      }
    } catch (e) {
      console.warn("Leaderboard fetch error:", e);
    }
  }

  function initLeaderboardSSE() {
    if (typeof EventSource === "undefined") return;
    if (leaderboardEventSource) {
      try { leaderboardEventSource.close(); } catch (e) {}
    }

    try {
      leaderboardEventSource = new EventSource("/api/leaderboard/stream");

      leaderboardEventSource.onopen = () => {
        liveLeaderboardData.sseConnected = true;
        updateLeaderboardLiveStatus();
      };

      leaderboardEventSource.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "connected") {
            liveLeaderboardData.sseConnected = true;
            updateLeaderboardLiveStatus();
            fetchLeaderboardData();
          } else if (payload.type === "leaderboard_update") {
            liveLeaderboardData.top10 = payload.top10 || [];
            liveLeaderboardData.allRanks = payload.allRanks || [];
            liveLeaderboardData.totalUsers = payload.totalUsers || (liveLeaderboardData.allRanks.length || liveLeaderboardData.top10.length);

            // Trigger real-time alert ticker / toast if someone gained trophies
            if (payload.eventNotice && payload.eventNotice.name) {
              showLeaderboardLiveAlert(payload.eventNotice);
            }

            // Sync user rank with latest data
            const currentUser = auth.current();
            const currentEmail = currentUser ? currentUser.email.toLowerCase() : "";
            if (currentEmail) {
              const matchedInTop10 = (payload.top10 || []).find(u => u.isCurrentUser || (u.email && u.email.toLowerCase() === currentEmail));
              if (matchedInTop10) {
                liveLeaderboardData.userRank = matchedInTop10;
              } else {
                fetchLeaderboardData();
              }
            }

            renderDashboardLeaderboardWidget();
            if (currentView === "leaderboard") {
              renderSecondaryView("leaderboard");
              flashLeaderboardRow(payload.eventNotice);
            }
          }
        } catch (err) {
          console.error("SSE parse error:", err);
        }
      };

      leaderboardEventSource.onerror = () => {
        liveLeaderboardData.sseConnected = false;
        updateLeaderboardLiveStatus();
      };
    } catch (e) {
      console.warn("SSE init error:", e);
    }
  }

  function showLeaderboardLiveAlert(notice) {
    const ticker = $("#leaderboardLiveTicker");
    const safeName = escapeHtml(notice.name || "A grinder");
    const text = `⚡ Real-Time Trophy Update: <strong>${safeName}</strong> updated trophies! Balance: <strong>${notice.trophies} 🏆</strong>`;
    if (ticker) {
      ticker.innerHTML = text;
      ticker.hidden = false;
      ticker.classList.remove("ticker-flash");
      void ticker.offsetWidth;
      ticker.classList.add("ticker-flash");
      clearTimeout(ticker._hideTimeout);
      ticker._hideTimeout = setTimeout(() => { ticker.hidden = true; }, 6000);
    }
    if (currentView !== "leaderboard") {
      showToast(`🏆 Live Leaderboard: ${notice.name} just earned trophies (${notice.trophies} 🏆 total)!`);
    }
  }

  function updateLeaderboardLiveStatus() {
    const dot = $("#leaderboardLiveDot");
    const text = $("#leaderboardLiveStatusText");
    if (dot) dot.className = liveLeaderboardData.sseConnected ? "live-dot is-connected" : "live-dot is-reconnecting";
    if (text) text.textContent = liveLeaderboardData.sseConnected ? "LIVE SYNC ACTIVE" : "RECONNECTING...";
  }

  function flashLeaderboardRow(notice) {
    if (!notice || !notice.name) return;
    const rows = document.querySelectorAll(".leaderboard-row, .podium-card");
    rows.forEach(r => {
      if (r.textContent.includes(notice.name)) {
        r.classList.add("rank-row-flash");
        setTimeout(() => r.classList.remove("rank-row-flash"), 2000);
      }
    });
  }

  function renderDashboardLeaderboardWidget() {
    const container = $("#dashboardLeaderboardWidget");
    if (!container) return;
    const top10 = liveLeaderboardData.top10 || [];
    const top3 = top10.slice(0, 3);
    const userRank = liveLeaderboardData.userRank;

    if (top3.length === 0) {
      container.innerHTML = `<div class="lb-widget-empty">No contenders yet. Earn trophies to take #1!</div>`;
      return;
    }

    const rowsHtml = top3.map((u, i) => {
      const medal = i === 0 ? '🥇' : (i === 1 ? '🥈' : '🥉');
      const rankNum = i + 1;
      return `
        <div class="lb-widget-row ${u.isCurrentUser ? 'is-self' : ''}">
          <span class="lb-widget-medal">${medal}</span>
          <span class="lb-widget-name top3-shine-name rank-${rankNum}-shine">
            <span class="shine-text">${escapeHtml(u.name)}</span>
            <span class="shine-sparkle">✨</span>
          </span>
          <strong class="lb-widget-trophies">${u.trophies} 🏆</strong>
        </div>`;
    }).join("");

    let userSnippet = "";
    if (userRank) {
      userSnippet = `
        <div class="lb-widget-user-pill">
          <span>Your Rank: <b>#${userRank.rank}</b></span>
          <span><b>${userRank.trophies}</b> Trophies</span>
        </div>`;
    }

    container.innerHTML = `
      <div class="lb-widget-list">${rowsHtml}</div>
      ${userSnippet}
      <button class="lb-widget-full-btn" id="widgetViewLeaderboardBtn" type="button">View Full Top 10 Board →</button>
    `;

    const btn = container.querySelector("#widgetViewLeaderboardBtn");
    if (btn) {
      btn.addEventListener("click", () => navigate("leaderboard"));
    }
  }

  function renderSecondaryView(view) {
    const secondary = $("#secondaryView");
    const metrics = trackerMetrics();
    const pageMeta = {
      inventory: ["Inventory & Trophy Loadout", "Your owned anime characters, custom titles, profile auras, mystery box & trophy ledger.", "🎒"],
      shop: ["Trophy Shop", "Spend your hard-earned trophies on Anime Characters, Custom Titles, Animated Auras & Boosters.", "🛍️"],
      mailbox: ["Trophy Mailbox & Transfer Logs", "Real-time records of all trophies you received from friends and gifted to others.", "📬"],
      quiz: ["Skill Quiz Arena", "Test your knowledge in Data Science, Web Dev, and AI/ML with 2-minute timed questions & earn trophies.", "⚡"],
      leaderboard: ["Global Live Leaderboard", "Real-time rankings of disciplined grinders worldwide. Compete, complete daily tasks, earn trophies, and climb to #1.", "🏅"],
      habits: ["Daily habits", "Small actions repeated become your system.", "◌"],
      goals: ["Your goals", "Three focused goals. One stronger version of you.", "⌁"],
      analytics: ["Analytics", "See the proof of your consistency.", "▥"],
      history: ["Activity History", "Every single day, documented. See what you built.", "◷"],
      journal: ["Journal", "Capture the moments that shaped your day.", "▤"],
      notes: ["Notes", "Keep your ideas close and your mind clear.", "▧"],
      settings: ["Settings", "Make Daily Grind Tracker feel like yours.", "⚙"],
      support: ["Support & Help Center", "Have a question, feedback, or need assistance? We're here for you.", "✉"],
      admin: ["Owner Admin Center", "Manage all registered grinders, check live activity, and manage permanent access bans.", "🛡️"]
    }[view];
    if (!pageMeta) return;
    const [title, subtitle, icon] = pageMeta;
    let content = "";

    if (view === "inventory") {
      const totalTrophies = calculateTotalTrophies();
      const progressInfo = getTitleProgress(totalTrophies);
      const ledger = getTrophyLedger();
      const totalEarned = ledger.filter(r => r.type === "reward").reduce((acc, r) => acc + Math.abs(r.trophies), 0);
      const inv = getUserInventory();
      const cos = getEquippedUserCosmetics();
      const catalogList = getShopCatalogList();

      const filteredOwned = invActiveCategory === "all"
        ? inv.items
        : inv.items.filter(i => {
            if (invActiveCategory === "booster_relic") return i.category === "booster" || i.category === "relic";
            return i.category === invActiveCategory;
          });

      const ownedCardsHtml = filteredOwned.length ? filteredOwned.map((item) => {
        const catMeta = catalogList.find(c => c.id === item.itemId) || {};
        const mergedItem = { ...item, ...catMeta, name: item.customText || catMeta.name || item.name };
        const isEquipped =
          (item.category === "character" && inv.equipped.character === item.itemId) ||
          (item.category === "title" && inv.equipped.title === item.uid) ||
          (item.category === "aura" && inv.equipped.aura === item.itemId);
        const rarityClass = `rarity-${(item.rarity || "RARE").toLowerCase()}`;

        let actionHtml = "";
        if (item.category === "character" || item.category === "title" || item.category === "aura") {
          if (isEquipped) {
            actionHtml = `<button type="button" class="inv-action-btn is-equipped" data-inv-unequip="${item.category}">✓ Equipped (Unequip)</button>`;
          } else {
            actionHtml = `<button type="button" class="inv-action-btn" data-inv-equip="${escapeHtml(item.uid || item.itemId)}">⚡ Equip Now</button>`;
          }
        } else if (item.itemId === "boost_luck") {
          if (inv.activeLuckBoost) {
            actionHtml = `<span class="inv-active-status-pill">🍀 ACTIVE FOR NEXT BOX!</span>`;
          } else {
            actionHtml = `<button type="button" class="inv-action-btn is-booster" data-inv-use="${item.itemId}">🍀 Activate Elixir (x${item.qty || 1})</button>`;
          }
        } else if (item.itemId === "boost_shield") {
          actionHtml = `<span class="inv-active-status-pill">🛡️ Guarding Inventory (x${item.qty || 1})</span>`;
        } else {
          actionHtml = `<span class="inv-active-status-pill">🏛️ Vault Display Relic</span>`;
        }

        return `
          <article class="inv-item-card ${rarityClass} ${isEquipped ? 'is-currently-equipped' : ''}">
            <div class="inv-card-top">
              <span class="shop-rarity-badge ${rarityClass}">${escapeHtml(item.rarity || 'RARE')}</span>
              ${item.qty > 1 ? `<span class="inv-qty-pill">x${item.qty}</span>` : ''}
            </div>
            <div class="inv-card-visual">
              ${renderShopItemVisual(mergedItem, 68)}
            </div>
            <div class="inv-card-info">
              <h3>${escapeHtml(mergedItem.name)}</h3>
              <small>${escapeHtml(mergedItem.subtitle || (item.category || '').toUpperCase())}</small>
              <p class="inv-bought-meta">Purchased for ${item.pricePaid || catMeta.price || 0} 🏆</p>
            </div>
            <div class="inv-card-actions">
              ${actionHtml}
            </div>
          </article>
        `;
      }).join("") : `
        <div class="empty-collection inv-empty-box" style="grid-column: 1 / -1;">
          <span>🎒</span>
          <h3>${inv.items.length === 0 ? "Your Inventory is Empty Yet" : "No Items in This Category"}</h3>
          <p>Spend your hard-earned trophies in the <b>Trophy Shop</b> to unlock Anime Characters, Custom Titles, Animated Auras, and Relics!</p>
          <button type="button" class="button button-accent" data-page-action="shop" style="margin-top:10px; padding:10px 20px; font-weight:800; cursor:pointer;">
            🛍️ Explore Trophy Shop →
          </button>
        </div>
      `;

      const unlockedCardsHtml = progressInfo.unlocked.length ? progressInfo.unlocked.map((item) => `
        <article class="title-card title-card-unlocked">
          <div class="title-card-top">
            <span class="title-card-icon">${item.icon}</span>
            <div class="title-card-meta">
              <span class="title-tier-badge">${item.tier} · ${item.trophies} Trophies</span>
              <h3>${escapeHtml(item.title)}</h3>
            </div>
            ${item.id === progressInfo.current.id ? '<span class="title-active-badge">RANK UNLOCKED</span>' : '<span class="title-achieved-badge">UNLOCKED ✓</span>'}
          </div>
          <p class="title-energy">“${escapeHtml(item.energy)}”</p>
          <div class="title-honor-seal">
            <span class="honor-icon">🏅</span>
            <span class="honor-text">You have obtained this title from your hard work and discipline.</span>
          </div>
        </article>
      `).join("") : `
        <article class="empty-collection" style="grid-column: 1 / -1;">
          <span>🌱</span>
          <h3>No Titles Unlocked Yet</h3>
          <p>Complete daily quests to earn trophies. Your first official title <b>🌱 The Starter</b> unlocks at <b>5 Trophies</b>!</p>
        </article>
      `;

      const lockedCardsHtml = TITLES_ROSTER.filter(item => totalTrophies < item.trophies).map((item) => {
        const remaining = item.trophies - totalTrophies;
        return `
          <div class="title-card title-card-locked">
            <div class="locked-icon-wrap">
              <span class="locked-emoji">${item.icon}</span>
              <span class="locked-lock-glyph">🔒</span>
            </div>
            <div class="locked-info">
              <h4>${escapeHtml(item.title)}</h4>
              <small>${item.tier} · Requires ${item.trophies} Trophies</small>
            </div>
            <div class="locked-req-pill">
              <strong>Need ${remaining} more</strong>
            </div>
          </div>
        `;
      }).join("");

      const ledgerRowsHtml = ledger.length ? ledger.map((rec) => {
        const isPenalty = rec.type === "penalty";
        const isTransferSent = rec.type === "transfer_sent";
        const isTransferReceived = rec.type === "transfer_received";
        const isShopPurchase = rec.type === "shop_purchase";
        const formattedDate = formatDate(rec.date);

        let itemClass = "is-reward";
        let tagClass = "tag-reward";
        let tagText = "🏆 QUEST CONQUERED";
        let amountClass = "amount-plus";
        let subtext = "Added to Inventory";

        if (isPenalty) {
          itemClass = "is-penalty";
          tagClass = "tag-penalty";
          tagText = "⚠️ INACTIVITY PENALTY";
          amountClass = "amount-minus";
          subtext = "Deducted";
        } else if (isShopPurchase) {
          itemClass = "is-transfer-sent";
          tagClass = "tag-shop";
          tagText = "🛍️ SHOP PURCHASE";
          amountClass = "amount-minus";
          subtext = "Stored in Inventory";
        } else if (isTransferSent) {
          itemClass = "is-transfer-sent";
          tagClass = "tag-sent";
          tagText = "📤 TROPHY SENT";
          amountClass = "amount-minus";
          subtext = `Sent to ${escapeHtml(rec.counterparty || 'Grinder')}`;
        } else if (isTransferReceived) {
          itemClass = "is-transfer-received";
          tagClass = "tag-received";
          tagText = "🎁 TROPHY RECEIVED";
          amountClass = "amount-plus";
          subtext = `Gift from ${escapeHtml(rec.counterparty || 'Friend')}`;
        }

        return `
          <div class="vault-ledger-item ${itemClass}">
            <div class="ledger-col-date">
              <strong>${escapeHtml(formattedDate)}</strong>
              <small>${rec.day !== "—" ? (rec.day === "Transfer" ? "Peer Gift" : (rec.day === "Shop" ? "Trophy Shop" : `Quest Day ${rec.day}`)) : "Account Audit"}</small>
            </div>
            <div class="ledger-col-source">
              <span class="ledger-source-tag ${tagClass}">
                ${tagText}
              </span>
              <p class="ledger-source-desc">${escapeHtml(rec.source)}</p>
              ${rec.quote ? `<span class="ledger-quote-snippet">“${escapeHtml(rec.quote)}”</span>` : ''}
            </div>
            <div class="ledger-col-amount">
              <strong class="${amountClass}">
                ${rec.trophies > 0 ? `+${rec.trophies}` : `${rec.trophies}`} 🏆
              </strong>
              <small>${subtext}</small>
            </div>
          </div>
        `;
      }).join("") : `
        <div class="empty-collection">
          <span>📜</span>
          <h3>No Trophy Activity Logged Yet</h3>
          <p>Conquer 100% of today's tasks to earn your first day reward and deposit trophies into your inventory.</p>
        </div>
      `;

      // Mystery Box Status & Luck Computation
      const todayDateStr = localDateKey();
      const prevDateObj = new Date(todayDateStr + "T12:00:00Z");
      prevDateObj.setUTCDate(prevDateObj.getUTCDate() - 1);
      const yesterdayDateStr = prevDateObj.toISOString().slice(0, 10);

      const mb = trackerState.mysteryBox || { lastOpenedDate: null, streak: 0, totalOpened: 0, history: [] };
      const canOpenMb = (mb.lastOpenedDate !== todayDateStr);
      let mbStreak = mb.streak || 0;
      if (canOpenMb) {
        mbStreak = (mb.lastOpenedDate === yesterdayDateStr) ? ((mb.streak || 0) + 1) : 1;
      }

      let mbTierName = "STARTER ✦";
      let mbLuckPercent = 25;
      let mbLuckMultiplier = "1.0x (1 — 50 🏆 Chance)";
      if (inv.activeLuckBoost) {
        mbTierName = "🍀 2x LUCK ELIXIR ACTIVE!";
        mbLuckPercent = 100;
        mbLuckMultiplier = "ELIXIR BOOST (Guaranteed Rare / Epic / 50% Jackpot)";
      } else if (mbStreak >= 8) {
        mbTierName = "RELENTLESS MASTER 👑";
        mbLuckPercent = 95;
        mbLuckMultiplier = "3.5x Luck (High Epic & Jackpot Odds)";
      } else if (mbStreak >= 5) {
        mbTierName = "HARDCORE GRINDER 🔥";
        mbLuckPercent = 75;
        mbLuckMultiplier = "2.5x Luck (Boosted Rare & Epic)";
      } else if (mbStreak >= 2) {
        mbTierName = "STEADY DISCIPLINE ⚡";
        mbLuckPercent = 50;
        mbLuckMultiplier = "1.8x Luck (Enhanced Odds)";
      }

      const mbLastReward = (mb.history && mb.history[0] && mb.history[0].date === todayDateStr) ? mb.history[0].trophies : (mb.history && mb.history[0] ? mb.history[0].trophies : null);

      content = `
        <div class="vault-layout">
          <!-- Inventory Hero Banner -->
          <div class="vault-hero ${cos.aura ? `has-aura-${cos.aura}` : ''}">
            <div class="vault-hero-main">
              <div class="vault-emblem-cluster">
                <div class="vault-emblem-glow"></div>
                <div class="vault-trophy-symbol">
                  ${cos.character ? renderAnimeArtworkSvg(cos.character.itemId, 68) : '🎒'}
                </div>
              </div>
              <div class="vault-hero-info">
                <span class="eyebrow">PERSONAL INVENTORY & TROPHY LOADOUT</span>
                <h2>Your Inventory &<br /><em>Equipped Loadout.</em></h2>
                <p>Manage your Trophies, Anime Companions, Custom Titles, Profile Auras & Relics.</p>
                <div class="inv-equipped-pills-row">
                  <div class="vault-rank-pill">
                    <span class="rank-label">TITLE:</span>
                    <strong class="rank-name">${cos.titleText ? `✨ ${escapeHtml(cos.titleText)}` : `${progressInfo.current.icon} ${escapeHtml(progressInfo.current.title)}`}</strong>
                  </div>
                  ${cos.character ? `
                    <div class="vault-rank-pill" style="border-color:rgba(168,85,247,0.45);">
                      <span class="rank-label">COMPANION:</span>
                      <strong class="rank-name" style="color:#d8b4fe;">${cos.character.icon} ${escapeHtml(cos.character.name)}</strong>
                    </div>
                  ` : ''}
                  ${cos.aura ? `
                    <div class="vault-rank-pill" style="border-color:rgba(56,189,248,0.45);">
                      <span class="rank-label">AURA:</span>
                      <strong class="rank-name" style="color:#7dd3fc;">💫 Active</strong>
                    </div>
                  ` : ''}
                </div>
              </div>
              <button type="button" class="shop-cta-hero-btn" data-page-action="shop">
                <span>🛍️ Visit Trophy Shop</span>
                <small>Buy Anime, Titles & Auras →</small>
              </button>
            </div>

            <!-- Inventory Stat Pills -->
            <div class="vault-stats-grid">
              <div class="vault-stat-box">
                <strong id="vaultHeroBalance">${totalTrophies}</strong>
                <span>TROPHIES AVAILABLE</span>
              </div>
              <div class="vault-stat-box">
                <strong>${inv.items.length}</strong>
                <span>OWNED GEAR</span>
              </div>
              <div class="vault-stat-box">
                <strong>${progressInfo.unlockedCount}<i>/${progressInfo.totalCount}</i></strong>
                <span>RANK TITLES</span>
              </div>
              <div class="vault-stat-box">
                <strong style="color:#2ecc71;">+${totalEarned}</strong>
                <span>QUEST EARNED</span>
              </div>
            </div>
          </div>

          <!-- Owned Shop Collectibles & Loadout Grid -->
          <div class="vault-section-wrap inv-owned-section">
            <div class="vault-section-title" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px;">
              <div>
                <span class="eyebrow" style="color:#f472b6;">PURCHASED FROM TROPHY SHOP</span>
                <h2>My Inventory Collectibles <em>(${inv.items.length})</em></h2>
                <p>Equip Anime Characters, Custom Titles & Profile Auras to flex across your Profile and Live Leaderboard.</p>
              </div>
              <button type="button" class="button button-accent" data-page-action="shop" style="padding:9px 16px; font-weight:800; cursor:pointer;">
                🛍️ Buy More Items →
              </button>
            </div>

            <div class="shop-filter-tabs">
              <button type="button" class="shop-filter-tab ${invActiveCategory === 'all' ? 'is-active' : ''}" data-inv-cat="all">✨ All (${inv.items.length})</button>
              <button type="button" class="shop-filter-tab ${invActiveCategory === 'character' ? 'is-active' : ''}" data-inv-cat="character">🎌 Anime Characters</button>
              <button type="button" class="shop-filter-tab ${invActiveCategory === 'title' ? 'is-active' : ''}" data-inv-cat="title">👑 Custom Titles</button>
              <button type="button" class="shop-filter-tab ${invActiveCategory === 'aura' ? 'is-active' : ''}" data-inv-cat="aura">💫 Auras</button>
              <button type="button" class="shop-filter-tab ${invActiveCategory === 'booster_relic' ? 'is-active' : ''}" data-inv-cat="booster_relic">⚡ Boosters & Relics</button>
            </div>

            <div class="inv-items-grid">
              ${ownedCardsHtml}
            </div>
          </div>

          <!-- Daily Mystery Box Card -->
          <div class="vault-mystery-card ${canOpenMb ? 'is-available' : 'is-claimed'}" id="vaultMysteryCard">
            <div class="mystery-glow-aura"></div>
            <div class="mystery-card-inner">
              <div class="mystery-left">
                <div class="mystery-box-symbol ${canOpenMb ? 'pulse-anim' : ''}">
                  <span class="box-emoji">${canOpenMb ? '🎁' : '📦'}</span>
                  <span class="box-sparkles">✨</span>
                </div>
                <div class="mystery-info">
                  <div class="mystery-badge-row">
                    <span class="mystery-tag">✦ DAILY LUCK CHEST</span>
                    <span class="mystery-streak-pill ${mbStreak > 0 ? 'active' : ''}">🔥 Streak: ${mbStreak} ${mbStreak === 1 ? 'Day' : 'Days'}</span>
                    <span class="mystery-tier-pill">${mbTierName}</span>
                  </div>
                  <h3>The Grinder's Mystery Box</h3>
                  <p>Win <strong>1 to 50 Trophies</strong> every day! Daily consistency increases your luck ratio & jackpot odds.</p>
                  <div class="mystery-luck-meter">
                    <div class="luck-meter-track">
                      <div class="luck-meter-fill" style="width: ${mbLuckPercent}%;"></div>
                    </div>
                    <span class="luck-meter-text">🍀 Luck Tier: <strong>${mbLuckMultiplier}</strong></span>
                  </div>
                </div>
              </div>
              <div class="mystery-right">
                ${canOpenMb ? `
                  <button type="button" class="mystery-open-btn" id="claimMysteryBoxBtn">
                    <span class="btn-box-icon">🎁</span>
                    <div class="btn-box-texts">
                      <strong>Open Mystery Box</strong>
                      <small>Win 1 — 50 Trophies 🎲</small>
                    </div>
                  </button>
                ` : `
                  <div class="mystery-claimed-box">
                    <span class="claimed-check">✓</span>
                    <div class="claimed-texts">
                      <strong>Claimed Today ${mbLastReward ? `(+${mbLastReward} 🏆)` : ''}</strong>
                      <small>Next Box in <strong id="mysteryCountdownClock">--:--:--</strong></small>
                    </div>
                  </div>
                `}
              </div>
            </div>
          </div>

          <!-- Peer Trophy Gift Banner -->
          <div class="vault-gift-banner">
            <div class="vault-gift-left">
              <div class="vault-gift-badge">🎁</div>
              <div>
                <span class="eyebrow" style="color:#ffd54f;">GRIND BROTHERHOOD & SISTERHOOD</span>
                <h3 style="margin:2px 0 4px; font-size:18px;">Gift Trophies to Another Grinder</h3>
                <p style="margin:0; font-size:12.5px; color:#a6b9d0;">Send trophies from your inventory to Siya or any fellow grinder to keep their fire burning.</p>
              </div>
            </div>
            <button type="button" class="button button-accent" id="vaultOpenSendModalBtn" style="white-space:nowrap; padding:10px 18px; font-weight:800; cursor:pointer;">
              <span>🎁 Send Trophies</span>
            </button>
          </div>

          <!-- Next Title Progression Card -->
          <div class="vault-progress-card">
            <div class="vault-progress-header">
              <div>
                <span class="eyebrow">TITLE UNLOCK PROGRESS</span>
                ${progressInfo.next ? `
                  <h3>You have <em>${totalTrophies} ${totalTrophies === 1 ? 'Trophy' : 'Trophies'}</em> — need <em>${progressInfo.needed} more</em> to unlock <b>${progressInfo.next.icon} ${escapeHtml(progressInfo.next.title)}</b></h3>
                ` : `
                  <h3>🏆 Maximum Legendary Rank Achieved! <b>${progressInfo.current.icon} ${escapeHtml(progressInfo.current.title)}</b></h3>
                `}
              </div>
              ${progressInfo.next ? `
                <div class="vault-next-chip">
                  <span>TARGET:</span>
                  <strong>${progressInfo.next.icon} ${escapeHtml(progressInfo.next.title)} (${progressInfo.next.trophies} 🏆)</strong>
                </div>
              ` : ''}
            </div>

            ${progressInfo.next ? `
              <div class="vault-meter-wrap">
                <div class="vault-meter-bar">
                  <div class="vault-meter-fill" style="width: ${progressInfo.progressPercent}%;"></div>
                </div>
                <div class="vault-meter-labels">
                  <span>Current: ${totalTrophies} 🏆 (${escapeHtml(progressInfo.current.title)})</span>
                  <span><strong>${progressInfo.progressPercent}%</strong> toward next rank</span>
                  <span>Goal: ${progressInfo.next.trophies} 🏆 (${escapeHtml(progressInfo.next.title)})</span>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Unlocked Titles Shelf -->
          <div class="vault-section-wrap">
            <div class="vault-section-title">
              <div>
                <span class="eyebrow">HARDWORK & DISCIPLINE HONORS</span>
                <h2>Obtained Rank Titles <em>(${progressInfo.unlockedCount} / ${progressInfo.totalCount})</em></h2>
                <p>Prestigious rank milestones etched in your discipline ledger.</p>
              </div>
            </div>
            <div class="vault-titles-grid">
              ${unlockedCardsHtml}
            </div>
          </div>

          <!-- Upcoming Locked Titles Preview -->
          ${TITLES_ROSTER.some(item => totalTrophies < item.trophies) ? `
            <div class="vault-section-wrap">
              <div class="vault-section-title">
                <div>
                  <span class="eyebrow">THE ROAD AHEAD</span>
                  <h2>Upcoming Locked Titles</h2>
                  <p>Keep your daily streak alive to conquer higher milestone tiers.</p>
                </div>
              </div>
              <div class="vault-locked-grid">
                ${lockedCardsHtml}
              </div>
            </div>
          ` : ''}

          <!-- Daily Trophy History Ledger -->
          <div class="vault-section-wrap">
            <div class="vault-section-title">
              <div>
                <span class="eyebrow">AUDITABLE TRANSACTION LOG</span>
                <h2>Daily Trophy History Ledger</h2>
                <p>Complete breakdown of earned rewards, peer transfers, and Trophy Shop purchases.</p>
              </div>
            </div>
            <div class="vault-ledger-container">
              ${ledgerRowsHtml}
            </div>
          </div>
        </div>
      `;
    }

    if (view === "shop") {
      const totalTrophies = calculateTotalTrophies();
      const inv = getUserInventory();
      const catalog = getShopCatalogList();

      if (!shopCatalogCache && typeof auth.getShopCatalog === "function") {
        auth.getShopCatalog().then(res => {
          if (res && res.success && Array.isArray(res.catalog)) {
            shopCatalogCache = res.catalog;
          }
        }).catch(() => {});
      }

      const filteredShop = shopActiveCategory === "all"
        ? catalog
        : catalog.filter(item => {
            if (shopActiveCategory === "booster_relic") return item.category === "booster" || item.category === "relic";
            return item.category === shopActiveCategory;
          });

      const shopCardsHtml = filteredShop.map((item) => {
        const ownedEntry = inv.items.find(i => i.itemId === item.id);
        const isOwnedNonRepeatable = !item.repeatable && !!ownedEntry;
        const canAfford = totalTrophies >= item.price;
        const shortfall = Math.max(0, item.price - totalTrophies);
        const rarityClass = `rarity-${(item.rarity || 'RARE').toLowerCase()}`;

        let btnHtml = "";
        if (isOwnedNonRepeatable) {
          btnHtml = `
            <button type="button" class="shop-buy-btn is-owned" data-page-action="inventory">
              <span>✓ Owned · View in Inventory</span>
            </button>
          `;
        } else if (item.customizable) {
          btnHtml = canAfford
            ? `<button type="button" class="shop-buy-btn is-forge" data-shop-buy="${item.id}"><span>✍️ Forge & Buy · ${item.price} 🏆</span></button>`
            : `<button type="button" class="shop-buy-btn is-locked" disabled><span>🔒 Need ${shortfall} more 🏆 (${item.price} 🏆)</span></button>`;
        } else if (canAfford) {
          btnHtml = `
            <button type="button" class="shop-buy-btn" data-shop-buy="${item.id}">
              <span>Buy Now · ${item.price} 🏆</span>
            </button>
          `;
        } else {
          btnHtml = `
            <button type="button" class="shop-buy-btn is-locked" disabled>
              <span>🔒 Need ${shortfall} more 🏆</span>
            </button>
          `;
        }

        return `
          <article class="shop-item-card ${rarityClass} ${isOwnedNonRepeatable ? 'is-owned-card' : ''}">
            <div class="shop-card-header">
              <span class="shop-rarity-badge ${rarityClass}">${escapeHtml(item.rarity)}</span>
              <span class="shop-price-pill ${canAfford ? '' : 'too-expensive'}">${item.price} 🏆</span>
            </div>
            <div class="shop-card-visual">
              ${renderShopItemVisual(item, 76)}
              ${ownedEntry && ownedEntry.qty >= 1 && item.repeatable ? `<span class="shop-owned-qty-tag">Owned: x${ownedEntry.qty}</span>` : ''}
            </div>
            <div class="shop-card-body">
              <span class="shop-cat-eyebrow">${item.category === 'character' ? '🎌 ANIME CHARACTER' : item.category === 'title' ? '👑 CUSTOM TITLE' : item.category === 'aura' ? '💫 PROFILE AURA' : item.category === 'booster' ? '⚡ POWER BOOSTER' : '🏛️ RELIC'}</span>
              <h3>${escapeHtml(item.name)}</h3>
              <small class="shop-card-sub">${escapeHtml(item.subtitle || '')}</small>
              <p>${escapeHtml(item.description)}</p>
            </div>
            <div class="shop-card-footer">
              ${btnHtml}
            </div>
          </article>
        `;
      }).join("");

      content = `
        <div class="shop-layout">
          <div class="shop-hero-banner">
            <div class="shop-hero-left">
              <div class="shop-hero-icon">🛍️</div>
              <div>
                <span class="eyebrow" style="color:#ffd54f;">GRINDER BLACK MARKET & ARMORY</span>
                <h2>Trophy Shop</h2>
                <p>Spend your hard-earned trophies on Anime Characters, Custom Titles, Animated Name Auras & Boosters. Everything purchased goes directly into your <b>Inventory</b>!</p>
              </div>
            </div>
            <div class="shop-hero-right">
              <div class="shop-balance-pill">
                <small>YOUR TROPHY BALANCE</small>
                <strong id="shopTrophyBalance">${totalTrophies} 🏆</strong>
              </div>
              <button type="button" class="button button-accent" data-page-action="inventory" style="padding:10px 18px; font-weight:800; cursor:pointer;">
                <span>🎒 Open Inventory (${inv.items.length}) →</span>
              </button>
            </div>
          </div>

          <div class="shop-filter-tabs">
            <button type="button" class="shop-filter-tab ${shopActiveCategory === 'all' ? 'is-active' : ''}" data-shop-cat="all">✨ All Items (${catalog.length})</button>
            <button type="button" class="shop-filter-tab ${shopActiveCategory === 'character' ? 'is-active' : ''}" data-shop-cat="character">🎌 Anime Characters</button>
            <button type="button" class="shop-filter-tab ${shopActiveCategory === 'title' ? 'is-active' : ''}" data-shop-cat="title">👑 Custom Titles</button>
            <button type="button" class="shop-filter-tab ${shopActiveCategory === 'aura' ? 'is-active' : ''}" data-shop-cat="aura">💫 Auras & Frames</button>
            <button type="button" class="shop-filter-tab ${shopActiveCategory === 'booster_relic' ? 'is-active' : ''}" data-shop-cat="booster_relic">⚡ Boosters & Relics</button>
          </div>

          <div class="shop-items-grid">
            ${shopCardsHtml}
          </div>
        </div>
      `;
    }

    if (view === "mailbox") {
      const transfers = Array.isArray(trackerState?.trophyTransfers) ? trackerState.trophyTransfers : [];
      const received = transfers.filter(t => t.type === "received");
      const sent = transfers.filter(t => t.type === "sent");
      const unreadCount = received.filter(t => !t.isRead).length;

      content = `
        <div class="mailbox-view-layout" style="display:flex; flex-direction:column; gap:20px;">
          <div class="mailbox-hero-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; padding:22px 24px; border-radius:14px; background:linear-gradient(135deg, rgba(14, 165, 233, 0.12), rgba(15, 23, 42, 0.8)); border:1px solid rgba(56, 189, 248, 0.3);">
            <div style="display:flex; align-items:center; gap:16px;">
              <div style="font-size:36px; width:56px; height:56px; display:grid; place-items:center; border-radius:14px; background:rgba(56, 189, 248, 0.15); border:1px solid rgba(56, 189, 248, 0.35);">📬</div>
              <div>
                <span class="eyebrow" style="color:#38bdf8;">TROPHY NETWORK & SOCIAL LOGS</span>
                <h2 style="margin:4px 0 6px; font-size:22px;">Trophy Mailbox</h2>
                <p style="margin:0; font-size:13px; color:#94a3b8;">Real-time notifications and logs of trophies received from friends and sent transfers.</p>
              </div>
            </div>
            <button type="button" class="button button-accent" data-action="send-trophies" style="padding:10px 18px; font-weight:800;">
              <span>🎁 Gift Trophies to Friend</span>
            </button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px;">
            <div style="padding:16px; border-radius:10px; background:rgba(15, 23, 42, 0.6); border:1px solid rgba(255, 255, 255, 0.08); text-align:center;">
              <strong style="display:block; font-size:22px; color:#f8fafc;">${transfers.length}</strong>
              <span style="font-size:11px; color:#8fa1b8; font-weight:700;">TOTAL TRANSFERS</span>
            </div>
            <div style="padding:16px; border-radius:10px; background:rgba(15, 23, 42, 0.6); border:1px solid rgba(255, 255, 255, 0.08); text-align:center;">
              <strong style="display:block; font-size:22px; color:#4ade80;">+${received.reduce((acc, t) => acc + (t.amount || 0), 0)} 🏆</strong>
              <span style="font-size:11px; color:#8fa1b8; font-weight:700;">TROPHIES RECEIVED</span>
            </div>
            <div style="padding:16px; border-radius:10px; background:rgba(15, 23, 42, 0.6); border:1px solid rgba(255, 255, 255, 0.08); text-align:center;">
              <strong style="display:block; font-size:22px; color:#fbbf24;">-${sent.reduce((acc, t) => acc + (t.amount || 0), 0)} 🏆</strong>
              <span style="font-size:11px; color:#8fa1b8; font-weight:700;">TROPHIES SENT</span>
            </div>
            <div style="padding:16px; border-radius:10px; background:rgba(15, 23, 42, 0.6); border:1px solid rgba(255, 255, 255, 0.08); text-align:center;">
              <strong style="display:block; font-size:22px; color:${unreadCount > 0 ? '#38bdf8' : '#8fa1b8'};">${unreadCount}</strong>
              <span style="font-size:11px; color:#8fa1b8; font-weight:700;">UNREAD MESSAGES</span>
            </div>
          </div>

          <div style="background:rgba(15, 23, 42, 0.7); border:1px solid rgba(255, 255, 255, 0.08); border-radius:14px; padding:20px;">
            <div class="mailbox-tabs" id="pageMailboxTabs" style="margin-bottom:14px;">
              <button type="button" class="mailbox-tab is-active" data-page-mb-filter="all">All Logs (${transfers.length})</button>
              <button type="button" class="mailbox-tab" data-page-mb-filter="received">🎁 Received (${received.length})</button>
              <button type="button" class="mailbox-tab" data-page-mb-filter="sent">📤 Sent (${sent.length})</button>
            </div>
            <div class="mailbox-list-wrap" id="pageMailboxListContainer" style="max-height:550px;">
              ${renderMailboxItemsHtml(transfers, "all")}
            </div>
          </div>
        </div>
      `;

      setTimeout(() => {
        markMailboxAsRead();
      }, 500);

      // Asynchronously fetch latest permanent mailbox logs from server to ensure nothing is missed
      if (auth.getToken()) {
        auth.getMailboxMessages().then(res => {
          if (res && res.success && Array.isArray(res.messages)) {
            const localTransfers = Array.isArray(trackerState.trophyTransfers) ? trackerState.trophyTransfers : [];
            const tMap = new Map();
            res.messages.forEach(t => {
              if (t && (t.id || t.timestamp)) tMap.set(String(t.id || `tx_${t.timestamp}`), t);
            });
            localTransfers.forEach(t => {
              if (t && (t.id || t.timestamp)) {
                const k = String(t.id || `tx_${t.timestamp}`);
                if (!tMap.has(k)) tMap.set(k, t);
              }
            });
            trackerState.trophyTransfers = Array.from(tMap.values()).sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
            saveTrackerState(false);
            refreshMailboxBadges();
            if (currentView === "mailbox") {
              const activeTab = document.querySelector("#pageMailboxTabs .mailbox-tab.is-active");
              const filter = activeTab?.dataset?.pageMbFilter || "all";
              const container = $("#pageMailboxListContainer");
              if (container) {
                container.innerHTML = renderMailboxItemsHtml(trackerState.trophyTransfers, filter);
              }
            }
          }
        }).catch(() => {});
      }
    }

    if (view === "quiz") {
      const sess = (typeof DailyGrindQuiz !== "undefined") ? DailyGrindQuiz.getSession() : { questions: [], completed: true };
      const usage = getDailyQuizUsage();
      const attemptsLeft = Math.max(0, 3 - (usage.count || 0));

      if (sess && sess.questions && sess.questions.length > 0 && !sess.completed) {
        // ACTIVE ARENA VIEW (10 Questions · 20m or 40m Timer)
        const q = sess.questions[sess.currentIndex];
        const progressPct = Math.round(((sess.currentIndex) / sess.questions.length) * 100);
        const optionsHtml = q.options.map((opt, optIdx) => {
          const letter = String.fromCharCode(65 + optIdx);
          const isSelected = currentQuestionSelectedOption === optIdx;
          return `
            <button class="arena-option-btn ${isSelected ? 'is-selected' : ''}" type="button" data-opt-index="${optIdx}">
              <span class="arena-opt-letter">${letter}</span>
              <span class="arena-opt-text">${escapeHtml(opt)}</span>
            </button>
          `;
        }).join("");

        const mins = Math.floor(sess.timeRemaining / 60);
        const secs = sess.timeRemaining % 60;
        const formattedTimer = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        content = `
          <div class="quiz-layout">
            <div class="arena-card">
              <div class="arena-topbar">
                <div class="arena-topic-badge">
                  <span>${sess.topicIcon || '⚡'}</span>
                  <span>${escapeHtml(sess.topicTitle)}</span>
                  <span style="color:#94a3b8;">·</span>
                  <span style="text-transform:uppercase; color:#ffc107; font-weight:800;">${escapeHtml(sess.level)} (${sess.totalDuration / 60} MINS)</span>
                </div>
                <div style="display:flex; align-items:center; gap:12px;">
                  <span class="arena-counter-pill">Question ${sess.currentIndex + 1} of ${sess.questions.length}</span>
                  <div class="arena-timer-wrap">
                    <span style="font-size:12px;">⏱️</span>
                    <span id="arenaTimerDisplay" class="arena-timer-pill ${sess.timeRemaining <= 120 ? 'timer-warning' : ''} ${sess.timeRemaining <= 30 ? 'timer-danger' : ''}">${formattedTimer}</span>
                  </div>
                </div>
              </div>
              <div class="arena-progress-line">
                <div class="arena-progress-fill" style="width: ${progressPct}%;"></div>
              </div>
              <div class="arena-body">
                <h2 class="arena-question-heading">${escapeHtml(q.q)}</h2>
                ${q.code ? `<pre class="arena-code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
                <div class="arena-options-grid">
                  ${optionsHtml}
                </div>
                <div class="arena-footer">
                  <span class="arena-time-tip">⏳ ${sess.totalDuration / 60}:00 Mins Countdown (${sess.level.toUpperCase()} Tier) · Auto-evaluates at 00:00</span>
                  <button class="arena-next-btn" id="arenaSubmitBtn" type="button" ${currentQuestionSelectedOption === null ? 'disabled' : ''}>
                    ${sess.currentIndex === sess.questions.length - 1 ? 'Finish & View Scorecard ➔' : 'Submit & Next Question ➔'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (activeQuizReport) {
        // HIGH-IMPACT SCORECARD & TROPHY REWARD VIEW
        const rep = activeQuizReport;
        const totalTrophies = calculateTotalTrophies();
        const mins = Math.floor((rep.totalTimeSpent || 0) / 60);
        const secs = (rep.totalTimeSpent || 0) % 60;
        const timeFormatted = `${mins}m ${String(secs).padStart(2, '0')}s`;
        const avgSpeed = Math.round((rep.totalTimeSpent || 0) / (rep.total || 10));
        const targetOffset = (408.4 * (1 - rep.percentage / 100)).toFixed(1);

        const reviewsHtml = rep.review.map((item) => {
          const isCorrect = item.isCorrect;
          const userChosenText = item.userAnswerIndex !== null ? item.options[item.userAnswerIndex] : "No answer selected (Time Expired)";
          const correctText = item.options[item.correctAnswerIndex];

          return `
            <article class="review-card-item ${isCorrect ? 'is-correct' : 'is-wrong'}">
              <div class="review-top-meta">
                <span style="font-family:'DM Mono', monospace; color:#94a3b8;">Question ${item.index} of ${rep.total}</span>
                ${isCorrect 
                  ? '<span class="review-badge-correct">✓ Correct (+1 Mark)</span>' 
                  : '<span class="review-badge-wrong">✗ Incorrect</span>'}
              </div>
              <h4 class="review-q-title">${escapeHtml(item.question)}</h4>
              ${item.code ? `<pre class="arena-code-block" style="margin:8px 0 12px; font-size:12px; padding:10px 14px;"><code>${escapeHtml(item.code)}</code></pre>` : ''}
              <div class="review-ans-row" style="color: ${isCorrect ? '#10b981' : '#f87171'};">
                <strong>Your Answer:</strong> ${escapeHtml(userChosenText)}
              </div>
              ${!isCorrect ? `
                <div class="review-ans-row" style="color: #10b981;">
                  <strong>Correct Answer:</strong> ${escapeHtml(correctText)}
                </div>
              ` : ''}
              <div class="review-explanation-box">
                <b style="color:#ffc107;">💡 Key Insight & Explanation:</b> ${escapeHtml(item.explanation)}
              </div>
            </article>
          `;
        }).join("");

        content = `
          <div class="quiz-layout">
            <div class="showcase-hero-card">
              <span class="showcase-header-eyebrow">⚡ MISSION DEBRIEF · PERFORMANCE SCORECARD</span>
              
              <!-- Circular SVG Radial Meter -->
              <div class="showcase-radial-wrap">
                <svg class="showcase-radial-svg" viewBox="0 0 160 160">
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#2dd4bf" />
                      <stop offset="100%" stop-color="#ffc107" />
                    </linearGradient>
                  </defs>
                  <circle class="showcase-radial-bg" cx="80" cy="80" r="65" />
                  <circle class="showcase-radial-fill" cx="80" cy="80" r="65" style="--target-offset: ${targetOffset};" />
                </svg>
                <div class="showcase-radial-center">
                  <span class="showcase-score-val" id="animatedScoreNum">${rep.score}<small>/${rep.total}</small></span>
                  <span class="showcase-pct-val" id="animatedPctNum">${rep.percentage}%</span>
                  <span class="showcase-acc-label">ACCURACY</span>
                </div>
              </div>

              <!-- Glowing Rank Crest -->
              <div class="showcase-rank-box">
                <span class="showcase-rank-badge ${rep.percentage >= 70 ? 'rank-elite' : ''}">${escapeHtml(rep.rankTitle)}</span>
                <p class="showcase-rank-desc">${escapeHtml(rep.rankDesc)}</p>
              </div>

              <!-- 4-Stat Metric Tiles -->
              <div class="showcase-stats-grid">
                <div class="showcase-stat-tile">
                  <span class="stat-tile-icon">🎯</span>
                  <strong class="stat-tile-val">${rep.score} / ${rep.total}</strong>
                  <span class="stat-tile-lbl">Correct Answers</span>
                </div>
                <div class="showcase-stat-tile">
                  <span class="stat-tile-icon">⏱️</span>
                  <strong class="stat-tile-val">${timeFormatted}</strong>
                  <span class="stat-tile-lbl">Total Time</span>
                </div>
                <div class="showcase-stat-tile">
                  <span class="stat-tile-icon">⚡</span>
                  <strong class="stat-tile-val">${(rep.level || 'beginner').toUpperCase()}</strong>
                  <span class="stat-tile-lbl">Tier (${avgSpeed}s / Q)</span>
                </div>
                <div class="showcase-stat-tile">
                  <span class="stat-tile-icon">🔋</span>
                  <strong class="stat-tile-val">${usage.count} / 3</strong>
                  <span class="stat-tile-lbl">Daily Plays Used</span>
                </div>
              </div>

              <!-- Deterministic Trophy Award Banner -->
              <div class="trophy-award-banner ${rep.trophies === 7 ? 'award-gold' : (rep.trophies === 3 ? 'award-silver' : 'award-none')}">
                <canvas id="quizConfettiCanvas" class="quiz-confetti-canvas"></canvas>
                <div class="trophy-award-header">
                  <span class="trophy-award-icon">${rep.trophies === 7 ? '👑' : (rep.trophies === 3 ? '⚔️' : '🌱')}</span>
                  <div>
                    <h3>${rep.trophies === 7 
                      ? 'FLAWLESS 10/10! +7 TROPHIES AWARDED' 
                      : (rep.trophies === 3 
                        ? 'DISCIPLINED VICTORY! +3 TROPHIES AWARDED' 
                        : 'CHALLENGER IN TRAINING · 0 TROPHIES')}</h3>
                    <p>${rep.trophies === 7 
                      ? 'Incredible mastery! You scored 10 out of 10. Maximum +7 Trophies deposited directly into your Inventory.' 
                      : (rep.trophies === 3 
                        ? `Great work! You scored ${rep.score}/10 (5 or more correct). +3 Trophies deposited directly into your Inventory.` 
                        : `You scored ${rep.score}/10. You need at least 5 correct to earn 3 Trophies, or all 10 to earn 7 Trophies.`)}</p>
                  </div>
                </div>
                <div class="trophy-award-pill">
                  <span>🏆 Inventory Deposit:</span>
                  <strong>+${rep.trophies} TROPHIES</strong>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="showcase-actions-row">
                <button class="primary-button showcase-play-btn" id="closeQuizBtn" type="button" style="background:linear-gradient(135deg, #10b981 0%, #059669 100%); color:#fff; font-weight:800; border:none; padding:12px 26px; border-radius:24px; cursor:pointer;">
                  Close Quiz & Return to Dashboard ➔
                </button>
                ${attemptsLeft > 0 ? `
                  <button class="primary-button" id="quizPlayAgainBtn" type="button" style="background:rgba(255,193,7,0.15); border:1px solid rgba(255,193,7,0.4); color:#ffc107; font-weight:700; padding:12px 24px; border-radius:24px; cursor:pointer;">
                    Play Next Quiz (${attemptsLeft} Left Today) ⚡
                  </button>
                ` : `
                  <div class="showcase-locked-chip">
                    <span>🔒 All 3 Daily Quizzes Completed</span>
                    <small>Next 3 quizzes unlock tomorrow at 00:00</small>
                  </div>
                `}
                <button class="primary-button" id="quizViewVaultBtn" type="button" style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.2); color:#cbd5e1; font-weight:700; padding:12px 24px; border-radius:24px; cursor:pointer;">
                  View in Inventory (${totalTrophies} 🏆) →
                </button>
              </div>
            </div>

            <!-- Detailed Question Breakdown -->
            <div class="review-section">
              <div class="quiz-section-title">
                <span>📋</span>
                <span>Question-by-Question Detailed Review & Key Insights</span>
              </div>
              ${reviewsHtml}
            </div>
          </div>
        `;
      } else {
        // DOMAIN & TOPIC SELECTION LOBBY VIEW
        const domains = (typeof DailyGrindQuiz !== "undefined") ? DailyGrindQuiz.getDomains() : {};
        const totalTrophies = calculateTotalTrophies();
        const curDomain = domains[quizSelectedDomain] || domains.core || domains.programming || { title: "Core Engineering", topics: [] };
        const curTopicObj = (curDomain.topics || []).find(t => t.id === quizSelectedTopic) || (curDomain.topics && curDomain.topics[0]) || { name: "Data Science", icon: "📊" };

        const isBegLocked = isDomainModeLockedToday(quizSelectedDomain, "beginner");
        const isIntLocked = isDomainModeLockedToday(quizSelectedDomain, "intermediate");
        const isAdvLocked = isDomainModeLockedToday(quizSelectedDomain, "advanced");
        const allModesLockedInDomain = isBegLocked && isIntLocked && isAdvLocked;

        // Auto-select an available unlocked level if currently selected level is locked in this domain
        if (quizSelectedLevel === "beginner" && isBegLocked) {
          if (!isIntLocked) quizSelectedLevel = "intermediate";
          else if (!isAdvLocked) quizSelectedLevel = "advanced";
        } else if (quizSelectedLevel === "intermediate" && isIntLocked) {
          if (!isAdvLocked) quizSelectedLevel = "advanced";
          else if (!isBegLocked) quizSelectedLevel = "beginner";
        } else if (quizSelectedLevel === "advanced" && isAdvLocked) {
          if (!isIntLocked) quizSelectedLevel = "intermediate";
          else if (!isBegLocked) quizSelectedLevel = "beginner";
        }

        const durationDisplay = quizSelectedLevel === "advanced" ? "40 Mins" : "20 Mins";

        content = `
          <div class="quiz-layout">
            <div class="quiz-hero-card">
              <div class="quiz-hero-top">
                <div class="quiz-hero-title">
                  <span class="eyebrow" style="color:#ffc107;">SKILL ARENA · MULTI-DOMAIN KNOWLEDGE COMBAT</span>
                  <h2>Test Your Mastery.<br /><em>Earn Trophies.</em></h2>
                  <p>Choose your domain, select your topic, pick your difficulty tier, and conquer 10 timed technical challenges.</p>
                  <div class="quiz-daily-energy-pill">
                    <span>⚡ Daily Arena Energy:</span>
                    <b>${attemptsLeft} of 3</b> Quizzes Left Today
                  </div>
                </div>
                <div class="quiz-hero-vault-badge">
                  <span>🏆 Trophy Balance:</span>
                  <strong id="quizVaultBalance">${totalTrophies}</strong>
                </div>
              </div>
              <div class="quiz-pills-row">
                <span class="quiz-pill-item"><span>⚡</span> 10 Questions Per Session</span>
                <span class="quiz-pill-item"><span>⏱️</span> 20 Mins (Beginner / Intermediate) · 40 Mins (Advanced)</span>
                <span class="quiz-pill-item"><span>🏆</span> 10/10 Score = +7 Trophies</span>
                <span class="quiz-pill-item"><span>🏆</span> 5-9/10 Score = +3 Trophies</span>
                <span class="quiz-pill-item"><span>🔒</span> 3 Daily Quizzes Max · 1 Play Per Mode/Domain</span>
              </div>
            </div>

            ${attemptsLeft === 0 ? `
              <!-- Daily 3-Quiz Limit Reached Card -->
              <div class="quiz-locked-card">
                <div class="quiz-locked-icon">🔒</div>
                <h3>Daily Limit Reached (3 of 3 Quizzes Completed)</h3>
                <p>You have conquered all 3 skill challenges for today! To build consistent daily discipline without burnout, your next 3 quiz attempts will unlock tomorrow at midnight.</p>
                <div class="quiz-unlock-timer-wrap">
                  <span>⏱️ Next 3 Quizzes Unlock In:</span>
                  <strong id="quizMidnightCountdown" class="quiz-unlock-clock">--:--:--</strong>
                </div>
                ${usage.sessions && usage.sessions.length > 0 ? `
                  <div class="quiz-today-history-wrap">
                    <h4>Today's Conquered Challenges (Click to Review)</h4>
                    <div class="quiz-today-history-list">
                      ${usage.sessions.map((s, sIdx) => `
                        <div class="quiz-history-item">
                          <span>Attempt #${sIdx + 1} · <b>${escapeHtml(s.topicTitle)}</b> (${(s.level || '').toUpperCase()})</span>
                          <strong>Score: ${s.score}/10 (${s.percentage}%) · +${s.trophies || 0} 🏆</strong>
                          <button type="button" class="view-session-btn" data-session-idx="${sIdx}">Review Scorecard 📋</button>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            ` : `
              <!-- Section 1: Domain Selection (All Domains) -->
              <div>
                <div class="quiz-section-title">
                  <span>1️⃣</span>
                  <span>Choose Your Technical Domain</span>
                </div>
                <div class="quiz-domains-grid">
                  ${Object.keys(domains).map(domKey => {
                    const d = domains[domKey];
                    const isSelected = quizSelectedDomain === domKey;
                    return `
                      <article class="quiz-domain-card ${isSelected ? 'is-selected' : ''}" data-domain="${domKey}">
                        <div class="quiz-topic-icon">${d.icon}</div>
                        <h3>${escapeHtml(d.title)}</h3>
                        <p>${escapeHtml(d.desc)}</p>
                        <span class="quiz-domain-count">${d.topics ? d.topics.length : 0} Topics Available</span>
                      </article>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Section 2: Topic Selection for Selected Domain -->
              <div>
                <div class="quiz-section-title">
                  <span>2️⃣</span>
                  <span>Select Topic in ${escapeHtml(curDomain.title)}</span>
                </div>
                <div class="quiz-topics-grid">
                  ${(curDomain.topics || []).map(t => {
                    const isSelected = quizSelectedTopic === t.id;
                    return `
                      <article class="quiz-topic-card ${isSelected ? 'is-selected' : ''}" data-topic="${t.id}">
                        <div class="quiz-topic-icon">${t.icon}</div>
                        <h3>${escapeHtml(t.name)}</h3>
                        <span class="quiz-topic-tag">${escapeHtml(t.tag || '')}</span>
                      </article>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Section 3: Difficulty Tier Selection -->
              <div>
                <div class="quiz-section-title">
                  <span>3️⃣</span>
                  <span>Select Difficulty Tier & Timer</span>
                </div>
                <div class="quiz-levels-row">
                  <div class="quiz-level-card ${quizSelectedLevel === 'beginner' && !isBegLocked ? 'is-selected' : ''} ${isBegLocked ? 'is-locked' : ''}" data-level="beginner" ${isBegLocked ? 'title="Beginner mode already played in this domain today. Unlocks tomorrow."' : ''}>
                    <div class="quiz-level-badge">${isBegLocked ? '🔒' : '🟢'}</div>
                    <strong>Beginner</strong>
                    <small>Core concepts, syntax, and foundational mental models.</small>
                    ${isBegLocked ? `
                      <span class="quiz-tier-timer-chip chip-locked">🔒 Played Today · Locked</span>
                    ` : `
                      <span class="quiz-tier-timer-chip">⏱️ 20 Minutes (10 Qs)</span>
                    `}
                  </div>
                  <div class="quiz-level-card ${quizSelectedLevel === 'intermediate' && !isIntLocked ? 'is-selected' : ''} ${isIntLocked ? 'is-locked' : ''}" data-level="intermediate" ${isIntLocked ? 'title="Intermediate mode already played in this domain today. Unlocks tomorrow."' : ''}>
                    <div class="quiz-level-badge">${isIntLocked ? '🔒' : '🟡'}</div>
                    <strong>Intermediate</strong>
                    <small>Real-world coding snippets, edge cases & problem solving.</small>
                    ${isIntLocked ? `
                      <span class="quiz-tier-timer-chip chip-locked">🔒 Played Today · Locked</span>
                    ` : `
                      <span class="quiz-tier-timer-chip">⏱️ 20 Minutes (10 Qs)</span>
                    `}
                  </div>
                  <div class="quiz-level-card ${quizSelectedLevel === 'advanced' && !isAdvLocked ? 'is-selected' : ''} ${isAdvLocked ? 'is-locked' : ''}" data-level="advanced" ${isAdvLocked ? 'title="Advanced mode already played in this domain today. Unlocks tomorrow."' : ''}>
                    <div class="quiz-level-badge">${isAdvLocked ? '🔒' : '🔴'}</div>
                    <strong>Advanced</strong>
                    <small>Deep system internals, algorithmic complexity & architectural rigor.</small>
                    ${isAdvLocked ? `
                      <span class="quiz-tier-timer-chip chip-locked">🔒 Played Today · Locked</span>
                    ` : `
                      <span class="quiz-tier-timer-chip">⏱️ 40 Minutes (10 Qs)</span>
                    `}
                  </div>
                </div>
                ${allModesLockedInDomain ? `
                  <div class="quiz-domain-exhausted-alert">
                    <span style="font-size:18px;">🔒</span>
                    <span>All difficulty tiers for <b>${escapeHtml(curDomain.title)}</b> have been conquered today! Please select another technical domain above for your remaining daily challenges.</span>
                  </div>
                ` : ''}
              </div>

              <!-- Launch Bar -->
              <div class="quiz-launch-bar">
                <div class="quiz-launch-meta">
                  <strong id="quizSelectedSummary">${curTopicObj.icon} ${escapeHtml(curTopicObj.name)} · ${quizSelectedLevel.toUpperCase()} (${durationDisplay} Timer)</strong>
                  <span>10 Questions · +7 🏆 for 10/10 · +3 🏆 for 5-9/10 · Daily Non-Repeating</span>
                </div>
                ${allModesLockedInDomain ? `
                  <button class="quiz-start-action-btn is-disabled" id="startQuizBtn" type="button" disabled>
                    Choose Another Domain (This Domain Completed Today) 🔒
                  </button>
                ` : `
                  <button class="quiz-start-action-btn" id="startQuizBtn" type="button">
                    Enter The Arena (${attemptsLeft} of 3 Left Today) ⚡
                  </button>
                `}
              </div>
            `}
          </div>
        `;
      }
    }

    if (view === "history") {
      const dates = Object.keys(trackerState.dailyTasks).sort().reverse();
      const allActiveDates = dates.filter((d) => hasCompletedTasks(d));
      const totalDaysCount = allActiveDates.length;

      const cardsHtml = dates.length ? dates.map((d) => {
        const dayTasks = trackerState.dailyTasks[d] || [];
        const doneCount = dayTasks.filter((t) => t.done).length;
        const rate = taskCompletion(dayTasks);
        const isToday = d === localDateKey();
        const formatted = formatDate(d);
        const dayEntries = trackerState.journal.filter((j) => j.date && j.date.includes(formatted.slice(0, 10).toUpperCase()));
        const reward = trackerState.rewards && trackerState.rewards[d];
        const isConquered = reward || (dayTasks.length > 0 && doneCount === dayTasks.length);
        const earnedDayTrophies = (reward && reward.trophiesEarned) || getTrophiesForDay(reward ? reward.day : (totalDaysCount - index));

        return `
          <article class="history-card" data-history-date="${d}">
            <div class="history-card-header">
              <div class="history-date-info">
                <h3>${escapeHtml(formatted)}</h3>
                ${isToday ? '<span class="history-date-badge">TODAY</span>' : ''}
                ${isConquered ? `<span class="history-badge-reward">🏆 ${reward ? `Day ${reward.day}` : "100%"} Conquered (+${earnedDayTrophies} 🏆)</span>` : ''}
              </div>
              <div class="history-actions">
                <span class="history-rate">${doneCount}/${dayTasks.length} Done (${rate}%)</span>
                <button class="history-jump-btn" type="button" data-jump-date="${d}">Edit this day →</button>
              </div>
            </div>
            <div class="history-task-grid">
              ${dayTasks.map((t) => `
                <div class="history-task-item ${t.done ? "is-done" : ""}">
                  <span class="history-check">${t.done ? "✓" : ""}</span>
                  <span class="task-symbol ${t.type}" style="font-size:13px;">${t.icon}</span>
                  <span class="history-task-label">${escapeHtml(t.label)}</span>
                </div>
              `).join("")}
            </div>
            ${reward ? `
              <div class="history-reward-strip">
                <b>🏆 Daily Reward (+${earnedDayTrophies} 🏆):</b>
                <span>“${escapeHtml(reward.quote)}” — ${escapeHtml(reward.author)}</span>
              </div>
            ` : ""}
            ${dayEntries.length ? `
              <div class="history-notes-strip">
                <b>▤ Journal:</b>
                <span>“${escapeHtml(dayEntries[0].title || dayEntries[0].text)}”</span>
              </div>
            ` : ""}
          </article>
        `;
      }).join("") : `
        <article class="empty-collection">
          <span>◷</span>
          <h3>No recorded history yet</h3>
          <p>Complete tasks today to start building your chronological quest history.</p>
        </article>
      `;

      content = `
        <div class="history-layout">
          <div class="history-hero">
            <div>
              <span class="eyebrow">YOUR DISCIPLINE ARCHIVE</span>
              <h2>History of Every<br /><em>Promise Kept.</em></h2>
              <p>Check any past day to see exactly what you accomplished.</p>
            </div>
            <div class="history-stats-pill">
              <div><strong>${totalDaysCount}</strong><span>DAYS ACTIVE</span></div>
              <div><strong>751</strong><span>QUEST TARGET</span></div>
              <div><strong id="historyTrophiesVal">${calculateTotalTrophies()}</strong><span>TROPHIES EARNED</span></div>
              <div><strong>${metrics.total}</strong><span>TOTAL TASKS</span></div>
            </div>
          </div>
          <div class="history-timeline">
            ${cardsHtml}
          </div>
        </div>
      `;
    }
    if (view === "habits") {
      content = `<div class="habit-summary"><div><span>DONE TODAY</span><strong>${metrics.complete}<i>/${tasks.length}</i></strong></div><div class="large-progress"><span style="width:${metrics.progress}%"></span></div><b>${metrics.progress}%</b></div><div class="habit-grid">${tasks.map((task) => `<button class="habit-tile ${task.done ? "is-done" : ""}" type="button" data-page-task="${task.id}"><span class="habit-tile-icon ${task.type}">${task.icon}</span><span><strong>${escapeHtml(task.label)}</strong><small>${task.done ? "Completed — keep it up" : "Waiting for you"}</small></span><i>${task.done ? "✓" : ""}</i></button>`).join("")}</div>`;
    }
    if (view === "goals") {
      const goals = trackerState.goals;
      const goalCards = goals.length ? goals.map((goal, index) => goalCard(goal.icon || ["⌁", "‹/›", "◆"][index % 3], goal.title, goal.detail || "Start small. Keep your promise.", goal.progress || 0, goal.tone || ["goal-blue", "goal-violet", "goal-coral"][index % 3])).join("") : `<article class="empty-collection"><span>⌁</span><h3>No goals yet</h3><p>Add the one goal that matters most right now.</p></article>`;
      content = `<div class="goal-hero"><div><span class="eyebrow">${goals.length ? "IN PROGRESS" : "START HERE"}</span><h2>Keep the long game<br /><em>in sight.</em></h2><p>Your daily tasks are the vote for each goal.</p></div><button class="primary-button" type="button" data-page-action="goal">Set a goal <span>→</span></button></div><div class="goal-list">${goalCards}</div>`;
    }
    if (view === "analytics") {
      const weeklyValues = getWeekProgress();
      const bestValue = Math.max(...weeklyValues);
      const bestIndex = weeklyValues.indexOf(bestValue);
      const insight = bestValue ? `${weekLabels[bestIndex]} is your strongest day so far. Schedule your hardest task there.` : "Complete your first task to start revealing your strongest day.";
      content = `<div class="analytics-summary"><article><span>THIS WEEK</span><strong>${metrics.weekly}%</strong><small>${metrics.weekly ? "Built from your active days" : "Your first week starts now"}</small></article><article><span>BEST DAY</span><strong>${bestValue ? weekLabels[bestIndex] : "—"}</strong><small>${bestValue ? `${bestValue}% completion` : "No activity yet"}</small></article><article><span>DAY STREAK</span><strong>${metrics.streak}</strong><small>${metrics.streak ? "Keep showing up" : "Start your first streak"}</small></article></div><article class="analytics-chart-card"><div><h2>Your week in motion</h2><p>Each bar is a promise kept.</p></div><div class="wide-chart">${weeklyValues.map((value, index) => `<div class="wide-bar ${value && value === bestValue ? "is-best" : ""}"><b style="height:${Math.max(value, 4)}%"></b><span>${weekLabels[index]}</span></div>`).join("")}</div></article><div class="insight-card"><span>✦</span><p><strong>Consistency insight:</strong> ${insight}</p></div>`;
    }
    if (view === "journal") {
      const entries = trackerState.journal;
      const entryMarkup = entries.length ? entries.map((entry) => `<article><span>${escapeHtml(entry.date)}</span><h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.text)}</p></article>`).join("") : `<article class="empty-collection"><span>▤</span><h3>Your journal is empty</h3><p>Capture one win, one lesson, or one honest thought.</p></article>`;
      content = `<div class="journal-layout"><article class="journal-prompt"><span class="eyebrow">TODAY’S PROMPT</span><h2>What did you do today<br />that your future self will <em>thank you for?</em></h2><button class="primary-button" type="button" data-page-action="journal">Write today’s entry <span>→</span></button></article><div class="entry-list">${entryMarkup}</div></div>`;
    }
    if (view === "notes") {
      const notes = trackerState.notes;
      const noteMarkup = notes.length ? notes.map((note, index) => `<article class="note-card ${note.tone || ["blue", "violet", "coral"][index % 3]}"><span>${escapeHtml(note.tag || "NOTE")}</span><p>${escapeHtml(note.text)}</p><small>${escapeHtml(note.date || "Today")}</small></article>`).join("") : `<article class="empty-collection"><span>▧</span><h3>No notes saved</h3><p>Keep a thought before it disappears.</p></article>`;
      content = `<div class="notes-top"><div><span class="eyebrow">YOUR IDEA VAULT</span><h2>Save it before<br />it <em>disappears.</em></h2></div><button class="primary-button" type="button" data-page-action="note">Add a note <span>＋</span></button></div><div class="notes-grid">${noteMarkup}</div>`;
    }
    if (view === "settings") {
      const profile = user();
      const currentMode = getModeDisplayName(getAppMode());
      const avatarHtml = (profile && profile.avatarUrl)
        ? `<img src="${escapeHtml(profile.avatarUrl)}" alt="${escapeHtml(profile.name)}" class="avatar-img" />`
        : initials(profile ? profile.name : "Grinder");

      content = `
        <div class="settings-layout">
          <article class="profile-card profile-card-extended">
            <div class="profile-card-left">
              <div class="avatar-upload-wrap">
                <div class="settings-avatar" id="settingsAvatarPreview">${avatarHtml}</div>
                <label class="avatar-upload-btn" for="avatarFileInput" title="Upload profile picture">
                  📷 Change Photo
                </label>
                <input type="file" id="avatarFileInput" accept="image/*" class="visually-hidden" />
              </div>
              <div class="profile-details">
                <span class="eyebrow">YOUR PROFILE</span>
                <h2 id="profileDisplayName">${escapeHtml(profile.name)}</h2>
                <p id="profileDisplayEmail">${escapeHtml(profile.email)} · <b style="color:#ffca42;">🏆 ${calculateTotalTrophies()} Trophies</b></p>
              </div>
            </div>
            <div class="profile-actions-wrap">
              <button class="edit-profile-btn" id="editProfileToggleBtn" type="button">✏️ Edit Profile</button>
              <a href="login.html" style="color:#9cdbff; font-size:11px; font-weight:700;">Switch account →</a>
            </div>
          </article>

          <!-- Edit Profile Panel (Collapsible) -->
          <article class="edit-profile-panel" id="editProfileFormPanel" style="display:none;">
            <h3>✏️ Edit Your Profile</h3>
            <form id="editProfileForm">
              <label>Display Name (What should we call you?)
                <input type="text" id="editNameInput" value="${escapeHtml(profile.name)}" maxlength="28" required autocomplete="name" />
              </label>
              <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
                <label class="avatar-upload-btn" for="avatarFileInput" style="padding:7px 14px; font-size:12px;">
                  📷 Choose New Photo
                </label>
                <button type="button" class="history-jump-btn" id="removeAvatarBtn" style="color:#f87171; border-color:rgba(239,68,68,0.3); ${profile.avatarUrl ? '' : 'display:none;'}">
                  🗑 Remove Photo
                </button>
              </div>
              <p id="editProfileStatus" style="font-size:12px; margin:0 0 12px; display:none;"></p>
              <div class="edit-profile-buttons">
                <button type="submit" class="primary-button" id="saveProfileBtn">Save Changes ✓</button>
                <button type="button" class="history-jump-btn" id="cancelEditProfileBtn">Cancel</button>
              </div>
            </form>
          </article>

          <!-- Share Your Journey Card -->
          <article class="share-journey-card">
            <div class="share-journey-header">
              <div class="share-journey-icon">🚀</div>
              <div class="share-journey-title">
                <h3>Share Your Journey</h3>
                <p>Invite your friends & study circle to conquer procrastination and build unbreakable daily consistency with you.</p>
              </div>
            </div>
            <div class="share-actions-row">
              <button type="button" class="share-whatsapp-btn" id="shareWhatsappBtn">
                <span>💬</span> Share on WhatsApp
              </button>
              <button type="button" class="share-copy-btn" id="shareCopyBtn">
                <span>📋</span> Copy Invite Link & Message
              </button>
              <button type="button" class="share-native-btn" id="shareNativeBtn">
                <span>📤</span> More Share Options
              </button>
            </div>
          </article>

          <!-- Visual Theme & Aura Customizer -->
          <article class="setting-theme-card">
            <div class="setting-theme-header">
              <div class="setting-theme-info">
                <span class="eyebrow" style="color:var(--accent,#35b9ff);">INTERFACE THEME</span>
                <h3 style="margin:4px 0 2px; font-size:16px;">Visual Theme & Atmosphere</h3>
                <p style="margin:0; font-size:12px; color:#8ba2bd;">Choose your daily focus atmosphere. Customize your environment anytime directly from Settings.</p>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="current-theme-chip" id="settingsModeLabelChip">
                  <span id="settingsModeIcon">${getModeIcon(getAppMode())}</span>
                  <span id="settingsModeLabelText">${currentMode}</span>
                </span>
                <button class="history-jump-btn" id="settingsModeToggle" type="button" title="Quick cycle through themes">Next Theme ⇄</button>
              </div>
            </div>
            <div class="theme-select-grid">
              <button type="button" class="theme-card-btn ${getAppMode() === 'basic' ? 'is-active' : ''}" data-set-theme="basic">
                <span class="theme-btn-icon">⚡</span>
                <div class="theme-btn-meta">
                  <strong>Basic Mode</strong>
                  <small>Clean Dark & Minimal Focus</small>
                </div>
                <span class="theme-badge-check">${getAppMode() === 'basic' ? 'ACTIVE ✓' : 'SELECT'}</span>
              </button>
              <button type="button" class="theme-card-btn ${getAppMode() === 'classic' ? 'is-active' : ''}" data-set-theme="classic">
                <span class="theme-btn-icon">🏛️</span>
                <div class="theme-btn-meta">
                  <strong>Classic Mode</strong>
                  <small>Sacred Aura & Ancient Wisdom</small>
                </div>
                <span class="theme-badge-check">${getAppMode() === 'classic' ? 'ACTIVE ✓' : 'SELECT'}</span>
              </button>
              <button type="button" class="theme-card-btn ${getAppMode() === 'anime' ? 'is-active' : ''}" data-set-theme="anime">
                <span class="theme-btn-icon">⚔️</span>
                <div class="theme-btn-meta">
                  <strong>Anime Mode</strong>
                  <small>Solo Leveling Aura & Neon Surge</small>
                </div>
                <span class="theme-badge-check">${getAppMode() === 'anime' ? 'ACTIVE ✓' : 'SELECT'}</span>
              </button>
            </div>
          </article>

          <article class="setting-list">
            <div>
              <div>
                <span><b>⚡</b> Daily Pending Task Reminder</span>
                <small style="display:block; font-size:11px; color:#8ba2bd; margin-top:2px;">Automated alert from support.dailygrind@gmail.com if no tasks are ticked by 8:00 PM</small>
              </div>
              <button class="history-jump-btn" id="sendTestReminderBtn" type="button">Test Reminder ✉</button>
            </div>
            <div>
              <span><b>◒</b> Focus mode</span>
              <button class="toggle" type="button" aria-label="Focus mode disabled"><i></i></button>
            </div>
            <div>
              <span><b>◌</b> Week starts on Monday</span>
              <button class="toggle is-on" type="button" aria-label="Week starts on Monday"><i></i></button>
            </div>
            <div>
              <span><b>🎬</b> Grand Welcome Ceremony</span>
              <button class="history-jump-btn" id="replayWelcomeBtn" type="button">Replay Celebration ⚡</button>
            </div>
            <div>
              <span><b>✉</b> Need Help or Have Feedback?</span>
              <button class="history-jump-btn" type="button" data-page-action="support">Open Support Center →</button>
            </div>
          </article>

          <article class="danger-zone">
            <div>
              <h3>Your tracker data</h3>
              <p>Your progress is stored privately in this browser for this account.</p>
            </div>
            <button type="button" data-page-action="dashboard">Back to dashboard</button>
          </article>
        </div>`;
    }
    if (view === "support") {
      const profile = user();
      content = `
        <div class="support-layout">
          <article class="support-contact-card">
            <div class="support-creator-badge">
              <span class="support-creator-avatar">♨</span>
              <div class="support-creator-info">
                <h3>Daily Grind Creator Support</h3>
                <p>Official Developer Helpdesk</p>
              </div>
            </div>
            <p style="font-size:13px; color:#cbd7e7; margin:0; line-height:1.55;">
              Facing an issue with your quest, spotted a bug, or have an idea to sharpen this experience? You have direct access to the creator.
            </p>
            <div class="support-email-pill">
              <div>
                <small style="display:block; font-size:10px; color:#8ba2bd; font-family:'DM Mono', monospace;">SUPPORT EMAIL</small>
                <strong id="supportEmailAddress">support.dailygrind@gmail.com</strong>
              </div>
              <button class="support-copy-btn" id="copyEmailBtn" type="button">Copy 📋</button>
            </div>
            <a class="support-email-btn" href="mailto:support.dailygrind@gmail.com?subject=Daily%20Grind%20Tracker%20Support%20Request">
              ✉ Send Email Directly →
            </a>
          </article>

          <article class="support-form-card">
            <h2>Send Quick Message</h2>
            <p>Your message will be sent straight to the creator and logged in the system.</p>
            <form id="supportFeedbackForm">
              <label>Topic / Category
                <select id="supportCategory">
                  <option value="General Question">General Question</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Feature Idea">Feature Suggestion</option>
                  <option value="751 Quest Help">751-Day Quest Milestone Help</option>
                </select>
              </label>
              <label>Your Message
                <textarea id="supportMessage" required placeholder="Describe your question or feedback in detail..."></textarea>
              </label>
              <button class="primary-button" type="submit" style="width:100%; min-height:44px; margin-top:4px;">
                Submit Message <span>→</span>
              </button>
            </form>
          </article>

          <div class="support-faq-section">
            <div class="panel-heading" style="padding:0; margin-bottom:8px;">
              <h2>Frequently Asked Questions</h2>
            </div>
            <div class="support-faq-grid">
              <div class="support-faq-item">
                <h4><b>✦</b> How does the 751-Day Quest work?</h4>
                <p>Each day you mark grind tasks done increments your quest counter toward the ultimate 751-day discipline milestone.</p>
              </div>
              <div class="support-faq-item">
                <h4><b>🏆</b> How do daily celebration rewards work?</h4>
                <p>Completing 100% of tasks on any day triggers a golden trophy celebration, confetti burst, and a tailored motivational quote.</p>
              </div>
              <div class="support-faq-item">
                <h4><b>🔒</b> Is my progress saved securely?</h4>
                <p>Yes. Your account and history are isolated to your profile, protected by PBKDF2 cryptography, and safely saved in the server database.</p>
              </div>
              <div class="support-faq-item">
                <h4><b>⚡</b> What if I forget to tick my tasks today?</h4>
                <p>If no tasks are checked by 8:00 PM, an automated reminder is sent to your registered Gmail address from support.dailygrind@gmail.com to protect your streak and prevent the 5-day inactivity penalty.</p>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (view === "leaderboard") {
      const top10 = liveLeaderboardData.top10 || [];
      const allRanks = (liveLeaderboardData.allRanks && liveLeaderboardData.allRanks.length) ? liveLeaderboardData.allRanks : top10;
      const userRank = liveLeaderboardData.userRank;
      const totalUsers = liveLeaderboardData.totalUsers || allRanks.length || top10.length;
      const currentUser = auth.current();
      const isUserAuthed = !!currentUser;

      const rank1 = top10[0] || null;
      const rank2 = top10[1] || null;
      const rank3 = top10[2] || null;
      const ranks4to10 = top10.slice(3, 10);

      let userBannerHtml = "";
      if (isUserAuthed) {
        if (userRank) {
          const r = userRank.rank;
          const userTrophies = userRank.trophies || 0;
          let rankPillClass = "rank-pill-top10";
          let badgeIcon = "🔥";
          let rankMessage = "";

          if (r === 1) {
            rankPillClass = "rank-pill-gold";
            badgeIcon = "👑";
            rankMessage = `You are leading the world at <strong>Rank #1</strong>! Absolute Champion!`;
          } else if (r <= 3) {
            rankPillClass = "rank-pill-podium";
            badgeIcon = "🥈";
            rankMessage = `You are on the Arena Podium at <strong>Rank #${r}</strong>! Push for the Crown!`;
          } else if (r <= 10) {
            rankPillClass = "rank-pill-top10";
            badgeIcon = "🔥";
            const diff = (top10[r - 2] ? (top10[r - 2].trophies - userTrophies) : 1);
            rankMessage = `You are <strong>Rank #${r}</strong> in the Top 10! Only ${Math.max(1, diff)} more ${diff === 1 ? 'trophy' : 'trophies'} to overtake #${r - 1}!`;
          } else {
            rankPillClass = "rank-pill-grinder";
            badgeIcon = "⚡";
            const tenthTrophies = top10[9] ? top10[9].trophies : 0;
            const needed = Math.max(1, (tenthTrophies - userTrophies) + 1);
            rankMessage = `You are <strong>Rank #${r}</strong> of ${totalUsers}. Need <strong>${needed}</strong> more ${needed === 1 ? 'trophy' : 'trophies'} to enter Top 10!`;
          }

          userBannerHtml = `
            <div class="user-live-rank-card ${rankPillClass}">
              <div class="user-rank-left">
                <span class="user-rank-badge-icon">${badgeIcon}</span>
                <div>
                  <div class="user-rank-title-row">
                    <span class="user-rank-number">RANK #${r}</span>
                    <span class="user-rank-tag">YOUR LIVE STANDING</span>
                  </div>
                  <p class="user-rank-desc">${rankMessage}</p>
                </div>
              </div>
              <div class="user-rank-right">
                <div class="user-rank-trophy-box">
                  <strong>${userTrophies}</strong>
                  <small>TROPHIES</small>
                </div>
                <button class="primary-button user-rank-grind-btn" id="lbGrindNowBtn" data-page-action="quiz" type="button">Earn Trophies <span>⚡</span></button>
              </div>
            </div>`;
        } else {
          userBannerHtml = `
            <div class="user-live-rank-card rank-pill-grinder">
              <div class="user-rank-left">
                <span class="user-rank-badge-icon">⚡</span>
                <div>
                  <span class="user-rank-number">CALCULATING RANK...</span>
                  <p class="user-rank-desc">Complete daily tasks or play the Skill Arena to earn trophies and lock in your global rank!</p>
                </div>
              </div>
              <div class="user-rank-right">
                <button class="primary-button user-rank-grind-btn" id="lbGrindNowBtn" data-page-action="quiz" type="button">Earn Trophies <span>⚡</span></button>
              </div>
            </div>`;
        }
      } else {
        userBannerHtml = "";
      }

      function renderPodiumSlot(user, rankNum, modifier) {
        if (!user) {
          return `
            <div class="podium-card podium-${modifier} is-empty">
              <div class="podium-rank-crown">${rankNum === 1 ? '👑' : (rankNum === 2 ? '🥈' : '🥉')}</div>
              <div class="podium-avatar">?</div>
              <h3 class="podium-name">Empty Spot</h3>
              <p class="podium-email">Be the first!</p>
              <div class="podium-trophies">0 <span>🏆</span></div>
              <div class="podium-pedestal"><span class="podium-pedestal-num">#${rankNum}</span></div>
            </div>`;
        }
        const isCurrent = user.isCurrentUser;
        const initial = (user.name || "G").charAt(0).toUpperCase();
        const charHtml = user.equippedCharacter ? renderAnimeArtworkSvg(user.equippedCharacter.itemId, 46) : initial;
        const auraCls = user.equippedAura ? `has-aura-${user.equippedAura}` : "";
        return `
          <div class="podium-card podium-${modifier} ${isCurrent ? 'is-self' : ''} ${auraCls}">
            <div class="podium-rank-crown">${rankNum === 1 ? '👑' : (rankNum === 2 ? '🥈' : '🥉')}</div>
            <div class="podium-avatar ${auraCls}">${charHtml}</div>
            <h3 class="podium-name top3-shine-name rank-${rankNum}-shine">
              <span class="shine-text">${escapeHtml(user.name)}</span>
              ${isCurrent ? ' <span class="self-tag">(You)</span>' : ''}
              <span class="shine-sparkle">✨</span>
            </h3>
            ${user.equippedTitle ? `<span class="lb-custom-title-pill">✦ ${escapeHtml(user.equippedTitle)}</span>` : ''}
            <p class="podium-email">${user.emailMasked}</p>
            <div class="podium-trophies">${user.trophies} <span>🏆</span></div>
            <div class="podium-pedestal">
              <span class="podium-pedestal-num">#${rankNum}</span>
              <small class="podium-pedestal-lbl">${rankNum === 1 ? 'CHAMPION' : (rankNum === 2 ? 'RUNNER UP' : 'THIRD PLACE')}</small>
            </div>
          </div>`;
      }

      function renderLeaderboardRow(u) {
        const isSelf = u.isCurrentUser;
        const initial = (u.name || "G").charAt(0).toUpperCase();
        const todayStr = new Date().toISOString().slice(0, 10);
        const isActiveToday = u.lastActive === todayStr;
        const rankNum = Number(u.rank);
        const isTop3 = rankNum >= 1 && rankNum <= 3;
        const top3Class = isTop3 ? `top3-shine-name rank-${rankNum}-shine` : "";
        const rankRowClass = isTop3 ? `is-top-3 rank-row-${rankNum}` : "";
        const auraCls = u.equippedAura ? `has-aura-${u.equippedAura}` : "";
        const avatarInner = u.equippedCharacter ? renderAnimeArtworkSvg(u.equippedCharacter.itemId, 38) : initial;

        return `
          <div class="leaderboard-row ${isSelf ? 'is-self' : ''} ${rankRowClass} ${auraCls}">
            <div class="lb-rank-col">
              <span class="lb-rank-badge ${isTop3 ? `lb-rank-badge-top3 badge-rank-${rankNum}` : ''}">
                ${rankNum === 1 ? '👑 #1' : (rankNum === 2 ? '🥈 #2' : (rankNum === 3 ? '🥉 #3' : `#${u.rank}`))}
              </span>
            </div>
            <div class="lb-user-col">
              <div class="lb-avatar ${isTop3 ? `lb-avatar-top3 avatar-rank-${rankNum}` : ''} ${auraCls}">${avatarInner}</div>
              <div class="lb-user-info">
                <strong class="${top3Class}">
                  <span class="shine-text">${escapeHtml(u.name)}</span>
                  ${isSelf ? ' <em class="self-tag">(You)</em>' : ''}
                  ${isTop3 ? '<span class="shine-sparkle">✨</span>' : ''}
                </strong>
                <small>
                  ${u.equippedTitle ? `<span class="lb-custom-title-pill">✦ ${escapeHtml(u.equippedTitle)}</span> · ` : ''}
                  ${u.emailMasked}
                </small>
              </div>
            </div>
            <div class="lb-status-col">
              <span class="lb-status-pill" style="${isActiveToday ? 'background:rgba(34,197,94,0.15); color:#4ade80;' : ''}">${isActiveToday ? '● Active Today' : 'Disciplined Grinder'}</span>
            </div>
            <div class="lb-trophy-col">
              <span class="lb-trophy-val">${u.trophies}</span>
              <span class="lb-trophy-icon">🏆</span>
            </div>
          </div>`;
      }

      const q = (leaderboardSearchQuery || "").trim().toLowerCase();
      const sourceList = (leaderboardActiveTab === "all" || q) ? allRanks : ranks4to10;
      const filteredList = q
        ? allRanks.filter(u => (u.name || "").toLowerCase().includes(q) || (u.emailMasked || "").toLowerCase().includes(q) || String(u.rank) === q.replace("#", ""))
        : sourceList;

      let listRowsHtml = "";
      if (filteredList.length === 0) {
        listRowsHtml = `<div class="empty-state" style="padding:32px; text-align:center;">No competitors found matching "${escapeHtml(q)}".</div>`;
      } else {
        listRowsHtml = filteredList.map(renderLeaderboardRow).join("");
      }

      const isShowingTop10Tab = leaderboardActiveTab === "top10" && !q;

      content = `
        <div class="leaderboard-view-wrap">
          <div class="arena-live-bar">
            <div class="live-status-chip">
              <span class="live-dot is-connected" id="leaderboardLiveDot"></span>
              <span class="live-status-label" id="leaderboardLiveStatusText">LIVE SYNC ACTIVE</span>
            </div>
            <div class="arena-stats-pills">
              <span class="arena-pill"><strong>${totalUsers}</strong> Registered Grinders</span>
              <span class="arena-pill"><strong>Global #1 to #${totalUsers}</strong></span>
              <button class="arena-refresh-btn" id="lbRefreshBtn" type="button" title="Refresh Live Data">↻ Sync</button>
            </div>
          </div>

          <div class="leaderboard-live-ticker" id="leaderboardLiveTicker" hidden></div>

          ${userBannerHtml}

          <div class="lb-tabs-container">
            <div class="lb-tabs-nav">
              <button class="lb-tab-btn ${isShowingTop10Tab ? 'is-active' : ''}" id="lbTabTop10" type="button">🏆 Top 10 Arena</button>
              <button class="lb-tab-btn ${!isShowingTop10Tab ? 'is-active' : ''}" id="lbTabAll" type="button">👥 All Grinders (${totalUsers})</button>
            </div>
            <div class="lb-search-box">
              <span class="lb-search-icon">🔍</span>
              <input type="text" class="lb-search-input" id="lbSearchInput" placeholder="Search grinder name or #rank..." value="${escapeHtml(leaderboardSearchQuery)}" />
            </div>
          </div>

          ${isShowingTop10Tab ? `
            <div class="podium-section">
              <h2 class="podium-section-title">🏆 ARENA PODIUM · TOP 3 CHAMPIONS</h2>
              <div class="podium-container">
                ${renderPodiumSlot(rank2, 2, 'second')}
                ${renderPodiumSlot(rank1, 1, 'first')}
                ${renderPodiumSlot(rank3, 3, 'third')}
              </div>
            </div>

            <div class="leaderboard-table-panel">
              <div class="lb-panel-header">
                <h3>⚔️ Ranks #4 to #10 · Top Contenders</h3>
                <span>Updated Live by Trophies</span>
              </div>
              <div class="leaderboard-list">
                ${listRowsHtml}
              </div>
            </div>
          ` : `
            <div class="leaderboard-table-panel">
              <div class="lb-panel-header">
                <h3>⚔️ All Registered Grinders (#1 to #${totalUsers}) · Official Ranks</h3>
                <span>Every user has a confirmed permanent rank</span>
              </div>
              <div class="leaderboard-list">
                ${listRowsHtml}
              </div>
            </div>
          `}
        </div>
      `;
    }

    if (view === "admin") {
      const storedPin = localStorage.getItem("dgt_admin_pin") || "";
      const isPinValid = storedPin === "grind751" || storedPin === "admin2026";

      if (!adminState.unlocked && !isPinValid) {
        content = `
          <div class="admin-view-wrap">
            <div class="admin-lock-card">
              <div class="admin-lock-icon">🔒</div>
              <h2>Owner Admin Command Center</h2>
              <p style="color:#94a3b8; font-size:13px; margin: 8px 0 20px; line-height:1.5;">
                Restricted access for Daily Grind Tracker creator & administrators. Enter your Master Owner PIN to manage registered grinders, active sessions, and access bans:
              </p>
              <form id="adminUnlockForm">
                <div class="password-input-wrap" style="margin-bottom:12px;">
                  <input type="password" class="admin-pin-field" id="adminPinInput" placeholder="ENTER MASTER PIN" autofocus autocomplete="off" style="margin-bottom:0;" />
                  <button type="button" class="password-toggle-btn" aria-label="Show/Hide PIN" title="Show/Hide PIN">👁️</button>
                </div>
                <div id="adminPinError" style="color:#ef4444; font-size:12px; margin-bottom:12px;" hidden>Invalid PIN. Access denied.</div>
                <button class="primary-button" style="width:100%;" type="submit">Unlock Command Center 🛡️</button>
              </form>
              <div style="margin-top:16px; font-size:11px; color:#64748b;">
                🔒 Confidential Owner Portal · Authorized Access Only
              </div>
            </div>
          </div>
        `;
      } else {
        adminState.unlocked = true;
        if (!adminState.users || adminState.users.length === 0) {
          fetchAdminUsers();
        }

        const users = adminState.users || [];
        const messages = adminState.messages || [];
        const q = (adminState.searchQuery || "").trim().toLowerCase();

        const baseUsers = adminState.activeTab === "banned"
          ? users.filter(u => u.isBanned)
          : users;

        const filtered = q
          ? baseUsers.filter(u => (u.name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q))
          : baseUsers;

        const rowsHtml = filtered.length === 0
          ? `<tr><td colspan="7" style="text-align:center; padding:32px; color:#64748b;">${adminState.activeTab === 'banned' ? '🎉 No accounts are currently banned.' : 'No registered users match your search.'}</td></tr>`
          : filtered.map(u => {
              const initial = (u.name || "G").charAt(0).toUpperCase();
              const joinDate = u.createdAt ? new Date(u.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "N/A";
              const lastActive = u.lastActiveDate || "Never";
              let statusBadge = "";
              let actionBtn = "";

              if (u.isBanned) {
                statusBadge = `<span class="badge-banned" style="background:rgba(239,68,68,0.2); color:#f87171; border:1px solid rgba(239,68,68,0.4);">🔴 BANNED</span>`;
                actionBtn = `<button class="btn-unban-action" data-ban-email="${escapeHtml(u.email)}" data-ban-action="unban" type="button" style="background:#22c55e; color:#040810; font-weight:700; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; display:inline-flex; align-items:center; gap:4px; box-shadow:0 0 10px rgba(34,197,94,0.35);" title="Restore access and unban this user">✅ Unban User</button>`;
              } else if (u.isActiveToday) {
                statusBadge = `<span class="badge-active-today">🟢 Active Today</span>`;
                actionBtn = `<button class="btn-ban-action" data-ban-email="${escapeHtml(u.email)}" data-ban-action="ban" type="button">🚫 Ban User</button>`;
              } else {
                statusBadge = `<span class="badge-offline">⚪ Offline</span>`;
                actionBtn = `<button class="btn-ban-action" data-ban-email="${escapeHtml(u.email)}" data-ban-action="ban" type="button">🚫 Ban User</button>`;
              }

              return `
                <tr style="${u.isBanned ? 'background:rgba(239,68,68,0.06);' : ''}">
                  <td>
                    <div class="admin-user-cell">
                      <div class="admin-avatar" style="${u.isBanned ? 'border:1px solid #ef4444;' : ''}">${initial}</div>
                      <strong>${escapeHtml(u.name)}</strong>
                    </div>
                  </td>
                  <td><span class="admin-email-tag">${escapeHtml(u.email)}</span></td>
                  <td>${joinDate}</td>
                  <td>${lastActive}</td>
                  <td>${statusBadge}</td>
                  <td><strong style="color:#ffc107;">${u.trophies || 0} 🏆</strong></td>
                  <td>
                    <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                      ${actionBtn}
                      <button class="btn-reset-data-action" data-reset-email="${escapeHtml(u.email)}" data-user-name="${escapeHtml(u.name)}" type="button" style="background:rgba(239,68,68,0.18); color:#fca5a5; border:1px solid rgba(239,68,68,0.4); padding:6px 10px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer; display:inline-flex; align-items:center; gap:4px; transition:all 0.15s;" title="Delete all tasks, rewards, and reset trophies to 0">🗑️ Reset Data</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join("");

        const messagesHtml = messages.length === 0
          ? `<div style="text-align:center; padding:48px 20px; color:#64748b;">
              <span style="font-size:36px; display:block; margin-bottom:12px;">📭</span>
              <strong style="font-size:15px; color:#cbd5e1; display:block;">No messages received yet</strong>
              <p style="font-size:13px; margin:6px 0 0;">When grinders send a message from the Support & Help section, it will immediately appear right here.</p>
            </div>`
          : messages.map(msg => {
              const initial = (msg.name || "G").charAt(0).toUpperCase();
              const dateStr = msg.createdAt ? new Date(msg.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "Recent";
              return `
                <article class="admin-message-card" style="background:rgba(15,23,42,0.6); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:18px 20px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                      <div class="admin-avatar" style="width:38px; height:38px; font-size:15px;">${initial}</div>
                      <div>
                        <strong style="color:#f8fafc; font-size:15px;">${escapeHtml(msg.name || "Grinder")}</strong>
                        <span class="admin-email-tag" style="margin-left:8px; font-size:12px;">${escapeHtml(msg.email)}</span>
                      </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                      <span class="badge-active-today" style="background:rgba(96,165,250,0.15); color:#60a5fa; border-color:rgba(96,165,250,0.3); font-size:11px;">🏷️ ${escapeHtml(msg.category || "General")}</span>
                      <small style="color:#94a3b8; font-family:'DM Mono', monospace; font-size:11px;">${dateStr}</small>
                    </div>
                  </div>
                  <div style="background:rgba(2,6,23,0.5); border-left:3px solid #38bdf8; padding:14px 18px; border-radius:0 8px 8px 0; color:#e2e8f0; font-size:13.5px; line-height:1.65; white-space:pre-wrap;">${escapeHtml(msg.message)}</div>
                  <div style="display:flex; justify-content:flex-end; margin-top:12px;">
                    <a href="mailto:${encodeURIComponent(msg.email)}?subject=Regarding%20your%20Daily%20Grind%20Tracker%20ticket:%20${encodeURIComponent(msg.category || 'Support')}" class="primary-button" style="padding:7px 16px; font-size:12px; display:inline-flex; align-items:center; gap:6px;">
                      ✉ Reply to Grinder via Gmail →
                    </a>
                  </div>
                </article>
              `;
            }).join("");

        content = `
          <div class="admin-view-wrap">
            <div class="admin-banner">
              <div class="admin-banner-left">
                <div class="admin-banner-shield">🛡️</div>
                <div>
                  <h2 class="admin-banner-title">OWNER COMMAND CENTER</h2>
                  <p class="admin-banner-subtitle">Real-time user directory, live user messages inbox, and ban/unban management.</p>
                </div>
              </div>
              <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <button class="arena-refresh-btn" id="adminQuickUnbanBtn" type="button" style="background:rgba(34,197,94,0.18); color:#4ade80; border:1px solid rgba(34,197,94,0.4); font-weight:700; cursor:pointer;" title="Unban any user immediately by their Gmail address">🔓 Quick Unban by Email</button>
                <button class="arena-refresh-btn" id="adminRefreshBtn" type="button">↻ Refresh Directory</button>
                <button class="btn-admin-logout" id="adminLogoutBtn" type="button">🚪 Logout Admin</button>
              </div>
            </div>

            <div class="admin-stats-grid" style="grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));">
              <div class="admin-stat-card">
                <div class="admin-stat-icon stat-icon-users">👥</div>
                <div>
                  <div class="admin-stat-val">${adminState.totalUsers}</div>
                  <div class="admin-stat-lbl">Registered Grinders</div>
                </div>
              </div>
              <div class="admin-stat-card">
                <div class="admin-stat-icon stat-icon-active">🟢</div>
                <div>
                  <div class="admin-stat-val">${adminState.activeToday}</div>
                  <div class="admin-stat-lbl">Active Today</div>
                </div>
              </div>
              <div class="admin-stat-card" id="adminStatBannedCard" style="cursor:pointer;" title="Click to filter banned users">
                <div class="admin-stat-icon stat-icon-banned">🚫</div>
                <div>
                  <div class="admin-stat-val">${adminState.bannedCount}</div>
                  <div class="admin-stat-lbl">Banned Users ↗</div>
                </div>
              </div>
              <div class="admin-stat-card">
                <div class="admin-stat-icon" style="background:rgba(96,165,250,0.15); border:1px solid rgba(96,165,250,0.3); color:#60a5fa;">📬</div>
                <div>
                  <div class="admin-stat-val">${messages.length}</div>
                  <div class="admin-stat-lbl">Support Messages</div>
                </div>
              </div>
            </div>

            <!-- Admin Nav Tabs -->
            <div style="display:flex; gap:10px; margin-bottom:16px; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:12px; flex-wrap:wrap;">
              <button class="leaderboard-tab-btn ${adminState.activeTab === 'users' ? 'is-active' : ''}" id="adminTabUsers" type="button">
                👥 All Accounts (${users.length})
              </button>
              <button class="leaderboard-tab-btn ${adminState.activeTab === 'banned' ? 'is-active' : ''}" id="adminTabBanned" type="button" style="color:${adminState.bannedCount > 0 ? '#f87171' : 'inherit'};">
                🚫 Banned Accounts (${adminState.bannedCount})
              </button>
              <button class="leaderboard-tab-btn ${adminState.activeTab === 'messages' ? 'is-active' : ''}" id="adminTabMessages" type="button">
                📬 User Support Messages (${messages.length})
              </button>
            </div>

            ${(adminState.activeTab === 'users' || adminState.activeTab === 'banned') ? `
              <div class="admin-table-panel">
                <div class="admin-table-header">
                  <div class="admin-table-title">
                    <span>${adminState.activeTab === 'banned' ? '🚫' : '📋'}</span>
                    <strong>${adminState.activeTab === 'banned' ? `Banned Accounts Directory (${filtered.length} Banned)` : `Registered Accounts Directory (${filtered.length} Users)`}</strong>
                  </div>
                  <input type="search" class="admin-search-input" id="adminSearchInput" placeholder="Search by name or email..." value="${escapeHtml(adminState.searchQuery || '')}" />
                </div>
                <div class="admin-table-wrapper">
                  <table class="admin-users-table">
                    <thead>
                      <tr>
                        <th>Grinder Name</th>
                        <th>Gmail Address</th>
                        <th>Joined Date</th>
                        <th>Last Active</th>
                        <th>Live Status</th>
                        <th>Trophies</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rowsHtml}
                    </tbody>
                  </table>
                </div>
              </div>
            ` : `
              <div class="admin-table-panel">
                <div class="admin-table-header">
                  <div class="admin-table-title">
                    <span>📬</span>
                    <strong>Support & Feedback Messages Inbox (${messages.length})</strong>
                  </div>
                  <button class="arena-refresh-btn" id="adminRefreshMessagesBtn" type="button">↻ Reload Messages</button>
                </div>
                <div style="padding:16px; display:grid; gap:14px;">
                  ${messagesHtml}
                </div>
              </div>
            `}
          </div>
        `;
      }
    }

    secondary.innerHTML = `<header class="view-header"><span class="view-icon">${icon}</span><div><p class="eyebrow">DAILY GRIND TRACKER</p><h1>${title}</h1><p>${subtitle}</p></div><button class="view-back" type="button" data-page-action="dashboard">⌂ Dashboard</button></header>${content}`;
    if ((view === "inventory" || view === "vault") && window.startMysteryCountdown) window.startMysteryCountdown();
    secondary.querySelectorAll("[data-page-task]").forEach((button) => button.addEventListener("click", () => toggleTask(Number(button.dataset.pageTask))));
    secondary.querySelectorAll("[data-page-action]").forEach((button) => button.addEventListener("click", () => {
      const action = button.dataset.pageAction;
      if (action === "dashboard") { navigate("dashboard"); return; }
      if (action === "support") { navigate("support"); return; }
      if (action === "quiz") { navigate("quiz"); return; }
      if (action === "vault" || action === "inventory") { navigate("inventory"); return; }
      if (action === "shop") { navigate("shop"); return; }
      if (action === "leaderboard") { navigate("leaderboard"); return; }
      if (action === "admin") { navigate("admin"); return; }
      configureCapture(action);
    }));

    // Settings: Profile Edit & Avatar Upload
    const editProfileToggleBtn = secondary.querySelector("#editProfileToggleBtn");
    const editProfilePanel = secondary.querySelector("#editProfileFormPanel");
    const cancelEditProfileBtn = secondary.querySelector("#cancelEditProfileBtn");
    const editProfileForm = secondary.querySelector("#editProfileForm");
    const avatarFileInput = secondary.querySelector("#avatarFileInput");
    const settingsAvatarPreview = secondary.querySelector("#settingsAvatarPreview");
    const removeAvatarBtn = secondary.querySelector("#removeAvatarBtn");
    const editNameInput = secondary.querySelector("#editNameInput");
    const editProfileStatus = secondary.querySelector("#editProfileStatus");
    const saveProfileBtn = secondary.querySelector("#saveProfileBtn");

    let stagedAvatarUrl = (user() && user().avatarUrl) || "";

    if (editProfileToggleBtn && editProfilePanel) {
      editProfileToggleBtn.addEventListener("click", () => {
        const isHidden = editProfilePanel.style.display === "none";
        editProfilePanel.style.display = isHidden ? "block" : "none";
        editProfileToggleBtn.textContent = isHidden ? "✕ Close Editor" : "✏️ Edit Profile";
        if (isHidden && editNameInput) {
          editNameInput.focus();
        }
      });
    }

    if (cancelEditProfileBtn && editProfilePanel) {
      cancelEditProfileBtn.addEventListener("click", () => {
        editProfilePanel.style.display = "none";
        if (editProfileToggleBtn) editProfileToggleBtn.textContent = "✏️ Edit Profile";
        stagedAvatarUrl = (user() && user().avatarUrl) || "";
        if (settingsAvatarPreview) {
          if (stagedAvatarUrl) {
            settingsAvatarPreview.innerHTML = `<img src="${escapeHtml(stagedAvatarUrl)}" alt="${escapeHtml(user().name)}" class="avatar-img" />`;
          } else {
            settingsAvatarPreview.textContent = initials(user() ? user().name : "Grinder");
          }
        }
      });
    }

    if (avatarFileInput) {
      avatarFileInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          showToast("Please select an image file (PNG, JPG, WEBP, etc.)");
          return;
        }
        if (file.size > 8 * 1024 * 1024) {
          showToast("Image size is too large. Please select an image under 8MB.");
          return;
        }

        const reader = new FileReader();
        reader.onload = (loadEvt) => {
          const rawDataUrl = loadEvt.target.result;
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            const maxDim = 256;
            let width = img.width;
            let height = img.height;
            if (width > height) {
              if (width > maxDim) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              }
            } else {
              if (height > maxDim) {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            stagedAvatarUrl = canvas.toDataURL("image/jpeg", 0.85);

            if (settingsAvatarPreview) {
              settingsAvatarPreview.innerHTML = `<img src="${stagedAvatarUrl}" alt="Avatar Preview" class="avatar-img" />`;
            }
            if (removeAvatarBtn) removeAvatarBtn.style.display = "inline-flex";
            if (editProfilePanel && editProfilePanel.style.display === "none") {
              editProfilePanel.style.display = "block";
              if (editProfileToggleBtn) editProfileToggleBtn.textContent = "✕ Close Editor";
            }
            showToast("Photo selected! Click 'Save Changes' to update profile.");
          };
          img.src = rawDataUrl;
        };
        reader.readAsDataURL(file);
      });
    }

    if (removeAvatarBtn) {
      removeAvatarBtn.addEventListener("click", () => {
        stagedAvatarUrl = "";
        if (settingsAvatarPreview) {
          const curName = editNameInput ? editNameInput.value.trim() : (user() ? user().name : "Grinder");
          settingsAvatarPreview.textContent = initials(curName);
        }
        removeAvatarBtn.style.display = "none";
        showToast("Photo removed. Click 'Save Changes' to confirm.");
      });
    }

    if (editProfileForm) {
      editProfileForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const newName = (editNameInput ? editNameInput.value : "").trim();
        if (newName.length < 2) {
          showToast("Name must be at least 2 characters long.");
          return;
        }
        if (saveProfileBtn) {
          saveProfileBtn.disabled = true;
          saveProfileBtn.textContent = "Saving...";
        }
        if (editProfileStatus) {
          editProfileStatus.textContent = "Updating your profile...";
          editProfileStatus.style.color = "#60a5fa";
          editProfileStatus.style.display = "block";
        }

        try {
          const updated = await auth.updateProfile({
            name: newName,
            avatarUrl: stagedAvatarUrl
          });
          applyProfile();
          const displayNameEl = secondary.querySelector("#profileDisplayName");
          if (displayNameEl) displayNameEl.textContent = updated.name;
          if (editProfileStatus) {
            editProfileStatus.textContent = "Profile updated successfully! ✨";
            editProfileStatus.style.color = "#10b981";
          }
          showToast("Profile updated successfully! ✨");
          setTimeout(() => {
            if (editProfilePanel) editProfilePanel.style.display = "none";
            if (editProfileToggleBtn) editProfileToggleBtn.textContent = "✏️ Edit Profile";
            if (editProfileStatus) editProfileStatus.style.display = "none";
          }, 800);
        } catch (err) {
          if (editProfileStatus) {
            editProfileStatus.textContent = err.message || "Failed to update profile.";
            editProfileStatus.style.color = "#ef4444";
          }
          showToast(err.message || "Failed to update profile.");
        } finally {
          if (saveProfileBtn) {
            saveProfileBtn.disabled = false;
            saveProfileBtn.textContent = "Save Changes ✓";
          }
        }
      });
    }

    // Share Your Journey Handlers
    const shareWhatsappBtn = secondary.querySelector("#shareWhatsappBtn");
    if (shareWhatsappBtn) {
      shareWhatsappBtn.addEventListener("click", () => {
        const msg = generateShareJourneyMessage();
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");
      });
    }

    const shareCopyBtn = secondary.querySelector("#shareCopyBtn");
    if (shareCopyBtn) {
      shareCopyBtn.addEventListener("click", async () => {
        const msg = generateShareJourneyMessage();
        try {
          await navigator.clipboard.writeText(msg);
          showToast("📋 Invite message & link copied to clipboard! Share it with friends.");
        } catch {
          const ta = document.createElement("textarea");
          ta.value = msg;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showToast("📋 Invite message & link copied to clipboard!");
        }
      });
    }

    const shareNativeBtn = secondary.querySelector("#shareNativeBtn");
    if (shareNativeBtn) {
      if (typeof navigator !== "undefined" && navigator.share) {
        shareNativeBtn.addEventListener("click", async () => {
          const msg = generateShareJourneyMessage();
          const origin = window.location.origin || "";
          const pathname = (window.location.pathname || "").replace(/index\.html$/, "").replace(/\/$/, "");
          const joinUrl = `${origin}${pathname}/register.html`;
          try {
            await navigator.share({
              title: "Join me on Daily Grind Tracker",
              text: msg,
              url: joinUrl
            });
          } catch {
            // ignore user cancel/dismiss
          }
        });
      } else {
        shareNativeBtn.style.display = "none";
      }
    }

    const themeButtons = secondary.querySelectorAll("[data-set-theme]");
    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.setTheme;
        applyMode(mode, true);
      });
    });

    const settingsModeBtn = secondary.querySelector("#settingsModeToggle");
    if (settingsModeBtn) {
      settingsModeBtn.addEventListener("click", () => {
        const cur = getAppMode();
        let nextMode = "classic";
        if (cur === "basic") nextMode = "classic";
        else if (cur === "classic") nextMode = "anime";
        else nextMode = "basic";
        applyMode(nextMode, true);
      });
    }

    const replayWelcomeBtn = secondary.querySelector("#replayWelcomeBtn");
    if (replayWelcomeBtn) {
      replayWelcomeBtn.addEventListener("click", () => {
        showGrandWelcome(user().name);
      });
    }
    const sendTestReminderBtn = secondary.querySelector("#sendTestReminderBtn");
    if (sendTestReminderBtn) {
      sendTestReminderBtn.addEventListener("click", async () => {
        const token = auth.getToken();
        sendTestReminderBtn.disabled = true;
        sendTestReminderBtn.textContent = "Sending...";
        try {
          const res = await fetch("/api/reminders/send-test", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            }
          });
          const data = await res.json();
          if (res.ok && data.success) {
            showToast(`⚡ Reminder sent to ${user().email}!`);
          } else {
            showToast(data.error || "Failed to trigger reminder.");
          }
        } catch {
          showToast("Unable to reach server to test reminder.");
        } finally {
          sendTestReminderBtn.disabled = false;
          sendTestReminderBtn.textContent = "Test Reminder ✉";
        }
      });
    }
    secondary.querySelectorAll(".toggle").forEach((button) => button.addEventListener("click", () => { button.classList.toggle("is-on"); button.setAttribute("aria-label", button.classList.contains("is-on") ? "Setting enabled" : "Setting disabled"); showToast(button.classList.contains("is-on") ? "Setting turned on." : "Setting turned off."); }));
    secondary.querySelectorAll("[data-jump-date]").forEach((button) => button.addEventListener("click", () => {
      const targetDate = button.dataset.jumpDate;
      setDate(targetDate);
      navigate("dashboard");
      showToast(`Showing ${formatDate(targetDate)}.`);
    }));
    const copyBtn = secondary.querySelector("#copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText("support.dailygrind@gmail.com");
          showToast("Copied to clipboard: support.dailygrind@gmail.com");
        } catch {
          showToast("Email: support.dailygrind@gmail.com");
        }
      });
    }
    const feedbackForm = secondary.querySelector("#supportFeedbackForm");
    if (feedbackForm) {
      feedbackForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const category = secondary.querySelector("#supportCategory").value;
        const message = secondary.querySelector("#supportMessage").value.trim();
        if (!message) return;
        const profile = user();
        try {
          if (window.location.protocol.startsWith("http")) {
            await fetch("/api/support/feedback", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email: profile.email, name: profile.name, category, message })
            });
            if (adminState.unlocked) {
              fetchAdminUsers();
            }
          }
        } catch {}
        feedbackForm.reset();
        showToast("Message sent to Admin! Creator has received your message in Admin Center.");
      });
    }
    if (view === "quiz") {
      // Confetti helper
      function triggerQuizConfetti(canvas) {
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const width = canvas.width = canvas.offsetWidth;
        const height = canvas.height = canvas.offsetHeight;
        const particles = [];
        const colors = ["#ffc107", "#2dd4bf", "#10b981", "#f59e0b", "#ffffff", "#38bdf8"];
        for (let i = 0; i < 60; i++) {
          particles.push({
            x: width / 2 + (Math.random() - 0.5) * 60,
            y: height / 2 + (Math.random() - 0.5) * 30,
            vx: (Math.random() - 0.5) * 12,
            vy: -Math.random() * 8 - 4,
            size: Math.random() * 7 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            vRot: (Math.random() - 0.5) * 15,
            alpha: 1
          });
        }
        let frame = 0;
        function renderConfetti() {
          ctx.clearRect(0, 0, width, height);
          let alive = false;
          particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.35; // gravity
            p.rotation += p.vRot;
            p.alpha -= 0.015;
            if (p.alpha > 0) {
              alive = true;
              ctx.save();
              ctx.globalAlpha = Math.max(0, p.alpha);
              ctx.translate(p.x, p.y);
              ctx.rotate((p.rotation * Math.PI) / 180);
              ctx.fillStyle = p.color;
              ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.4);
              ctx.restore();
            }
          });
          if (alive && frame < 90) {
            frame++;
            requestAnimationFrame(renderConfetti);
          } else {
            ctx.clearRect(0, 0, width, height);
          }
        }
        requestAnimationFrame(renderConfetti);
      }

      // 1. Lobby Domain, Topic & Level Selectors
      secondary.querySelectorAll(".quiz-domain-card").forEach((card) => {
        card.addEventListener("click", () => {
          const domKey = card.dataset.domain;
          if (domKey && domKey !== quizSelectedDomain) {
            quizSelectedDomain = domKey;
            if (typeof DailyGrindQuiz !== "undefined") {
              const d = DailyGrindQuiz.getDomains()[domKey];
              if (d && d.topics && d.topics.length > 0) {
                quizSelectedTopic = d.topics[0].id;
              }
            }
            renderSecondaryView("quiz");
          }
        });
      });

      secondary.querySelectorAll(".quiz-topic-card").forEach((card) => {
        card.addEventListener("click", () => {
          quizSelectedTopic = card.dataset.topic;
          secondary.querySelectorAll(".quiz-topic-card").forEach(c => c.classList.toggle("is-selected", c.dataset.topic === quizSelectedTopic));
          updateLobbySummary();
        });
      });

      secondary.querySelectorAll(".quiz-level-card").forEach((card) => {
        card.addEventListener("click", () => {
          const lvl = card.dataset.level || "beginner";
          if (isDomainModeLockedToday(quizSelectedDomain, lvl)) {
            showToast(`🔒 You already conquered ${lvl.toUpperCase()} mode in this domain today! Unlocks tomorrow at midnight.`);
            return;
          }
          quizSelectedLevel = lvl;
          secondary.querySelectorAll(".quiz-level-card").forEach(c => c.classList.toggle("is-selected", c.dataset.level === quizSelectedLevel && !isDomainModeLockedToday(quizSelectedDomain, c.dataset.level)));
          updateLobbySummary();
        });
      });

      function updateLobbySummary() {
        const sumEl = secondary.querySelector("#quizSelectedSummary");
        if (sumEl && typeof DailyGrindQuiz !== "undefined") {
          const domains = DailyGrindQuiz.getDomains();
          const curDomain = domains[quizSelectedDomain] || domains.core || domains.programming;
          const curTopic = (curDomain.topics || []).find(t => t.id === quizSelectedTopic) || (curDomain.topics && curDomain.topics[0]);
          const durationDisplay = quizSelectedLevel === "advanced" ? "40 Mins" : "20 Mins";
          if (curTopic) {
            sumEl.textContent = `${curTopic.icon} ${curTopic.name} · ${quizSelectedLevel.toUpperCase()} (${durationDisplay} Timer)`;
          }
        }
      }

      // Midnight countdown timer (when 3/3 daily limit reached)
      const countdownEl = secondary.querySelector("#quizMidnightCountdown");
      if (countdownEl) {
        function updateMidnightCountdown() {
          const now = new Date();
          const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
          const diff = Math.max(0, midnight.getTime() - now.getTime());
          const hrs = Math.floor(diff / (1000 * 60 * 60));
          const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const secs = Math.floor((diff % (1000 * 60)) / 1000);
          if (countdownEl) {
            countdownEl.textContent = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
          }
        }
        updateMidnightCountdown();
        const midTimer = setInterval(() => {
          if (!document.body.contains(countdownEl)) {
            clearInterval(midTimer);
            return;
          }
          updateMidnightCountdown();
        }, 1000);
      }

      // Review past session scorecard
      secondary.querySelectorAll(".view-session-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sIdx = Number(btn.dataset.sessionIdx);
          const usage = getDailyQuizUsage();
          if (usage && usage.sessions && usage.sessions[sIdx]) {
            activeQuizReport = usage.sessions[sIdx].report;
            renderSecondaryView("quiz");
          }
        });
      });

      const startBtn = secondary.querySelector("#startQuizBtn");
      if (startBtn) {
        startBtn.addEventListener("click", () => {
          const usage = getDailyQuizUsage();
          if ((usage.count || 0) >= 3) {
            showToast("🔒 Daily limit reached! Next 3 quizzes unlock tomorrow at midnight.");
            renderSecondaryView("quiz");
            return;
          }
          if (isDomainModeLockedToday(quizSelectedDomain, quizSelectedLevel)) {
            showToast(`🔒 ${quizSelectedLevel.toUpperCase()} mode in this domain was already played today! Please select an available mode.`);
            renderSecondaryView("quiz");
            return;
          }
          if (typeof DailyGrindQuiz !== "undefined") {
            trackerState.quizAnsweredIds = trackerState.quizAnsweredIds || [];
            DailyGrindQuiz.startSession(quizSelectedTopic, quizSelectedLevel, user().email, localDateKey(), trackerState.quizAnsweredIds, usage.count || 0);
            currentQuestionSelectedOption = null;
            activeQuizReport = null;
            renderSecondaryView("quiz");
          }
        });
      }

      function finishAndAwardQuiz() {
        if (typeof DailyGrindQuiz === "undefined") return;
        const sess = DailyGrindQuiz.getSession();
        if (!sess || sess.completed) return;
        activeQuizReport = DailyGrindQuiz.generateFinalReport();
        const earnedTrophies = activeQuizReport.trophies || 0;

        // Auto-deposit trophies to Vault if score >= 5 (+7 for 10/10, +3 for 5-9/10)
        if (earnedTrophies > 0) {
          trackerState.trophies = (Number(trackerState.trophies) || 0) + earnedTrophies;
        }

        // Record daily usage count, played domain modes, and session history
        const u = getDailyQuizUsage();
        u.count = (u.count || 0) + 1;
        u.sessions = u.sessions || [];
        u.playedDomainModes = u.playedDomainModes || {};
        const domKey = quizSelectedDomain || getDomainForTopic(activeQuizReport.topic);
        if (!u.playedDomainModes[domKey]) {
          u.playedDomainModes[domKey] = [];
        }
        if (!u.playedDomainModes[domKey].includes(activeQuizReport.level)) {
          u.playedDomainModes[domKey].push(activeQuizReport.level);
        }
        u.sessions.push({
          domain: domKey,
          topic: activeQuizReport.topic,
          topicTitle: activeQuizReport.topicTitle,
          level: activeQuizReport.level,
          score: activeQuizReport.score,
          percentage: activeQuizReport.percentage,
          trophies: earnedTrophies,
          report: activeQuizReport
        });

        trackerState.quizRewards = trackerState.quizRewards || [];
        trackerState.quizRewards.unshift({
          timestamp: Date.now(),
          date: localDateKey(),
          topic: activeQuizReport.topic,
          topicTitle: activeQuizReport.topicTitle,
          level: activeQuizReport.level,
          score: activeQuizReport.score,
          total: activeQuizReport.total,
          trophies: earnedTrophies,
          rankTitle: activeQuizReport.rankTitle
        });

        // Record answered question IDs so questions don't repeat daily
        trackerState.quizAnsweredIds = trackerState.quizAnsweredIds || [];
        activeQuizReport.review.forEach(r => {
          if (r.id && !trackerState.quizAnsweredIds.includes(r.id)) {
            trackerState.quizAnsweredIds.push(r.id);
          }
        });

        saveTrackerState();
        refreshMetrics();
        updateTrophyDisplay();

        renderSecondaryView("quiz");

        if (earnedTrophies > 0) {
          const confettiCanvas = secondary.querySelector("#quizConfettiCanvas");
          if (confettiCanvas) triggerQuizConfetti(confettiCanvas);
          showToast(`🏆 +${earnedTrophies} ${earnedTrophies === 1 ? 'Trophy' : 'Trophies'} added to your Inventory!`);
        }
      }

      // 2. Active Arena bindings (20-Minute or 40-Minute Overall Timer)
      const sess = (typeof DailyGrindQuiz !== "undefined") ? DailyGrindQuiz.getSession() : null;
      if (sess && sess.questions && sess.questions.length > 0 && !sess.completed) {
        DailyGrindQuiz.startOverallTimer(
          (secondsLeft) => {
            const timerEl = secondary.querySelector("#arenaTimerDisplay");
            if (!timerEl) return;
            const mins = Math.floor(secondsLeft / 60);
            const secs = secondsLeft % 60;
            timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
            timerEl.classList.toggle("timer-warning", secondsLeft <= 120 && secondsLeft > 30);
            timerEl.classList.toggle("timer-danger", secondsLeft <= 30);
          },
          () => {
            // Timer expired! Auto-record current answer and finish quiz
            DailyGrindQuiz.recordAnswer(sess.currentIndex, currentQuestionSelectedOption);
            showToast("⏱️ Arena combat timer expired! Submitting final results.");
            finishAndAwardQuiz();
          }
        );

        // Options selection
        secondary.querySelectorAll(".arena-option-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const optIdx = Number(btn.dataset.optIndex);
            currentQuestionSelectedOption = optIdx;
            secondary.querySelectorAll(".arena-option-btn").forEach(b => b.classList.toggle("is-selected", Number(b.dataset.optIndex) === optIdx));
            const subBtn = secondary.querySelector("#arenaSubmitBtn");
            if (subBtn) subBtn.disabled = false;
          });
        });

        // Submit button
        const submitBtn = secondary.querySelector("#arenaSubmitBtn");
        if (submitBtn) {
          submitBtn.addEventListener("click", () => {
            if (submitBtn.disabled) return;
            submitBtn.disabled = true;
            DailyGrindQuiz.recordAnswer(sess.currentIndex, currentQuestionSelectedOption);
            if (sess.currentIndex < sess.questions.length - 1) {
              sess.currentIndex++;
              currentQuestionSelectedOption = null;
              renderSecondaryView("quiz");
            } else {
              submitBtn.textContent = "Finalizing...";
              finishAndAwardQuiz();
            }
          });
        }
      }

      // 3. Scorecard & Action bindings
      if (activeQuizReport) {
        // Run animated number counter
        const scoreValEl = secondary.querySelector("#animatedScoreNum");
        const pctValEl = secondary.querySelector("#animatedPctNum");
        if (scoreValEl && pctValEl) {
          const targetS = activeQuizReport.score;
          const targetT = activeQuizReport.total;
          const targetP = activeQuizReport.percentage;
          const startT = performance.now();
          function animateNum(now) {
            const elapsed = now - startT;
            const progress = Math.min(1, elapsed / 1000);
            const ease = 1 - Math.pow(1 - progress, 3);
            scoreValEl.innerHTML = `${Math.round(ease * targetS)}<small>/${targetT}</small>`;
            pctValEl.textContent = `${Math.round(ease * targetP)}%`;
            if (progress < 1) requestAnimationFrame(animateNum);
          }
          requestAnimationFrame(animateNum);
        }

        // Close Quiz and Return to Dashboard
        const closeBtn = secondary.querySelector("#closeQuizBtn");
        if (closeBtn) {
          closeBtn.addEventListener("click", () => {
            activeQuizReport = null;
            currentQuestionSelectedOption = null;
            if (typeof DailyGrindQuiz !== "undefined") {
              DailyGrindQuiz.stopTimer();
              const s = DailyGrindQuiz.getSession();
              if (s) {
                s.questions = [];
                s.completed = true;
              }
            }
            navigate("dashboard");
          });
        }

        // Play Again / Select another domain
        const playAgainBtn = secondary.querySelector("#quizPlayAgainBtn");
        if (playAgainBtn) {
          playAgainBtn.addEventListener("click", () => {
            activeQuizReport = null;
            currentQuestionSelectedOption = null;
            if (typeof DailyGrindQuiz !== "undefined") {
              DailyGrindQuiz.stopTimer();
              const s = DailyGrindQuiz.getSession();
              if (s) {
                s.questions = [];
                s.completed = true;
              }
            }
            renderSecondaryView("quiz");
          });
        }

        const viewVaultBtn = secondary.querySelector("#quizViewVaultBtn");
        if (viewVaultBtn) {
          viewVaultBtn.addEventListener("click", () => {
            navigate("inventory");
          });
        }
      }
    }

    if (view === "leaderboard") {
      const refreshBtn = secondary.querySelector("#lbRefreshBtn");
      if (refreshBtn) {
        refreshBtn.addEventListener("click", () => {
          refreshBtn.textContent = "Syncing...";
          fetchLeaderboardData().then(() => {
            showToast("Leaderboard synced with live server.");
          });
        });
      }
      const grindBtn = secondary.querySelector("#lbGrindNowBtn");
      if (grindBtn) {
        grindBtn.addEventListener("click", (e) => {
          e.preventDefault();
          navigate("quiz");
        });
      }
      const tabTop10 = secondary.querySelector("#lbTabTop10");
      if (tabTop10) {
        tabTop10.addEventListener("click", () => {
          leaderboardActiveTab = "top10";
          renderSecondaryView("leaderboard");
        });
      }
      const tabAll = secondary.querySelector("#lbTabAll");
      if (tabAll) {
        tabAll.addEventListener("click", () => {
          leaderboardActiveTab = "all";
          renderSecondaryView("leaderboard");
        });
      }
      const searchInput = secondary.querySelector("#lbSearchInput");
      if (searchInput) {
        searchInput.addEventListener("input", (e) => {
          leaderboardSearchQuery = e.target.value.trim().toLowerCase();
          renderSecondaryView("leaderboard");
          const reInput = secondary.querySelector("#lbSearchInput");
          if (reInput) {
            reInput.focus();
            reInput.setSelectionRange(reInput.value.length, reInput.value.length);
          }
        });
      }
    }

    if (view === "admin") {
      const unlockForm = secondary.querySelector("#adminUnlockForm");
      if (unlockForm) {
        unlockForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const pin = (secondary.querySelector("#adminPinInput").value || "").trim();
          if (pin === "grind751" || pin === "admin2026") {
            localStorage.setItem("dgt_admin_pin", pin);
            adminState.unlocked = true;
            fetchAdminUsers();
          } else {
            const errEl = secondary.querySelector("#adminPinError");
            if (errEl) errEl.hidden = false;
          }
        });
      }

      const adminRefreshBtn = secondary.querySelector("#adminRefreshBtn");
      if (adminRefreshBtn) {
        adminRefreshBtn.addEventListener("click", () => {
          adminRefreshBtn.textContent = "Syncing...";
          fetchAdminUsers().then(() => {
            showToast("Admin directory refreshed.");
          });
        });
      }

      const adminLogoutBtn = secondary.querySelector("#adminLogoutBtn");
      if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", () => {
          localStorage.removeItem("dgt_admin_pin");
          adminState.unlocked = false;
          adminState.users = [];
          adminState.messages = [];
          showToast("Successfully logged out of Admin Panel. 🔒");
          navigate("dashboard");
        });
      }

      const tabUsers = secondary.querySelector("#adminTabUsers");
      if (tabUsers) {
        tabUsers.addEventListener("click", () => {
          adminState.activeTab = "users";
          renderSecondaryView("admin");
        });
      }

      const tabBanned = secondary.querySelector("#adminTabBanned");
      if (tabBanned) {
        tabBanned.addEventListener("click", () => {
          adminState.activeTab = "banned";
          renderSecondaryView("admin");
        });
      }

      const tabMessages = secondary.querySelector("#adminTabMessages");
      if (tabMessages) {
        tabMessages.addEventListener("click", () => {
          adminState.activeTab = "messages";
          renderSecondaryView("admin");
        });
      }

      const statBannedCard = secondary.querySelector("#adminStatBannedCard");
      if (statBannedCard) {
        statBannedCard.addEventListener("click", () => {
          adminState.activeTab = "banned";
          renderSecondaryView("admin");
        });
      }

      const quickUnbanBtn = secondary.querySelector("#adminQuickUnbanBtn");
      if (quickUnbanBtn) {
        quickUnbanBtn.addEventListener("click", () => {
          const emailToUnban = prompt("🔓 Enter the Gmail address of the user you want to UNBAN:\n\nThis will immediately remove their ban and restore full login access for this Gmail.");
          if (emailToUnban && emailToUnban.trim()) {
            handleBanUser(emailToUnban.trim(), false);
          }
        });
      }

      const refreshMessagesBtn = secondary.querySelector("#adminRefreshMessagesBtn");
      if (refreshMessagesBtn) {
        refreshMessagesBtn.addEventListener("click", () => {
          refreshMessagesBtn.textContent = "Syncing...";
          fetchAdminUsers().then(() => {
            showToast("Support messages refreshed.");
          });
        });
      }

      const adminSearchInput = secondary.querySelector("#adminSearchInput");
      if (adminSearchInput) {
        adminSearchInput.addEventListener("input", (e) => {
          adminState.searchQuery = e.target.value;
          renderSecondaryView("admin");
          const reInput = secondary.querySelector("#adminSearchInput");
          if (reInput) {
            reInput.focus();
            reInput.setSelectionRange(reInput.value.length, reInput.value.length);
          }
        });
      }

      secondary.querySelectorAll("[data-ban-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const email = btn.dataset.banEmail;
          const action = btn.dataset.banAction;
          if (action === "ban") {
            const ok = confirm(`Permanently ban ${email}?\n\nThey will be immediately disconnected and blocked forever from logging in or registering with this Gmail.`);
            if (ok) handleBanUser(email, true);
          } else if (action === "unban") {
            const ok = confirm(`Unban ${email}?\n\nThis will restore access for this Gmail address.`);
            if (ok) handleBanUser(email, false);
          }
        });
      });

      secondary.querySelectorAll(".btn-reset-data-action").forEach((btn) => {
        btn.addEventListener("click", () => {
          const email = btn.dataset.resetEmail;
          const name = btn.dataset.userName || email;
          const ok = confirm(`⚠️ DANGER: Reset all data & trophies for "${name}" (${email})?\n\nThis will permanently reset their trophies to 0, clear their completed tasks, journal, and rewards back to Day 0.\n\nAre you sure you want to proceed?`);
          if (ok) handleResetUserData(email);
        });
      });
    }
  }

  function navigate(view, updateHash = true) {
    const resolvedView = view === "vault" ? "inventory" : view;
    const nextView = validViews.includes(resolvedView) ? resolvedView : "dashboard";
    if (currentView === "quiz" && nextView !== "quiz" && typeof DailyGrindQuiz !== "undefined") {
      DailyGrindQuiz.stopTimer();
    }
    currentView = nextView;
    $("#dashboardView").hidden = nextView !== "dashboard";
    $("#secondaryView").hidden = nextView === "dashboard";
    if (nextView !== "dashboard") renderSecondaryView(nextView);
    $$(".nav-link[data-view]").forEach((link) => link.classList.toggle("is-active", link.dataset.view === nextView));
    page.classList.remove("sidebar-open");
    if (updateHash && window.location.hash !== `#${nextView}`) window.history.pushState(null, "", `#${nextView}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindInteractions() {
    if ($("#taskSearch")) $("#taskSearch").addEventListener("input", (event) => { query = event.target.value.trim().toLowerCase(); renderTasks(); });
    if ($("#openTaskModal")) $("#openTaskModal").addEventListener("click", () => { if ($("#taskModal")) $("#taskModal").showModal(); if ($("#newTaskName")) $("#newTaskName").focus(); });
    if ($("#taskForm")) $("#taskForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = $("#newTaskName")?.value.trim(); if (!name) return;
      const type = $("#newTaskCategory")?.value || "focus";
      const icon = { focus: "◆", fitness: "⌁", learning: "‹/›", mindset: "◒" }[type] || "◆";
      tasks.unshift({ id: Date.now(), label: name, icon, type, done: false }); trackerState.dailyTasks[activeDate] = tasks; saveTrackerState(); renderTasks(); renderChart(); if ($("#taskModal")) $("#taskModal").close(); event.target.reset(); showToast("Task added. Make it count.");
    });
    $$(".quick-action").forEach((button) => button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "stats") { const metrics = trackerMetrics(); navigate("analytics"); showToast(metrics.weekly ? `Your weekly momentum is ${metrics.weekly}%.` : "Your progress will appear after your first completed task."); return; }
      configureCapture(action);
    }));
    if ($("#captureForm")) $("#captureForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const kind = $("#captureModal")?.dataset.kind;
      const text = $("#captureInput")?.value.trim();
      if (!text) return;
      if ($("#captureModal")) $("#captureModal").close(); event.target.reset();
      if (kind === "goal") trackerState.goals.unshift({ title: text, detail: "New goal — add your first action today.", progress: 0 });
      if (kind === "note") trackerState.notes.unshift({ tag: "NOTE", text, date: "Today" });
      if (kind === "journal") trackerState.journal.unshift({ date: formatDate(activeDate).toUpperCase(), title: text.length > 42 ? `${text.slice(0, 42)}…` : text, text });
      saveTrackerState(); refreshMetrics();
      if (currentView === `${kind}s` || (kind === "journal" && currentView === "journal")) renderSecondaryView(currentView);
      showToast(kind === "goal" ? "Goal saved. Now honour the commitment." : "Saved to your daily space.");
    });
    if ($("#dateButton")) $("#dateButton").addEventListener("click", () => {
      const dp = $("#datePicker");
      if (dp) dp.showPicker ? dp.showPicker() : dp.click();
    });
    if ($("#datePicker")) $("#datePicker").addEventListener("change", (event) => setDate(event.target.value));
    if ($("#profileButton")) $("#profileButton").addEventListener("click", () => {
      const menu = $("#profileMenu");
      if (menu) {
        menu.hidden = !menu.hidden;
        if ($("#profileButton")) $("#profileButton").setAttribute("aria-expanded", String(!menu.hidden));
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".profile-wrap") && $("#profileMenu")) {
        $("#profileMenu").hidden = true;
        if ($("#profileButton")) $("#profileButton").setAttribute("aria-expanded", "false");
      }
    });
    const closeRewardModal = () => {
      stopMotivationalCelebration();
      const modal = $("#rewardModal");
      if (modal && modal.open) {
        modal.close();
        showToast("Day conquered! Daily reward recorded in your Quest History.");
      }
    };
    if ($("#rewardCloseBtn")) $("#rewardCloseBtn").addEventListener("click", closeRewardModal);
    if ($("#claimRewardBtn")) $("#claimRewardBtn").addEventListener("click", closeRewardModal);
    if ($("#rewardModal")) $("#rewardModal").addEventListener("cancel", stopMotivationalCelebration);
    if ($("#userTrophyBadge")) $("#userTrophyBadge").addEventListener("click", () => navigate("inventory"));
    if ($("#profileVaultLink")) $("#profileVaultLink").addEventListener("click", (e) => {
      e.preventDefault();
      if ($("#profileMenu")) $("#profileMenu").hidden = true;
      navigate("inventory");
    });
    if ($("#profileShopLink")) $("#profileShopLink").addEventListener("click", (e) => {
      e.preventDefault();
      if ($("#profileMenu")) $("#profileMenu").hidden = true;
      navigate("shop");
    });

    if ($("#signOutButton")) $("#signOutButton").addEventListener("click", async () => { await auth.signOut(); window.location.assign("login.html"); });

    if ($("#welcomeCloseBtn")) $("#welcomeCloseBtn").addEventListener("click", closeGrandWelcome);
    if ($("#welcomeStartBtn")) $("#welcomeStartBtn").addEventListener("click", closeGrandWelcome);
    if ($("#grandWelcomeModal")) $("#grandWelcomeModal").addEventListener("cancel", closeGrandWelcome);

    function toggleSidebar() {
      const isMobile = window.innerWidth <= 900 || window.matchMedia("(max-width: 900px)").matches;
      if (isMobile) {
        page.classList.remove("sidebar-collapsed");
        page.classList.toggle("sidebar-open");
      } else {
        page.classList.remove("sidebar-open");
        const isCollapsed = page.classList.toggle("sidebar-collapsed");
        const toggleBtn = $("#sidebarToggleBtn");
        if (toggleBtn) toggleBtn.classList.toggle("is-active", isCollapsed);
      }
    }

    const toggleBtn = $("#sidebarToggleBtn") || $("#menuToggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSidebar();
      });
    }

    const collapseBtn = $("#sidebarCollapseBtn");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isMobile = window.innerWidth <= 900 || window.matchMedia("(max-width: 900px)").matches;
        if (isMobile) {
          page.classList.remove("sidebar-open");
        } else {
          toggleSidebar();
        }
      });
    }

    const backdrop = $("#sidebarBackdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        page.classList.remove("sidebar-open");
      });
    }

    const sidebar = $("#sidebar");
    if (sidebar) {
      sidebar.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    }

    $$(".nav-link[data-view]").forEach((link) => link.addEventListener("click", (event) => {
      event.preventDefault();
      page.classList.remove("sidebar-open");
      navigate(link.dataset.view);
    }));
    window.addEventListener("hashchange", () => navigate(window.location.hash.slice(1), false));

    document.addEventListener("click", (e) => {
      const grindBtn = e.target.closest("#lbGrindNowBtn, [data-page-action='quiz']");
      if (grindBtn) {
        e.preventDefault();
        navigate("quiz");
      }
    });

    initSendTrophySystem();
    initMailboxSystem();
    initMysteryBoxSystem();
    initShopAndInventorySystem();
  }

  function renderMailboxItemsHtml(transfers, filter = "all") {
    let list = Array.isArray(transfers) ? transfers : [];
    if (filter === "received") list = list.filter(t => t.type === "received");
    else if (filter === "sent") list = list.filter(t => t.type === "sent");

    if (!list.length) {
      return `
        <div class="mailbox-empty-state">
          <div class="mailbox-empty-icon">📭</div>
          <h3>No Trophy Logs Found</h3>
          <p>${filter === "received" ? "You haven't received any trophies yet. Stay consistent and friends can gift you trophies!" : (filter === "sent" ? "You haven't sent any trophies yet. Gift trophies to friends to keep their fire burning!" : "No trophy gifts or transfers logged yet. Send or receive trophies to see records here.")}</p>
        </div>
      `;
    }

    return list.map(item => {
      const isReceived = item.type === "received";
      const isUnread = isReceived && item.isRead === false;
      const counterName = item.counterpartyName || (item.counterpartyEmail ? item.counterpartyEmail.split("@")[0] : "Fellow Grinder");
      const dateStr = item.timestamp ? new Date(item.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "Recently";

      return `
        <div class="mailbox-item ${isReceived ? 'is-received' : 'is-sent'} ${isUnread ? 'is-unread' : ''}">
          <div class="mb-item-top">
            <div class="mb-item-user-info">
              <div class="mb-item-avatar ${isReceived ? '' : 'sent-avatar'}">
                ${isReceived ? '🎁' : '📤'}
              </div>
              <div class="mb-item-title-text">
                <strong>${isReceived ? `${escapeHtml(counterName)} sent you ${item.amount} 🏆 Trophies!` : `You gifted ${item.amount} 🏆 Trophies to ${escapeHtml(counterName)}`}</strong>
                <small>${escapeHtml(item.counterpartyEmail || counterName)} ${isUnread ? '<span style="color:#4ade80; font-weight:800; margin-left:4px;">● NEW</span>' : ''}</small>
              </div>
            </div>
            <div class="mb-amount-chip ${isReceived ? 'plus' : 'minus'}">
              ${isReceived ? `+${item.amount} 🏆` : `-${item.amount} 🏆`}
            </div>
          </div>
          ${item.note ? `<p class="mb-item-note">“${escapeHtml(item.note)}”</p>` : ''}
          <div class="mb-item-footer">
            <span class="mb-item-date">⏱ ${dateStr}</span>
            ${isReceived ? `
              <button type="button" class="mb-reply-btn" data-action="send-trophies" data-recipient="${escapeHtml(item.counterpartyEmail || counterName)}">
                <span>Gift Back 🏆</span>
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join("");
  }

  async function markMailboxAsRead() {
    let unreadExists = false;
    if (Array.isArray(trackerState?.trophyTransfers)) {
      trackerState.trophyTransfers.forEach(t => {
        if (t.type === "received" && t.isRead === false) {
          t.isRead = true;
          unreadExists = true;
        }
      });
    }
    refreshMailboxBadges();
    if (unreadExists) {
      saveTrackerState(false);
      if (auth.getToken()) {
        try {
          await auth.markMailboxRead();
        } catch (e) {}
      }
    }
  }

  function refreshMailboxBadges() {
    const transfers = Array.isArray(trackerState?.trophyTransfers) ? trackerState.trophyTransfers : [];
    const received = transfers.filter(t => t.type === "received");
    const sent = transfers.filter(t => t.type === "sent");
    const unreadCount = received.filter(t => t.isRead === false).length;

    const sidebarBadge = $("#sidebarMailboxBadge");
    const topbarBadge = $("#topbarMailboxBadge");
    const profileBadge = $("#profileMailboxBadge");

    if (sidebarBadge) {
      if (unreadCount > 0) {
        sidebarBadge.textContent = unreadCount;
        sidebarBadge.style.display = "inline-flex";
      } else {
        sidebarBadge.style.display = "none";
      }
    }

    if (topbarBadge) {
      if (unreadCount > 0) {
        topbarBadge.textContent = unreadCount;
        topbarBadge.style.display = "inline-flex";
      } else {
        topbarBadge.style.display = "none";
      }
    }

    if (profileBadge) {
      if (unreadCount > 0) {
        profileBadge.textContent = unreadCount;
        profileBadge.style.display = "inline-flex";
      } else {
        profileBadge.style.display = "none";
      }
    }

    const countAll = $("#mbCountAll");
    const countRec = $("#mbCountReceived");
    const countSent = $("#mbCountSent");
    if (countAll) countAll.textContent = transfers.length;
    if (countRec) countRec.textContent = received.length;
    if (countSent) countSent.textContent = sent.length;
  }

  function initMailboxSystem() {
    const modal = $("#mailboxModal");
    let activeFilter = "all";

    function renderModalList() {
      const container = $("#mailboxListContainer");
      if (!container) return;
      const transfers = Array.isArray(trackerState?.trophyTransfers) ? trackerState.trophyTransfers : [];
      container.innerHTML = renderMailboxItemsHtml(transfers, activeFilter);
    }

    async function openModal() {
      if (!modal) return;
      activeFilter = "all";
      modal.querySelectorAll(".mailbox-tab").forEach(tab => {
        tab.classList.toggle("is-active", tab.dataset.mbFilter === "all");
      });

      if (auth.getToken()) {
        try {
          const res = await auth.getMailboxMessages();
          if (res && res.success && Array.isArray(res.messages)) {
            const localTransfers = Array.isArray(trackerState.trophyTransfers) ? trackerState.trophyTransfers : [];
            const tMap = new Map();
            res.messages.forEach(t => {
              if (t && (t.id || t.timestamp)) tMap.set(String(t.id || `tx_${t.timestamp}`), t);
            });
            localTransfers.forEach(t => {
              if (t && (t.id || t.timestamp)) {
                const k = String(t.id || `tx_${t.timestamp}`);
                if (!tMap.has(k)) tMap.set(k, t);
              }
            });
            trackerState.trophyTransfers = Array.from(tMap.values()).sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
            saveTrackerState(false);
          }
        } catch (e) {}
      }

      refreshMailboxBadges();
      renderModalList();

      try {
        modal.showModal();
      } catch {
        modal.setAttribute("open", "true");
      }

      // Automatically mark as read when opened
      markMailboxAsRead();
    }

    if (modal) {
      modal.querySelectorAll(".mailbox-tab[data-mb-filter]").forEach(tab => {
        tab.addEventListener("click", () => {
          modal.querySelectorAll(".mailbox-tab").forEach(t => t.classList.remove("is-active"));
          tab.classList.add("is-active");
          activeFilter = tab.dataset.mbFilter || "all";
          renderModalList();
        });
      });
    }

    const topbarBtn = $("#topbarMailboxBtn");
    if (topbarBtn) {
      topbarBtn.addEventListener("click", () => openModal());
    }

    const profileBtn = $("#profileMailboxBtn");
    if (profileBtn) {
      profileBtn.addEventListener("click", () => {
        if ($("#profileMenu")) $("#profileMenu").hidden = true;
        openModal();
      });
    }

    const mbSendBtn = $("#mbOpenSendBtn");
    if (mbSendBtn) {
      mbSendBtn.addEventListener("click", () => {
        if (modal && modal.open) modal.close();
        if (typeof window.openSendTrophyModal === "function") {
          window.openSendTrophyModal();
        }
      });
    }

    // Page view tabs delegation
    document.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-page-mb-filter]");
      if (tab) {
        const parent = tab.closest(".mailbox-tabs");
        if (parent) {
          parent.querySelectorAll(".mailbox-tab").forEach(t => t.classList.remove("is-active"));
          tab.classList.add("is-active");
        }
        const filter = tab.dataset.pageMbFilter || "all";
        const container = $("#pageMailboxListContainer");
        if (container) {
          const transfers = Array.isArray(trackerState?.trophyTransfers) ? trackerState.trophyTransfers : [];
          container.innerHTML = renderMailboxItemsHtml(transfers, filter);
        }
      }
    });

    refreshMailboxBadges();
    window.openMailboxModal = openModal;
    window.refreshMailboxBadges = refreshMailboxBadges;
  }

  function initSendTrophySystem() {
    const modal = $("#sendTrophyModal");
    if (!modal) return;

    const inputEl = $("#transferRecipientInput");
    const suggestionsEl = $("#transferRecipientSuggestions");
    const selectedHintEl = $("#recipientSelectedHint");
    const amountEl = $("#transferAmountInput");
    const noteEl = $("#transferNoteInput");
    const balanceEl = $("#transferSenderBalance");
    const remainingCountEl = $("#transferRemainingCount");
    const feedbackEl = $("#transferFeedback");
    const submitBtn = $("#confirmSendTrophyBtn");

    let cachedRecipients = [];

    function updateRemainingHint() {
      const currentVault = calculateTotalTrophies();
      const amt = parseInt(amountEl ? amountEl.value : 0, 10) || 0;
      const remaining = Math.max(0, currentVault - amt);
      if (remainingCountEl) remainingCountEl.textContent = remaining;
      if (balanceEl) balanceEl.textContent = `${currentVault} 🏆`;
    }

    function renderSuggestions(q) {
      if (!suggestionsEl) return;
      const query = (q || "").trim().toLowerCase();
      if (!query) {
        suggestionsEl.style.display = "none";
        return;
      }

      const matches = cachedRecipients.filter(r => {
        const n = (r.name || "").toLowerCase();
        const em = (r.email || "").toLowerCase();
        return n.includes(query) || em.includes(query);
      });

      if (matches.length > 0) {
        suggestionsEl.innerHTML = matches.slice(0, 6).map(r => `
          <div class="suggestion-item" data-email="${escapeHtml(r.email)}" data-name="${escapeHtml(r.name || r.email)}">
            <div class="suggestion-avatar">${escapeHtml((r.name || r.email).slice(0, 1).toUpperCase())}</div>
            <div class="suggestion-info">
              <span class="suggestion-name">${escapeHtml(r.name || r.email.split("@")[0])}</span>
              <span class="suggestion-email">${escapeHtml(r.email)}</span>
            </div>
            <div class="suggestion-trophy">${r.trophies || 0} 🏆</div>
          </div>
        `).join("");
        suggestionsEl.style.display = "flex";
      } else {
        if (query.includes("@")) {
          suggestionsEl.innerHTML = `
            <div class="suggestion-custom">
              Sending directly to Gmail: <strong>${escapeHtml(query)}</strong>
            </div>
          `;
          suggestionsEl.style.display = "flex";
        } else {
          suggestionsEl.innerHTML = `
            <div class="suggestion-empty">
              No grinder found with name "${escapeHtml(query)}". Try typing their Gmail address.
            </div>
          `;
          suggestionsEl.style.display = "flex";
        }
      }
    }

    async function openModal(preselected = "") {
      const currentVault = calculateTotalTrophies();
      if (balanceEl) balanceEl.textContent = `${currentVault} 🏆`;
      if (feedbackEl) {
        feedbackEl.style.display = "none";
        feedbackEl.textContent = "";
        feedbackEl.className = "transfer-feedback";
      }
      if (suggestionsEl) suggestionsEl.style.display = "none";
      if (selectedHintEl) {
        selectedHintEl.style.display = "none";
        selectedHintEl.textContent = "";
      }

      // Default amount: 5 trophies (or current vault if less)
      const defaultAmt = currentVault >= 5 ? 5 : (currentVault >= 1 ? currentVault : 1);
      if (amountEl) {
        amountEl.value = defaultAmt;
        amountEl.max = Math.max(1, currentVault);
      }
      if (noteEl) noteEl.value = "";
      updateRemainingHint();

      // Fetch recipients for live autocomplete
      try {
        const fetched = await auth.getTransferRecipients();
        if (Array.isArray(fetched) && fetched.length) {
          cachedRecipients = fetched;
        } else {
          cachedRecipients = [
            { name: "Siya", email: "siya@gmail.com", trophies: 2 },
            { name: "Kabir Verma", email: "kabir@test.com", trophies: 3 },
            { name: "Sneha Roy", email: "sneha@test.com", trophies: 4 }
          ];
        }
      } catch {
        cachedRecipients = [
          { name: "Siya", email: "siya@gmail.com", trophies: 2 },
          { name: "Kabir Verma", email: "kabir@test.com", trophies: 3 },
          { name: "Sneha Roy", email: "sneha@test.com", trophies: 4 }
        ];
      }

      if (inputEl) {
        inputEl.value = preselected || "";
        if (preselected && selectedHintEl) {
          const found = cachedRecipients.find(r => r.email.toLowerCase() === preselected.toLowerCase() || (r.name && r.name.toLowerCase() === preselected.toLowerCase()));
          if (found) {
            selectedHintEl.innerHTML = `✓ Selected: <b>${escapeHtml(found.name)}</b> (<code>${escapeHtml(found.email)}</code>)`;
            selectedHintEl.style.display = "block";
          }
        }
        setTimeout(() => {
          try { inputEl.focus(); } catch (e) {}
        }, 100);
      }

      try {
        modal.showModal();
      } catch {
        modal.setAttribute("open", "true");
      }
    }

    if (inputEl) {
      inputEl.addEventListener("input", (e) => {
        if (selectedHintEl) selectedHintEl.style.display = "none";
        if (feedbackEl) feedbackEl.style.display = "none";
        renderSuggestions(e.target.value);
      });

      inputEl.addEventListener("focus", (e) => {
        if (e.target.value.trim()) renderSuggestions(e.target.value);
      });
    }

    if (suggestionsEl) {
      suggestionsEl.addEventListener("click", (e) => {
        const item = e.target.closest(".suggestion-item");
        if (item) {
          const email = item.dataset.email;
          const name = item.dataset.name;
          if (inputEl) inputEl.value = email;
          suggestionsEl.style.display = "none";
          if (selectedHintEl) {
            selectedHintEl.innerHTML = `✓ Selected: <b>${escapeHtml(name)}</b> (<code>${escapeHtml(email)}</code>)`;
            selectedHintEl.style.display = "block";
          }
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".recipient-input-wrapper") && suggestionsEl) {
        suggestionsEl.style.display = "none";
      }
    });

    if (amountEl) {
      amountEl.addEventListener("input", updateRemainingHint);
    }

    modal.querySelectorAll(".transfer-chip[data-amt]").forEach(chip => {
      chip.addEventListener("click", () => {
        const amt = parseInt(chip.dataset.amt, 10);
        if (amountEl) {
          amountEl.value = amt;
          updateRemainingHint();
        }
      });
    });

    const chipAll = $("#transferChipAll");
    if (chipAll) {
      chipAll.addEventListener("click", () => {
        const currentVault = calculateTotalTrophies();
        if (amountEl) {
          amountEl.value = Math.max(1, currentVault);
          updateRemainingHint();
        }
      });
    }

    async function handleTransfer() {
      const currentVault = calculateTotalTrophies();
      const recipient = (inputEl ? inputEl.value : "").trim();
      const amt = parseInt(amountEl ? amountEl.value : 0, 10);
      const note = (noteEl ? noteEl.value : "").trim();

      if (!recipient) {
        showError("Please enter your friend's name or Gmail (e.g. Siya or siya@gmail.com).");
        return;
      }
      if (isNaN(amt) || amt < 1) {
        showError("Please enter a valid transfer amount (at least 1 trophy).");
        return;
      }
      if (amt > currentVault) {
        showError(`Insufficient trophies! Your inventory has ${currentVault} 🏆, but you tried to send ${amt} 🏆.`);
        return;
      }

      const currentUser = user();
      if (currentUser && currentUser.email && recipient.toLowerCase() === currentUser.email.toLowerCase()) {
        showError("You cannot send trophies to yourself.");
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>⏳ Transferring...</span>`;
      }

      try {
        // Live API transfer
        const res = await auth.transferTrophies(recipient, amt, note);
        if (res && res.success) {
          trackerState.trophies = res.newSenderTrophies;
          trackerState.trophyTransfers = trackerState.trophyTransfers || [];
          if (res.transaction) {
            trackerState.trophyTransfers.unshift(res.transaction);
          }
          saveTrackerState(false);
          updateTrophyDisplay();
          refreshMailboxBadges();
          if (currentView === "inventory" || currentView === "vault") renderSecondaryView("inventory");
          if (currentView === "shop") renderSecondaryView("shop");
          if (currentView === "mailbox") renderSecondaryView("mailbox");
          showToast(`🎁 Transferred ${amt} trophies to ${res.recipientName}!`);
          modal.close();
          startConfetti();
        } else {
          showError((res && res.error) || "Transfer failed. Please check recipient details.");
        }
      } catch (err) {
        showError(err.message || "Failed to transfer trophies.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>🚀 Transfer Trophies Now</span>`;
        }
      }
    }

    function showError(msg) {
      if (feedbackEl) {
        feedbackEl.style.display = "block";
        feedbackEl.className = "transfer-feedback error";
        feedbackEl.textContent = msg;
      } else {
        alert(msg);
      }
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", handleTransfer);
    }

    if ($("#topbarSendTrophyBtn")) {
      $("#topbarSendTrophyBtn").addEventListener("click", () => openModal());
    }
    if ($("#profileSendTrophyBtn")) {
      $("#profileSendTrophyBtn").addEventListener("click", () => {
        if ($("#profileMenu")) $("#profileMenu").hidden = true;
        openModal();
      });
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("#vaultOpenSendModalBtn, [data-action='send-trophies']");
      if (btn) {
        e.preventDefault();
        const prefill = btn.dataset.recipient || "";
        openModal(prefill);
      }
    });

    window.openSendTrophyModal = openModal;
  }

  function initMysteryBoxSystem() {
    const modal = $("#mysteryBoxModal");
    let isOpening = false;

    function startMysteryCountdown() {
      if (window._mbCountdownTimer) clearInterval(window._mbCountdownTimer);
      const update = () => {
        const el = document.getElementById("mysteryCountdownClock");
        if (!el) return;
        const now = new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        const diff = midnight.getTime() - now.getTime();
        if (diff <= 0) {
          if (currentView === "inventory" || currentView === "vault") renderSecondaryView("inventory");
          return;
        }
        const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
        const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
        const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
        el.textContent = `${h}h ${m}m ${s}s`;
      };
      update();
      window._mbCountdownTimer = setInterval(update, 1000);
    }

    async function handleOpenMysteryBox() {
      if (isOpening) return;
      if (!modal) return;

      const stageOpening = $("#mysteryStageOpening");
      const stageReveal = $("#mysteryStageReveal");
      const chest = $("#mysteryAnimatedChest");

      if (stageOpening) stageOpening.style.display = "flex";
      if (stageReveal) stageReveal.style.display = "none";
      if (chest) chest.classList.add("is-shaking");

      try {
        modal.showModal();
      } catch {
        modal.setAttribute("open", "true");
      }

      isOpening = true;

      try {
        const clientDate = localDateKey();
        const res = await DailyGrindAuth.openMysteryBox(clientDate);
        if (res && res.success) {
          const openedDate = res.lastOpenedDate || clientDate;
          trackerState.trophies = res.newTotalTrophies;
          trackerState.mysteryBox = trackerState.mysteryBox || {};
          trackerState.mysteryBox.lastOpenedDate = openedDate;
          trackerState.mysteryBox.streak = res.streak;
          trackerState.mysteryBox.totalOpened = res.totalOpened;
          trackerState.mysteryBox.history = trackerState.mysteryBox.history || [];
          trackerState.mysteryBox.history.unshift({
            date: openedDate,
            trophies: res.trophiesWon,
            rarity: res.rarity,
            streak: res.streak,
            timestamp: new Date().toISOString()
          });
          if (res.transaction) {
            trackerState.trophyTransfers = trackerState.trophyTransfers || [];
            trackerState.trophyTransfers.unshift(res.transaction);
          }
          if (res.inventory) {
            trackerState.inventory = res.inventory;
          }

          saveTrackerState(false);
          updateTrophyDisplay();
          refreshMailboxBadges();

          // Suspense timing for thrilling opening effect
          setTimeout(() => {
            if (stageOpening) stageOpening.style.display = "none";
            if (stageReveal) stageReveal.style.display = "flex";
            if (chest) chest.classList.remove("is-shaking");

            startConfetti();

            const wonAmtEl = $("#mysteryWonAmount");
            if (wonAmtEl) wonAmtEl.textContent = res.trophiesWon;

            const rarityEl = $("#mysteryRarityPill");
            if (rarityEl) {
              rarityEl.className = `mystery-rarity-pill rarity-${res.rarity.toLowerCase()}`;
              if (res.rarity === "LEGENDARY") {
                rarityEl.textContent = `👑 LEGENDARY JACKPOT! (+${res.trophiesWon} 🏆)`;
              } else if (res.rarity === "EPIC") {
                rarityEl.textContent = `🔥 EPIC FORTUNE! (+${res.trophiesWon} 🏆)`;
              } else if (res.rarity === "RARE") {
                rarityEl.textContent = `⚡ RARE BLESSING! (+${res.trophiesWon} 🏆)`;
              } else {
                rarityEl.textContent = `✦ DAILY REWARD (+${res.trophiesWon} 🏆)`;
              }
            }

            const streakEl = $("#mysteryRewardStreak");
            if (streakEl) streakEl.textContent = `${res.streak} ${res.streak === 1 ? 'Day' : 'Days'}`;

            const vaultEl = $("#mysteryNewVaultBalance");
            if (vaultEl) vaultEl.textContent = `${res.newTotalTrophies} 🏆`;

            const descEl = $("#mysteryRewardDesc");
            if (descEl) {
              if (res.luckElixirUsed) {
                descEl.textContent = `🍀 2x Luck Elixir activated! Your roll was supercharged into high-tier trophy odds!`;
              } else if (res.streak >= 2) {
                descEl.textContent = `Consistency pays off! Your ${res.streak}-day streak amplified your luck ratio for this reward.`;
              } else {
                descEl.textContent = `Congratulations on your daily reward! Open every consecutive day to boost your high-roll odds.`;
              }
            }
          }, 1200);
        } else {
          modal.close();
          showToast((res && res.error) || "Unable to open Mystery Box right now.");
        }
      } catch (err) {
        modal.close();
        showToast(err.message || "Failed to open Mystery Box.");
      } finally {
        isOpening = false;
      }
    }

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("#claimMysteryBoxBtn, [data-action='open-mystery-box']");
      if (openBtn) {
        e.preventDefault();
        handleOpenMysteryBox();
        return;
      }

      const claimRewardBtn = e.target.closest("#claimMysteryRewardBtn");
      if (claimRewardBtn) {
        e.preventDefault();
        if (modal) modal.close();
        if (currentView === "inventory" || currentView === "vault") renderSecondaryView("inventory");
        showToast("🎁 Mystery Box reward deposited into your inventory!");
      }
    });

    window.startMysteryCountdown = startMysteryCountdown;
  }

  function initShopAndInventorySystem() {
    const customTitleModal = $("#customTitleModal");
    const customTitleForm = $("#customTitleForgeForm");
    const customTitleInput = $("#customTitleInput");
    const customTitleErr = $("#customTitleError");
    const confirmForgeBtn = $("#confirmForgeTitleBtn");

    async function executePurchase(itemId, customText = "", btnEl = null) {
      if (btnEl) {
        btnEl.disabled = true;
        btnEl.dataset.origHtml = btnEl.innerHTML;
        btnEl.innerHTML = `<span>⏳ Buying...</span>`;
      }
      try {
        const res = await auth.buyShopItem(itemId, customText);
        if (res && res.success) {
          trackerState.trophies = res.newTotalTrophies;
          trackerState.inventory = res.inventory;
          saveTrackerState(false);
          updateTrophyDisplay();
          applyProfile();
          startConfetti();
          showToast(`🛍️ Purchased "${res.purchasedItem?.name || 'Item'}"! Added to your Inventory.`);
          if (currentView === "shop" || currentView === "inventory") {
            renderSecondaryView(currentView);
          }
          return true;
        }
      } catch (err) {
        showToast(err.message || "Purchase failed.");
      } finally {
        if (btnEl && document.body.contains(btnEl) && btnEl.dataset.origHtml) {
          btnEl.disabled = false;
          btnEl.innerHTML = btnEl.dataset.origHtml;
        }
      }
      return false;
    }

    if (customTitleForm) {
      customTitleForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const text = (customTitleInput ? customTitleInput.value : "").trim();
        if (customTitleErr) customTitleErr.style.display = "none";
        if (text.length < 2 || text.length > 28) {
          if (customTitleErr) {
            customTitleErr.textContent = "Please enter 2 to 28 characters for your custom title.";
            customTitleErr.style.display = "block";
          }
          return;
        }
        const ok = await executePurchase("title_forged", text, confirmForgeBtn);
        if (ok && customTitleModal) {
          customTitleForm.reset();
          try { customTitleModal.close(); } catch { customTitleModal.removeAttribute("open"); }
        }
      });
    }

    document.addEventListener("click", async (e) => {
      const shopCatBtn = e.target.closest("[data-shop-cat]");
      if (shopCatBtn) {
        e.preventDefault();
        shopActiveCategory = shopCatBtn.dataset.shopCat || "all";
        if (currentView === "shop") renderSecondaryView("shop");
        return;
      }

      const invCatBtn = e.target.closest("[data-inv-cat]");
      if (invCatBtn) {
        e.preventDefault();
        invActiveCategory = invCatBtn.dataset.invCat || "all";
        if (currentView === "inventory") renderSecondaryView("inventory");
        return;
      }

      const buyBtn = e.target.closest("[data-shop-buy]");
      if (buyBtn) {
        e.preventDefault();
        const itemId = buyBtn.dataset.shopBuy;
        const catalogItem = getShopCatalogList().find(c => c.id === itemId);
        if (!catalogItem) return;
        if (catalogItem.customizable) {
          if (customTitleErr) customTitleErr.style.display = "none";
          if (customTitleInput) customTitleInput.value = "";
          if (customTitleModal) {
            try { customTitleModal.showModal(); } catch { customTitleModal.setAttribute("open", "true"); }
            if (customTitleInput) customTitleInput.focus();
          }
          return;
        }
        await executePurchase(itemId, "", buyBtn);
        return;
      }

      const equipBtn = e.target.closest("[data-inv-equip]");
      if (equipBtn) {
        e.preventDefault();
        const uid = equipBtn.dataset.invEquip;
        equipBtn.disabled = true;
        try {
          const res = await auth.equipInventoryItem(uid);
          if (res && res.success) {
            trackerState.inventory = res.inventory;
            saveTrackerState(false);
            applyProfile();
            updateTrophyDisplay();
            showToast("⚡ Equipped! Visible in Inventory, Profile & Leaderboard.");
            if (currentView === "inventory") renderSecondaryView("inventory");
          }
        } catch (err) {
          showToast(err.message || "Failed to equip item.");
        } finally {
          if (document.body.contains(equipBtn)) equipBtn.disabled = false;
        }
        return;
      }

      const unequipBtn = e.target.closest("[data-inv-unequip]");
      if (unequipBtn) {
        e.preventDefault();
        const cat = unequipBtn.dataset.invUnequip;
        unequipBtn.disabled = true;
        try {
          const res = await auth.equipInventoryItem("", cat);
          if (res && res.success) {
            trackerState.inventory = res.inventory;
            saveTrackerState(false);
            applyProfile();
            updateTrophyDisplay();
            showToast("Item unequipped.");
            if (currentView === "inventory") renderSecondaryView("inventory");
          }
        } catch (err) {
          showToast(err.message || "Failed to unequip.");
        } finally {
          if (document.body.contains(unequipBtn)) unequipBtn.disabled = false;
        }
        return;
      }

      const useBtn = e.target.closest("[data-inv-use]");
      if (useBtn) {
        e.preventDefault();
        const itemId = useBtn.dataset.invUse;
        useBtn.disabled = true;
        try {
          const res = await auth.useInventoryItem(itemId);
          if (res && res.success) {
            trackerState.inventory = res.inventory;
            saveTrackerState(false);
            showToast(res.message || "Booster activated!");
            if (currentView === "inventory") renderSecondaryView("inventory");
          }
        } catch (err) {
          showToast(err.message || "Unable to use item.");
        } finally {
          if (document.body.contains(useBtn)) useBtn.disabled = false;
        }
      }
    });
  }

  // Ensure sidebar is always visible and expanded by default
  try {
    localStorage.removeItem("dgt_sidebar_collapsed");
    page.classList.remove("sidebar-collapsed");
    page.classList.remove("sidebar-open");
  } catch (e) {}

  applyProfile(); setDate(activeDate, true); bindInteractions(); initModeSelector(); bindLegalModals(); initLeaderboardSSE(); fetchLeaderboardData(); navigate(window.location.hash.slice(1) || "dashboard", false); syncFromBackend(); checkFirstTimeWelcome();
  if (window.location.search.includes("testCelebration")) {
    setTimeout(() => {
      triggerDailyReward(activeDate);
    }, 400);
  }
  if (window.location.search.includes("testWelcome")) {
    setTimeout(() => {
      showGrandWelcome(user().name);
    }, 400);
  }
})();
