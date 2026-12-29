// ==========================================================================
// DermaPulse — Interactive Mobile App & Live Wirepipeline Engine
// ==========================================================================
(function () {
  const DATA = window.DERMAPULSE_DATA;

  const ICONS = {
    back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevronRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bell: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    gear: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.9"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="currentColor" stroke-width="1.6"/></svg>`,
    stethoscope: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 3v5a5 5 0 0 0 10 0V3M9 13v2a5 5 0 0 0 10 0v-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="19" cy="11" r="2" stroke="currentColor" stroke-width="1.8"/></svg>`,
    heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    heartFilled: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.9"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    sliders: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="2.2" fill="#FFFFFF" stroke="currentColor" stroke-width="1.8"/><circle cx="15" cy="17" r="2.2" fill="#FFFFFF" stroke="currentColor" stroke-width="1.8"/></svg>`,
    home: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chat: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    user: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    calendar: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="17" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M8 2v4M16 2v4M3 10h18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z" stroke="#0F768A" stroke-width="2" stroke-linejoin="round"/><path d="M9.5 12l1.8 1.8 3.5-3.8" stroke="#0F768A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    phone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    video: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M16 10l6-3v10l-6-3v-4Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
    wallet: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M16 12.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    lock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="1.8"/></svg>`,
    help: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.6 1.3c0 1.7-2.1 2-2.1 3.2M12 17h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    logout: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    send: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/></svg>`,
    checkLg: `<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><path d="M5 13l4.5 4.5L19 7.5" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    statusSignal: `<svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><rect x="0" y="7" width="2.5" height="4" rx="1"/><rect x="4" y="5" width="2.5" height="6" rx="1"/><rect x="8" y="2.5" width="2.5" height="8.5" rx="1"/><rect x="12" y="0" width="2.5" height="11" rx="1"/></svg>`,
    statusWifi: `<svg width="14" height="11" viewBox="0 0 16 12" fill="none"><path d="M1 4.2C4.8 1 11.2 1 15 4.2M3.6 7c2.4-2 6.4-2 8.8 0M6.4 9.7c.9-.8 2.3-.8 3.2 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    statusBattery: `<svg width="20" height="11" viewBox="0 0 22 11" fill="none"><rect x="1" y="1" width="17" height="9" rx="2" stroke="currentColor" stroke-width="1.4"/><rect x="3" y="3" width="12" height="5" rx="1" fill="currentColor"/><path d="M20 4v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  };

  // Application State
  const state = {
    viewMode: "prototype", // "prototype" | "wireflow"
    route: "home", // start directly on Home so user sees the rich app immediately, with Splash/Welcome 1 click away!
    history: ["welcome"],
    showLogoutModal: false,
    toast: null,
    patient: { ...DATA.patient },
    doctors: DATA.doctors.map(d => ({ ...d })),
    selectedDoctorId: "dr-meera",
    selectedWeekDay: 11,
    homeSearch: "",
    doctorSort: "az", // az | rating | fav | female | male
    favTab: "doctors", // doctors | services
    openServiceIdx: 0,
    aptTab: "upcoming", // complete | upcoming | cancelled
    appointments: DATA.initialAppointments.map(a => ({ ...a })),
    activeAppointmentId: "apt-1",
    cancelReason: "Weather Conditions",
    cancelNote: "",
    reviewRating: 5,
    reviewText: "",
    booking: {
      day: 24,
      time: "10:00 AM",
      bookingFor: "Another Person",
      patientName: "Ananya Sharma",
      age: "28",
      gender: "Female",
      problem: "Persistent facial redness and mild sensitivity along the cheeks over the past two weeks.",
      paymentMethod: "UPI / Google Pay",
      cardHolder: "Aarav Sharma",
      cardNumber: "6074 8910 3421 0940",
      expiry: "04/28",
      cvv: "842",
    },
    notifications: DATA.initialNotifications.map(n => ({ ...n })),
    chatMessages: DATA.initialChat.map(m => ({ ...m })),
    chatTyping: false,
    notifPrefs: {
      "General Notification": true,
      "Sound": true,
      "Sound Call": true,
      "Vibrate": false,
      "Special Offers": false,
      "Payments": true,
      "Promo and Discount": false,
      "Cashback": true,
    },
    helpTab: "faq", // faq | contact
    faqSearch: "",
    openFaqIdx: 0,
  };

  let splashTimer = null;
  let toastTimer = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const formatInr = (amount, withPaise = false) => {
    const formatted = Number(amount).toLocaleString("en-IN");
    return withPaise ? `₹${formatted}.00` : `₹${formatted}`;
  };
  const getDoctor = (id) => state.doctors.find(d => d.id === id) || state.doctors[0];

  function showToast(msg) {
    state.toast = msg;
    renderToast();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toast = null;
      renderToast();
    }, 2400);
  }

  function renderToast() {
    const existing = document.querySelector(".dp-toast");
    if (existing) existing.remove();
    if (!state.toast) return;
    const phone = document.getElementById("phoneViewport");
    const div = document.createElement("div");
    div.className = "dp-toast";
    div.textContent = state.toast;
    phone.appendChild(div);
  }

  function navigate(route, opts = {}) {
    clearTimeout(splashTimer);
    if (route !== state.route && !opts.replace) {
      state.history.push(state.route);
    }
    state.route = route;
    state.showLogoutModal = false;
    if (opts.viewMode) state.viewMode = opts.viewMode;
    renderAll();
    if (route === "splash") {
      splashTimer = setTimeout(() => {
        if (state.route === "splash") navigate("welcome", { replace: true });
      }, 1800);
    }
  }

  function goBack() {
    if (state.history.length > 0) {
      const prev = state.history.pop();
      navigate(prev, { replace: true });
    } else {
      navigate("home", { replace: true });
    }
  }

  function routeMeta() {
    for (const p of DATA.pipelines) {
      const found = p.steps.find(s => s.route === state.route);
      if (found) return { pipeline: p, step: found };
    }
    return { pipeline: DATA.pipelines[1], step: DATA.pipelines[1].steps[0] };
  }

  // ---------- Reusable Sub-Renderers ----------
  function statusBar(isBrand = false) {
    return `<div class="status-bar ${isBrand ? "on-brand" : ""}">
      <span>16:04</span>
      <div class="status-icons">${ICONS.statusSignal}${ICONS.statusWifi}${ICONS.statusBattery}</div>
    </div>`;
  }

  function topBar(title, { back = true, rightHtml = "", brand = false } = {}) {
    return `<div class="top-bar ${brand ? "brand-header" : ""}">
      ${back ? `<button class="back-btn" data-action="back" aria-label="Go back">${ICONS.back}</button>` : `<span style="width:34px"></span>`}
      <h2 class="top-title">${esc(title)}</h2>
      <div class="top-actions">${rightHtml || `<span style="width:34px"></span>`}</div>
    </div>`;
  }

  function bottomNav(activeTab) {
    const items = [
      { id: "home", route: "home", icon: ICONS.home, label: "Home" },
      { id: "chat", route: "chat", icon: ICONS.chat, label: "Chat" },
      { id: "profile", route: "profile", icon: ICONS.user, label: "Profile" },
      { id: "appointments", route: "appointments", icon: ICONS.calendar, label: "Appointments" },
    ];
    return `<nav class="bottom-nav" aria-label="Primary Navigation">
      ${items.map(it => `<button class="nav-tab-btn ${activeTab === it.id ? "active" : ""}" data-nav="${it.route}" aria-label="${it.label}">${it.icon}</button>`).join("")}
    </nav>`;
  }

  // ---------- Screen Renderers ----------
  function renderScreen() {
    switch (state.route) {
      case "splash":
        return `${statusBar(false)}
          <div class="splash-screen" data-nav="welcome">
            <img class="brand-mark-lg" src="./assets/icons/dermapulse-mark-white.svg" alt="DermaPulse Logo" />
            <div class="brand-wordmark">Derma<br/>Pulse</div>
            <div class="brand-tagline">Dermatology Clinic</div>
          </div>`;

      case "welcome":
        return `${statusBar(false)}
          <div class="welcome-screen">
            <img class="brand-mark-lg" src="./assets/icons/dermapulse-mark-teal.svg" alt="DermaPulse Logo" />
            <div class="brand-wordmark" style="color:var(--dp-primary)">Derma<br/>Pulse</div>
            <div class="brand-tagline" style="color:var(--dp-primary)">Dermatology Clinic</div>
            <p class="welcome-copy">Board-certified dermatology consultations, tailored skin care plans, and seamless follow-ups in one place.</p>
            <div class="welcome-cta-stack">
              <button class="btn-pill primary full" data-nav="login">Log In</button>
              <button class="btn-pill secondary full" data-nav="signup">Sign Up</button>
            </div>
          </div>`;

      case "login":
        return `${statusBar(false)}
          ${topBar("Log In")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <div>
              <h3 style="font-size:22px;color:var(--dp-primary);margin-bottom:4px">Welcome</h3>
              <p style="font-size:12.5px;color:var(--dp-ink-muted);line-height:1.4">Sign in to manage your DermaPulse appointments, skin records, and specialist messages.</p>
            </div>
            <div class="field-group">
              <label class="field-label">Email or Mobile Number</label>
              <input class="field-input" type="email" value="${esc(state.patient.email)}" placeholder="aarav@dermapulse.in" />
            </div>
            <div class="field-group">
              <label class="field-label">Password</label>
              <div class="field-input-wrap">
                <input class="field-input" id="loginPwd" type="password" value="••••••••••••" />
                <button class="eye-toggle" data-toggle-pwd="loginPwd">${ICONS.eye}</button>
              </div>
              <div style="text-align:right;margin-top:4px">
                <button style="font-size:12px;font-weight:600;color:var(--dp-primary)" data-nav="set-password">Forget Password</button>
              </div>
            </div>
            <div style="padding:10px 28px 0">
              <button class="btn-pill primary full" data-nav="home">Log In</button>
            </div>
            <p style="text-align:center;font-size:12px;color:var(--dp-ink-muted)">or sign in with</p>
            <div class="social-row">
              <button class="social-circle" data-nav="home" title="Google">G</button>
              <button class="social-circle" data-nav="home" title="Apple"></button>
              <button class="social-circle" data-nav="login-bio" title="Biometric Login">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 11a2 2 0 0 1 2 2c0 2.5-.5 4.5-2 6.5M8.5 10.5A4.5 4.5 0 0 1 16.5 13c0 2.5-.6 5-2 7M6 12a6.5 6.5 0 0 1 12.8-1.5M12 3a9 9 0 0 0-8.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              </button>
            </div>
            <p style="text-align:center;font-size:12.5px;color:var(--dp-ink-muted);margin-top:8px">
              Don’t have an account? <button style="color:var(--dp-primary);font-weight:700" data-nav="signup">Sign Up</button>
            </p>
          </div></div>`;

      case "login-bio":
        return `${statusBar(false)}
          ${topBar("Hello!")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <h3 style="font-size:22px;color:var(--dp-primary)">Welcome Back</h3>
            <div class="field-group">
              <label class="field-label">Email or Mobile Number</label>
              <input class="field-input" value="${esc(state.patient.email)}" />
            </div>
            <div class="field-group">
              <label class="field-label">Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div style="text-align:center;padding:20px 0 8px">
              <button class="social-circle" style="width:68px;height:68px;margin:0 auto 10px" data-nav="home" title="Tap Fingerprint">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M12 11a2 2 0 0 1 2 2c0 2.5-.5 4.5-2 6.5M8.5 10.5A4.5 4.5 0 0 1 16.5 13c0 2.5-.6 5-2 7M6 12a6.5 6.5 0 0 1 12.8-1.5M12 3a9 9 0 0 0-8.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              </button>
              <p style="font-size:12px;color:var(--dp-ink-muted)">Tap biometric sensor to sign in</p>
            </div>
            <div style="padding:6px 28px 0">
              <button class="btn-pill primary full" data-nav="home">Log In</button>
            </div>
            <p style="text-align:center;font-size:12.5px;color:var(--dp-ink-muted);margin-top:6px">
              Don’t have an account? <button style="color:var(--dp-primary);font-weight:700" data-nav="signup">Sign Up</button>
            </p>
          </div></div>`;

      case "signup":
        return `${statusBar(false)}
          ${topBar("New Account")}
          <div class="screen-body"><div class="screen-pad no-nav" style="gap:11px">
            <div class="field-group">
              <label class="field-label">Full name</label>
              <input class="field-input" id="suName" value="${esc(state.patient.fullName)}" />
            </div>
            <div class="field-group">
              <label class="field-label">Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div class="field-group">
              <label class="field-label">Email</label>
              <input class="field-input" id="suEmail" value="${esc(state.patient.email)}" />
            </div>
            <div class="field-group">
              <label class="field-label">Mobile Number</label>
              <input class="field-input" value="${esc(state.patient.phone)}" />
            </div>
            <div class="field-group">
              <label class="field-label">Date Of Birth</label>
              <input class="field-input" value="${esc(state.patient.dob)}" />
            </div>
            <p style="text-align:center;font-size:11px;color:var(--dp-ink-muted);line-height:1.35">
              By continuing, you agree to <strong style="color:var(--dp-primary)">Terms of Use</strong> and <strong style="color:var(--dp-primary)">Privacy Policy</strong>.
            </p>
            <div style="padding:4px 28px 0">
              <button class="btn-pill primary full" data-action="complete-signup">Sign Up</button>
            </div>
            <p style="text-align:center;font-size:12.5px;color:var(--dp-ink-muted)">
              Already have an account? <button style="color:var(--dp-primary);font-weight:700" data-nav="login">Log In</button>
            </p>
          </div></div>`;

      case "set-password":
        return `${statusBar(false)}
          ${topBar("Set Password")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <p style="font-size:12.5px;color:var(--dp-ink-muted);line-height:1.4">Create a strong new password to keep your DermaPulse patient profile and records protected.</p>
            <div class="field-group">
              <label class="field-label">Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div class="field-group">
              <label class="field-label">Confirm Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div style="padding:18px 14px 0">
              <button class="btn-pill primary full" data-action="reset-pass">Create New Password</button>
            </div>
          </div></div>`;

      case "home": {
        const unread = state.notifications.some(n => n.unread);
        const dayObj = DATA.weekDays.find(d => d.num === state.selectedWeekDay) || DATA.weekDays[2];
        const q = state.homeSearch.trim().toLowerCase();
        const filteredDocs = state.doctors.filter(d => !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q));
        return `${statusBar(false)}
          <div class="screen-body">
            <div class="home-header">
              <div class="user-greet" data-nav="profile">
                <img class="avatar-sm" src="${esc(state.patient.avatar)}" alt="${esc(state.patient.fullName)}" />
                <div>
                  <div class="greet-hi">Hi, Welcome Back</div>
                  <div class="greet-name">${esc(state.patient.fullName)}</div>
                </div>
              </div>
              <div class="top-actions">
                <button class="circle-icon-btn" data-nav="notifications" aria-label="Notifications">
                  ${ICONS.bell}${unread ? `<span class="notif-dot"></span>` : ""}
                </button>
                <button class="circle-icon-btn" data-nav="settings" aria-label="Settings">${ICONS.gear}</button>
              </div>
            </div>

            <div class="quick-search-row">
              <button class="quick-nav-icon" data-nav="doctors">${ICONS.stethoscope}<span>Doctors</span></button>
              <button class="quick-nav-icon" data-nav="favorites">${ICONS.heart}<span>Favorite</span></button>
              <div class="search-pill">
                <button class="search-filter-dot" data-nav="doctors" aria-label="Filter specialists">${ICONS.sliders}</button>
                <input id="homeSearchInput" type="text" placeholder="Search dermatologists..." value="${esc(state.homeSearch)}" />
                <span style="color:var(--dp-primary);display:grid;place-items:center">${ICONS.search}</span>
              </div>
            </div>

            <div class="week-band">
              <div class="week-strip">
                ${DATA.weekDays.map(d => `
                  <button class="day-pill ${d.num === state.selectedWeekDay ? "active" : d.visit ? "has-visit" : ""}" data-week-day="${d.num}">
                    <strong>${d.num}</strong><span>${d.dow}</span>
                  </button>`).join("")}
              </div>
              <div class="agenda-card">
                <div class="agenda-head">${esc(dayObj.visit ? dayObj.visit.label : `${dayObj.num} ${dayObj.dow} — Open Day`)}</div>
                ${dayObj.visit ? `
                  <div class="agenda-row">
                    <div class="agenda-times"><span>9 AM</span><span>10 AM</span><span>11 AM</span><span>12 PM</span></div>
                    <div class="agenda-event" data-nav="appointments">
                      <div class="agenda-event-top">
                        <h4>${esc(dayObj.visit.doctor)}</h4>
                        <div class="mini-action-dots">
                          <span class="mini-dot">✓</span><span class="mini-dot">×</span>
                        </div>
                      </div>
                      <p>${esc(dayObj.visit.note)}</p>
                    </div>
                  </div>` : `
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 6px">
                    <span style="font-size:12.5px;color:var(--dp-ink-muted)">No skin visits scheduled for this day.</span>
                    <button class="btn-pill primary compact" data-nav="doctors">Book</button>
                  </div>`}
              </div>
            </div>

            <div class="skin-guard-pill">
              ${ICONS.shield}
              <div>
                <strong>DermaPulse Skin Guard</strong>
                <span>Moderate UV Index · Broad-spectrum SPF 50 advised today</span>
              </div>
            </div>

            <div class="doc-list">
              ${filteredDocs.map(doc => `
                <div class="doc-card" data-open-doc="${doc.id}">
                  <img class="doc-avatar" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
                  <div class="doc-card-body">
                    <div class="doc-plate">
                      <div class="doc-name">${esc(doc.name)}</div>
                      <div class="doc-spec">${esc(doc.specialty)}</div>
                    </div>
                    <div class="doc-meta-row">
                      <div class="meta-badges">
                        <span class="white-pill">★ ${doc.rating.toFixed(1).replace(".0", "")}</span>
                        <span class="white-pill">💬 ${doc.reviews}</span>
                      </div>
                      <div class="card-icon-actions">
                        <button class="tiny-circle" data-doc-info="${doc.id}" title="Doctor Info">?</button>
                        <button class="tiny-circle" data-toggle-fav="${doc.id}" title="Toggle Favorite">${doc.favorite ? ICONS.heartFilled : ICONS.heart}</button>
                      </div>
                    </div>
                  </div>
                </div>`).join("")}
            </div>
          </div>
          ${bottomNav("home")}`;
      }

      case "doctors": {
        let docs = [...state.doctors];
        let heading = "Doctors";
        if (state.doctorSort === "az") docs.sort((a, b) => a.name.localeCompare(b.name));
        else if (state.doctorSort === "rating") { docs.sort((a, b) => b.rating - a.rating); heading = "Rating"; }
        else if (state.doctorSort === "fav") { docs = docs.filter(d => d.favorite); heading = "Favorites"; }
        else if (state.doctorSort === "female") { docs = docs.filter(d => d.gender === "female"); heading = "Female"; }
        else if (state.doctorSort === "male") { docs = docs.filter(d => d.gender === "male"); heading = "Male"; }
        return `${statusBar(false)}
          ${topBar(heading, { rightHtml: `<button class="circle-icon-btn" data-nav="home">${ICONS.search}</button><button class="circle-icon-btn" data-nav="favorites">${ICONS.sliders}</button>` })}
          <div class="sort-bar">
            <span class="sort-label">Sort By</span>
            <button class="sort-chip ${state.doctorSort === "az" ? "active" : ""}" data-sort="az">A → Z</button>
            <button class="sort-chip icon-only ${state.doctorSort === "rating" ? "active" : ""}" data-sort="rating" title="Top Rated">★</button>
            <button class="sort-chip icon-only ${state.doctorSort === "fav" ? "active" : ""}" data-sort="fav" title="Favorites">♥</button>
            <button class="sort-chip icon-only ${state.doctorSort === "female" ? "active" : ""}" data-sort="female" title="Female">♀</button>
            <button class="sort-chip icon-only ${state.doctorSort === "male" ? "active" : ""}" data-sort="male" title="Male">♂</button>
          </div>
          <div class="screen-body">
            <div class="doc-list">
              ${docs.map(doc => `
                <div class="doc-card" style="padding:12px" data-open-doc="${doc.id}">
                  <img class="doc-avatar lg" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
                  <div class="doc-card-body">
                    <div class="doc-name" style="font-size:15px">${esc(doc.name)}</div>
                    <div class="doc-spec">${esc(doc.specialty)}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:6px">
                      <button class="btn-pill primary compact" data-doc-info="${doc.id}">Info</button>
                      <button class="tiny-circle" data-open-doc="${doc.id}" title="Schedule">${ICONS.calendar}</button>
                      <button class="tiny-circle" data-doc-info="${doc.id}" title="Info">i</button>
                      <button class="tiny-circle" data-toggle-fav="${doc.id}" title="Favorite">${doc.favorite ? ICONS.heartFilled : ICONS.heart}</button>
                    </div>
                  </div>
                </div>`).join("")}
            </div>
          </div>
          ${bottomNav("home")}`;
      }

      case "doctor-info": {
        const doc = getDoctor(state.selectedDoctorId);
        return `${statusBar(false)}
          ${topBar("Doctor Info", { rightHtml: `<button class="btn-pill primary compact" data-open-doc="${doc.id}">Schedule</button>` })}
          <div class="screen-body">
            <div class="profile-hero-card">
              <div class="profile-hero-top">
                <img class="profile-hero-photo" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
                <div class="profile-hero-badges">
                  <div class="exp-pill"><strong>🏅 ${esc(doc.experience)}</strong></div>
                  <div class="focus-card"><strong>Focus:</strong> ${esc(doc.focus)}</div>
                </div>
              </div>
              <div class="doc-plate" style="text-align:center">
                <div class="doc-name" style="font-size:16px">${esc(doc.name)}</div>
                <div class="doc-spec">${esc(doc.specialty)}</div>
              </div>
              <div style="display:flex;justify-content:space-between;gap:6px">
                <span class="white-pill">★ ${doc.rating.toFixed(1)}</span>
                <span class="white-pill">💬 ${doc.reviews}</span>
                <span class="white-pill">🕒 ${esc(doc.hours)}</span>
              </div>
            </div>
            <div class="screen-pad" style="padding-top:16px">
              <div>
                <h4 style="color:var(--dp-primary);font-size:15px;margin-bottom:4px">Profile</h4>
                <p style="font-size:12.5px;line-height:1.45;color:var(--dp-ink-muted)">${esc(doc.profile)}</p>
              </div>
              <div>
                <h4 style="color:var(--dp-primary);font-size:15px;margin-bottom:4px">Career Path</h4>
                <p style="font-size:12.5px;line-height:1.45;color:var(--dp-ink-muted)">${esc(doc.careerPath)}</p>
              </div>
              <div>
                <h4 style="color:var(--dp-primary);font-size:15px;margin-bottom:4px">Highlights</h4>
                <p style="font-size:12.5px;line-height:1.45;color:var(--dp-ink-muted)">${esc(doc.highlights)}</p>
              </div>
              <button class="btn-pill primary full" data-open-doc="${doc.id}">Book Consultation (${formatInr(doc.fee)})</button>
            </div>
          </div>
          ${bottomNav("home")}`;
      }

      case "favorites": {
        const favDocs = state.doctors.filter(d => d.favorite);
        return `${statusBar(false)}
          ${topBar("Favorite")}
          <div class="seg-tabs">
            <button class="seg-tab ${state.favTab === "doctors" ? "active" : ""}" data-fav-tab="doctors">Doctors</button>
            <button class="seg-tab ${state.favTab === "services" ? "active" : ""}" data-fav-tab="services">Services</button>
          </div>
          <div class="screen-body">
            ${state.favTab === "doctors" ? `
              <div class="doc-list">
                ${favDocs.length ? favDocs.map(doc => `
                  <div class="doc-card" style="padding:12px" data-open-doc="${doc.id}">
                    <img class="doc-avatar" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
                    <div class="doc-card-body">
                      <div style="display:flex;justify-content:space-between;align-items:center">
                        <span style="font-size:10.5px;font-weight:700;color:var(--dp-primary)">🏅 Professional Doctor</span>
                        <button class="tiny-circle" data-toggle-fav="${doc.id}">${ICONS.heartFilled}</button>
                      </div>
                      <div class="doc-plate">
                        <div class="doc-name">${esc(doc.name)}</div>
                        <div class="doc-spec">${esc(doc.specialty)}</div>
                      </div>
                      <button class="btn-pill primary compact full" data-open-doc="${doc.id}">Make Appointment</button>
                    </div>
                  </div>`).join("") : `<p style="text-align:center;color:var(--dp-ink-muted);padding:30px">Tap the heart on any specialist to save them here.</p>`}
              </div>` : `
              <div class="screen-pad">
                ${DATA.services.map((srv, idx) => `
                  <div style="background:var(--dp-card-tint);border-radius:16px;overflow:hidden">
                    <button style="width:100%;background:var(--dp-primary);color:#FFFFFF;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700" data-open-service="${idx}">
                      <span>♥ ${esc(srv.name)}</span>
                      <span>${state.openServiceIdx === idx ? "▴" : "▾"}</span>
                    </button>
                    ${state.openServiceIdx === idx ? `
                      <div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px">
                        <p style="font-size:12.5px;line-height:1.45;color:var(--dp-ink)">${esc(srv.desc)}</p>
                        <button class="btn-pill secondary compact full" style="background:#FFFFFF" data-nav="doctors">Looking Doctors</button>
                      </div>` : ""}
                  </div>`).join("")}
              </div>`}
          </div>
          ${bottomNav("home")}`;
      }

      case "doctor-profile": {
        const doc = getDoctor(state.selectedDoctorId);
        const days = Array.from({ length: 31 }, (_, i) => i + 1);
        return `${statusBar(false)}
          <div class="top-bar">
            <button class="back-btn" data-action="back">${ICONS.back}</button>
            <div style="display:flex;align-items:center;gap:6px;flex:1;margin-left:4px">
              <button class="btn-pill primary compact" data-nav="schedule">📅 Schedule</button>
              <button class="circle-icon-btn primary" data-action="toast-call" title="Audio Call">${ICONS.phone}</button>
              <button class="circle-icon-btn primary" data-action="toast-video" title="Video Call">${ICONS.video}</button>
              <button class="circle-icon-btn primary" data-nav="chat" title="Message">${ICONS.chat}</button>
            </div>
            <button class="circle-icon-btn" data-toggle-fav="${doc.id}">${doc.favorite ? ICONS.heartFilled : ICONS.heart}</button>
          </div>
          <div class="screen-body">
            <div class="profile-hero-card">
              <div class="profile-hero-top">
                <img class="profile-hero-photo" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
                <div class="profile-hero-badges">
                  <div class="exp-pill"><strong>🏅 ${esc(doc.experience)}</strong></div>
                  <div class="focus-card"><strong>Focus:</strong> ${esc(doc.focus)}</div>
                </div>
              </div>
              <div class="doc-plate" style="text-align:center">
                <div class="doc-name" style="font-size:16px">${esc(doc.name)}</div>
                <div class="doc-spec">${esc(doc.specialty)}</div>
              </div>
              <div style="display:flex;justify-content:space-between;gap:6px">
                <span class="white-pill">★ ${doc.rating.toFixed(1)}</span>
                <span class="white-pill">💬 ${doc.reviews}</span>
                <span class="white-pill">🕒 ${esc(doc.hours)}</span>
              </div>
            </div>
            <div style="padding:14px 24px 6px">
              <h4 style="color:var(--dp-primary);font-size:15px;margin-bottom:4px">Profile</h4>
              <p style="font-size:12px;line-height:1.45;color:var(--dp-ink-muted)">${esc(doc.profile)}</p>
            </div>
            <div class="month-band" style="padding-bottom:84px">
              <div class="month-header"><span>‹</span><span>OCTOBER 2026</span><span>›</span></div>
              <div class="dow-row">
                ${["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(d => `<span class="dow-chip">${d}</span>`).join("")}
              </div>
              <div class="month-grid">
                ${days.map(d => `
                  <button class="cal-day ${d < 22 ? "muted" : ""} ${d === state.booking.day ? "active" : ""}" data-cal-day="${d}">${d}</button>
                `).join("")}
              </div>
            </div>
          </div>
          ${bottomNav("home")}`;
      }

      case "schedule": {
        const doc = getDoctor(state.selectedDoctorId);
        const stripDays = [
          { num: 22, dow: "MON" }, { num: 23, dow: "TUE" }, { num: 24, dow: "WED" },
          { num: 25, dow: "THU" }, { num: 26, dow: "FRI" }, { num: 27, dow: "SAT" },
        ];
        return `${statusBar(false)}
          <div class="top-bar">
            <button class="back-btn" data-action="back">${ICONS.back}</button>
            <span class="btn-pill primary compact" style="font-size:12px;flex:1;margin:0 8px">${esc(doc.name)}</span>
            <button class="circle-icon-btn primary" data-nav="chat">${ICONS.chat}</button>
          </div>
          <div class="screen-body">
            <div class="week-band">
              <div style="font-size:13px;font-weight:700;color:var(--dp-primary)">October 2026 ▾</div>
              <div class="week-strip">
                ${stripDays.map(d => `
                  <button class="day-pill ${d.num === state.booking.day ? "active" : ""}" data-book-day="${d.num}">
                    <strong>${d.num}</strong><span>${d.dow}</span>
                  </button>`).join("")}
              </div>
            </div>
            <div class="screen-pad" style="padding-top:12px">
              <h4 style="color:var(--dp-primary);font-size:15px">Available Time</h4>
              <div class="slot-grid">
                ${DATA.timeSlots.map(s => `
                  <button class="slot-chip ${s.booked ? "booked" : ""} ${state.booking.time === s.time ? "active" : ""}" ${s.booked ? "disabled" : ""} data-slot="${s.time}">${s.time}</button>
                `).join("")}
              </div>
              <div class="divider-line"></div>
              <h4 style="color:var(--dp-primary);font-size:15px">Patient Details</h4>
              <div class="outline-pill-row">
                ${["Yourself", "Another Person"].map(opt => `
                  <button class="outline-pill ${state.booking.bookingFor === opt ? "active" : ""}" data-booking-for="${opt}">${opt}</button>`).join("")}
              </div>
              <div class="field-group">
                <label class="field-label" style="font-size:13px">Full Name</label>
                <input class="field-input" style="height:38px" id="bkName" value="${esc(state.booking.patientName)}" />
              </div>
              <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:10px">
                <div class="field-group">
                  <label class="field-label" style="font-size:13px">Age</label>
                  <input class="field-input" style="height:38px" id="bkAge" value="${esc(state.booking.age)}" />
                </div>
                <div class="field-group">
                  <label class="field-label" style="font-size:13px">Gender</label>
                  <div class="outline-pill-row" style="margin-top:4px">
                    ${["Male", "Female", "Other"].map(g => `
                      <button class="outline-pill ${state.booking.gender === g ? "active" : ""}" style="padding:0 10px" data-bk-gender="${g}">${g}</button>`).join("")}
                  </div>
                </div>
              </div>
              <div class="field-group">
                <label class="field-label" style="font-size:13px">Describe your problem</label>
                <textarea class="field-textarea" style="min-height:76px" id="bkProblem">${esc(state.booking.problem)}</textarea>
              </div>
              <button class="btn-pill primary full" data-action="save-schedule">Continue to Details</button>
            </div>
          </div>
          ${bottomNav("home")}`;
      }

      case "details": {
        const doc = getDoctor(state.selectedDoctorId);
        return `${statusBar(false)}
          ${topBar("Your Appointment")}
          <div class="screen-body"><div class="screen-pad">
            <div class="doc-card" style="cursor:default">
              <img class="doc-avatar" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
              <div class="doc-card-body">
                <div class="doc-plate">
                  <div class="doc-name">${esc(doc.name)}</div>
                  <div class="doc-spec">${esc(doc.specialty)}</div>
                </div>
                <div class="meta-badges">
                  <span class="white-pill">★ ${doc.rating.toFixed(1)}</span>
                  <span class="white-pill">💬 ${doc.reviews}</span>
                </div>
              </div>
            </div>
            <div class="divider-line"></div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="btn-pill primary compact">${state.booking.day} Oct 2026</span>
              <span style="font-size:13px;font-weight:700;color:var(--dp-primary)">${esc(state.booking.time)}</span>
            </div>
            <div class="divider-line"></div>
            <div class="summary-row"><span class="k">Booking For</span><span class="v">${esc(state.booking.bookingFor)}</span></div>
            <div class="summary-row"><span class="k">Full Name</span><span class="v">${esc(state.booking.patientName)}</span></div>
            <div class="summary-row"><span class="k">Age</span><span class="v">${esc(state.booking.age)}</span></div>
            <div class="summary-row"><span class="k">Gender</span><span class="v">${esc(state.booking.gender)}</span></div>
            <div class="divider-line"></div>
            <div>
              <h4 style="font-size:14px;color:var(--dp-primary);margin-bottom:4px">Problem</h4>
              <p style="font-size:12.5px;line-height:1.45;color:var(--dp-ink-muted)">${esc(state.booking.problem)}</p>
            </div>
            <button class="btn-pill primary full" style="margin-top:8px" data-nav="payment-method">Proceed to Payment</button>
          </div></div>
          ${bottomNav("appointments")}`;
      }

      case "payment-method": {
        const methods = [
          { group: "Credit & Debit Card", items: ["RuPay Card"] },
          { group: "UPI & Wallets", items: ["UPI / Google Pay", "PhonePe", "Paytm"] },
        ];
        return `${statusBar(false)}
          ${topBar("Payment Method")}
          <div class="screen-body"><div class="screen-pad no-nav">
            ${methods.map(g => `
              <h4 style="font-size:15px;color:var(--dp-ink);margin-top:4px">${g.group}</h4>
              ${g.items.map(m => `
                <button class="pay-option-row ${state.booking.paymentMethod === m ? "active" : ""}" data-pay-method="${m}">
                  <span>${m === "RuPay Card" ? "💳 Saved RuPay Card (•••• 0940)" : m}</span>
                  <span class="radio-ring ${state.booking.paymentMethod === m ? "checked" : ""}"></span>
                </button>`).join("")}
            `).join("")}
            <button class="pay-option-row" data-nav="add-card">
              <span>+ Add New Card</span>
              <span>${ICONS.chevronRight}</span>
            </button>
            <div style="margin-top:18px">
              <button class="btn-pill primary full" data-nav="review-summary">Review Summary</button>
            </div>
          </div></div>`;
      }

      case "add-card":
        return `${statusBar(false)}
          ${topBar("Add Card")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <div class="virtual-card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span style="font-size:12px;font-weight:700;letter-spacing:0.08em;opacity:0.85">DERMAPULSE PAY</span>
                <span style="font-size:13px;font-weight:700">RuPay</span>
              </div>
              <div class="virtual-card-num" id="vcNum">${esc(state.booking.cardNumber)}</div>
              <div class="virtual-card-meta">
                <div><small>Card Holder</small><strong id="vcHolder">${esc(state.booking.cardHolder)}</strong></div>
                <div><small>Expiry</small><strong id="vcExp">${esc(state.booking.expiry)}</strong></div>
              </div>
            </div>
            <div class="field-group">
              <label class="field-label">Card Holder Name</label>
              <input class="field-input" id="ccHolder" value="${esc(state.booking.cardHolder)}" />
            </div>
            <div class="field-group">
              <label class="field-label">Card Number</label>
              <input class="field-input" id="ccNumber" value="${esc(state.booking.cardNumber)}" />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div class="field-group">
                <label class="field-label">Expiry Date</label>
                <input class="field-input" id="ccExpiry" value="${esc(state.booking.expiry)}" />
              </div>
              <div class="field-group">
                <label class="field-label">CVV</label>
                <input class="field-input" id="ccCvv" value="${esc(state.booking.cvv)}" />
              </div>
            </div>
            <div style="margin-top:10px">
              <button class="btn-pill primary full" data-action="save-card">Save Card</button>
            </div>
          </div></div>`;

      case "review-summary": {
        const doc = getDoctor(state.selectedDoctorId);
        return `${statusBar(true)}
          ${topBar("Payment", { brand: true })}
          <div class="summary-hero">
            <div class="summary-amount">${formatInr(doc.fee, true)}</div>
          </div>
          <div class="screen-body"><div class="screen-pad no-nav" style="padding-top:18px">
            <div style="display:flex;align-items:center;gap:14px">
              <img class="doc-avatar" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
              <div style="flex:1">
                <div class="doc-name" style="font-size:16px">${esc(doc.name)}</div>
                <div class="doc-spec">${esc(doc.specialty)}</div>
                <div class="meta-badges" style="margin-top:6px">
                  <span class="white-pill" style="background:var(--dp-card-tint)">★ ${doc.rating.toFixed(1)}</span>
                  <span class="white-pill" style="background:var(--dp-card-tint)">💬 ${doc.reviews}</span>
                </div>
              </div>
            </div>
            <div class="divider-line"></div>
            <div class="summary-row"><span class="k">Date / Hour</span><span class="v">${state.booking.day} Oct 2026 / ${esc(state.booking.time)}</span></div>
            <div class="summary-row"><span class="k">Duration</span><span class="v">30 Minutes</span></div>
            <div class="summary-row"><span class="k">Booking for</span><span class="v">${esc(state.booking.bookingFor)}</span></div>
            <div class="divider-line"></div>
            <div class="summary-row"><span class="k">Amount</span><span class="v">${formatInr(doc.fee, true)}</span></div>
            <div class="summary-row"><span class="k">Duration</span><span class="v">30 Minutes</span></div>
            <div class="summary-row" style="font-size:15px"><span class="k" style="font-weight:700">Total</span><span class="v" style="font-weight:700">${formatInr(doc.fee, true)}</span></div>
            <div class="divider-line"></div>
            <div class="summary-row">
              <span class="k">Payment Method</span>
              <span class="v">${esc(state.booking.paymentMethod)} <button style="color:var(--dp-primary);text-decoration:underline;margin-left:8px;font-size:12px" data-nav="payment-method">Change</button></span>
            </div>
            <div style="margin-top:14px">
              <button class="btn-pill primary full" data-action="pay-now">Pay Now</button>
            </div>
          </div></div>`;
      }

      case "payment-success": {
        const doc = getDoctor(state.selectedDoctorId);
        return `${statusBar(true)}
          <div class="success-screen">
            <div style="width:100%;display:flex;justify-content:flex-start">
              <button class="back-btn" style="color:#FFFFFF" data-nav="home">${ICONS.back}</button>
            </div>
            <div class="success-check-ring">${ICONS.checkLg}</div>
            <h2 style="font-size:34px;font-weight:700;line-height:1.1">Congratulations</h2>
            <p style="font-size:19px;margin-top:6px;opacity:0.95">Payment Successful</p>
            <div class="success-box">
              <p style="font-size:13px;opacity:0.9;line-height:1.35">You have successfully booked an appointment with</p>
              <strong style="font-size:18px">${esc(doc.name)}</strong>
              <div style="display:flex;justify-content:center;gap:18px;font-size:12.5px;margin-top:4px">
                <span>📅 ${state.booking.day} Oct 2026</span>
                <span>🕒 ${esc(state.booking.time)}</span>
              </div>
            </div>
            <div style="width:100%;display:flex;gap:10px;margin-top:26px">
              <button class="btn-pill secondary full" style="background:rgba(255,255,255,0.18);color:#FFFFFF;font-size:15px" data-nav="home">Home</button>
              <button class="btn-pill secondary full" style="background:#FFFFFF;color:var(--dp-primary);font-size:15px" data-nav="appointments">Appointments</button>
            </div>
          </div>`;
      }

      case "appointments": {
        const list = state.appointments.filter(a => a.status === state.aptTab);
        return `${statusBar(false)}
          ${topBar("All Appointment")}
          <div class="seg-tabs">
            <button class="seg-tab ${state.aptTab === "complete" ? "active" : ""}" data-apt-tab="complete">Complete</button>
            <button class="seg-tab ${state.aptTab === "upcoming" ? "active" : ""}" data-apt-tab="upcoming">Upcoming</button>
            <button class="seg-tab ${state.aptTab === "cancelled" ? "active" : ""}" data-apt-tab="cancelled">Cancelled</button>
          </div>
          <div class="screen-body"><div class="doc-list">
            ${list.length ? list.map(a => {
              const doc = getDoctor(a.doctorId);
              return `<div class="doc-card" style="flex-direction:column;align-items:stretch;padding:13px;gap:10px;cursor:default">
                <div style="display:flex;align-items:center;gap:12px">
                  <img class="doc-avatar" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
                  <div>
                    <div class="doc-name" style="font-size:15px">${esc(doc.name)}</div>
                    <div class="doc-spec">${esc(doc.specialty)}</div>
                    <div class="meta-badges" style="margin-top:5px">
                      <span class="white-pill">📅 ${esc(a.date)}</span>
                      <span class="white-pill">🕒 ${esc(a.time.split(" - ")[0])}</span>
                    </div>
                  </div>
                </div>
                ${a.status === "upcoming" ? `
                  <div style="display:flex;align-items:center;gap:8px">
                    <button class="btn-pill primary compact full" data-apt-details="${a.id}">Details</button>
                    <button class="tiny-circle" style="width:30px;height:30px" data-action="toast-confirmed" title="Confirm">✓</button>
                    <button class="tiny-circle" style="width:30px;height:30px;color:var(--dp-danger)" data-apt-cancel="${a.id}" title="Cancel Visit">×</button>
                  </div>` : a.status === "complete" ? `
                  <div style="display:flex;gap:8px">
                    <button class="btn-pill secondary compact full" style="background:#FFFFFF" data-rebook-doc="${doc.id}">Re-Book</button>
                    <button class="btn-pill primary compact full" data-review-doc="${doc.id}">Add Review</button>
                  </div>` : `
                  <button class="btn-pill primary compact full" data-rebook-doc="${doc.id}">Book Again</button>`}
              </div>`;
            }).join("") : `<p style="text-align:center;color:var(--dp-ink-muted);padding:34px">No ${state.aptTab} appointments yet.</p>`}
          </div></div>
          ${bottomNav("appointments")}`;
      }

      case "cancel-appointment": {
        const reasons = ["Rescheduling", "Weather Conditions", "Unexpected Work", "Others"];
        return `${statusBar(false)}
          ${topBar("Cancel Appointment")}
          <div class="screen-body"><div class="screen-pad">
            <p style="font-size:12.5px;color:var(--dp-ink-muted);line-height:1.45">Please select why you need to cancel your DermaPulse appointment so our care team can help reschedule.</p>
            ${reasons.map(r => `
              <button class="pay-option-row ${state.cancelReason === r ? "active" : ""}" style="border-radius:14px" data-cancel-reason="${r}">
                <span>${r}</span>
                <span class="radio-ring ${state.cancelReason === r ? "checked" : ""}"></span>
              </button>`).join("")}
            <p style="font-size:11.5px;color:var(--dp-ink-muted)">Cancellations made at least 12 hours ahead receive a full automatic refund to your payment method.</p>
            <textarea class="field-textarea" id="cancelNoteInput" placeholder="Enter your reason here...">${esc(state.cancelNote)}</textarea>
            <button class="btn-pill primary full" data-action="confirm-cancel">Cancel Appointment</button>
          </div></div>
          ${bottomNav("appointments")}`;
      }

      case "add-review": {
        const doc = getDoctor(state.selectedDoctorId);
        return `${statusBar(false)}
          ${topBar("Review")}
          <div class="screen-body"><div class="screen-pad" style="align-items:center;text-align:center">
            <p style="font-size:12.5px;color:var(--dp-ink-muted);line-height:1.4">Share how your dermatology consultation went to help other DermaPulse patients choose the right specialist.</p>
            <img class="doc-avatar lg" style="width:104px;height:104px;margin-top:6px" src="${esc(doc.avatar)}" alt="${esc(doc.name)}" />
            <div>
              <div class="doc-name" style="font-size:18px">${esc(doc.name)}</div>
              <div class="doc-spec">${esc(doc.specialty)}</div>
            </div>
            <div style="display:flex;gap:8px;font-size:26px">
              ${[1, 2, 3, 4, 5].map(n => `
                <button style="color:${n <= state.reviewRating ? "var(--dp-primary)" : "var(--dp-card-tint)"}" data-star="${n}">★</button>`).join("")}
            </div>
            <textarea class="field-textarea" id="reviewTextInput" placeholder="Enter your comment here...">${esc(state.reviewText)}</textarea>
            <button class="btn-pill primary full" data-action="submit-review">Add Review</button>
          </div></div>
          ${bottomNav("appointments")}`;
      }

      case "notifications": {
        const groups = ["Today", "Yesterday", "Earlier"];
        return `${statusBar(false)}
          ${topBar("Notification", { rightHtml: `<button class="btn-pill secondary compact" data-action="mark-all-read">Mark all</button>` })}
          <div class="screen-body"><div class="screen-pad">
            ${groups.map(g => {
              const items = state.notifications.filter(n => n.group === g);
              if (!items.length) return "";
              return `<div style="display:flex;flex-direction:column;gap:8px">
                <span class="btn-pill secondary compact" style="align-self:flex-start;height:26px">${g}</span>
                ${items.map(n => `
                  <div style="display:flex;gap:11px;padding:10px 12px;border-radius:16px;background:${n.unread ? "var(--dp-card-tint)" : "var(--dp-input-tint)"};cursor:pointer" data-nav="appointments">
                    <div class="circle-icon-btn primary" style="width:36px;height:36px;flex-shrink:0">${ICONS.calendar}</div>
                    <div style="flex:1">
                      <div style="display:flex;justify-content:space-between;align-items:center">
                        <strong style="font-size:14px">${esc(n.title)}</strong>
                        <span style="font-size:11px;color:var(--dp-primary)">${esc(n.time)}</span>
                      </div>
                      <p style="font-size:11.5px;color:var(--dp-ink-muted);line-height:1.35;margin-top:3px">${esc(n.body)}</p>
                    </div>
                  </div>`).join("")}
              </div>`;
            }).join("")}
          </div></div>
          ${bottomNav("home")}`;
      }

      case "chat": {
        const doc = getDoctor(state.selectedDoctorId);
        return `${statusBar(true)}
          ${topBar(doc.shortName, {
            brand: true,
            rightHtml: `<button class="circle-icon-btn white" data-action="toast-call">${ICONS.phone}</button><button class="circle-icon-btn white" data-action="toast-video">${ICONS.video}</button>`,
          })}
          <div class="chat-messages" id="chatFeed">
            ${state.chatMessages.map(m => m.type === "audio" ? `
              <div>
                <div class="chat-bubble doctor" style="display:flex;align-items:center;gap:10px;min-width:210px">
                  <img class="avatar-sm" style="width:34px;height:34px" src="${esc(doc.avatar)}" alt="${esc(doc.shortName)}" />
                  <button class="circle-icon-btn primary" style="width:26px;height:26px;flex-shrink:0" data-action="play-voice">▶</button>
                  <div style="flex:1;height:4px;background:var(--dp-card-tint);border-radius:4px;overflow:hidden"><div style="width:62%;height:100%;background:var(--dp-primary)"></div></div>
                  <span style="font-size:10.5px;color:var(--dp-primary)">${m.duration}</span>
                </div>
                <div class="chat-time">${m.time}</div>
              </div>` : `
              <div>
                <div class="chat-bubble ${m.from}">${esc(m.text)}</div>
                <div class="chat-time ${m.from === "user" ? "right" : ""}">${m.time}</div>
              </div>`).join("")}
            ${state.chatTyping ? `<div style="font-size:12px;color:var(--dp-primary);font-weight:600">${esc(doc.shortName)} is typing...</div>` : ""}
          </div>
          <form class="chat-composer" id="chatForm">
            <input id="chatInput" type="text" placeholder="Write Here..." autocomplete="off" />
            <button type="submit" class="circle-icon-btn primary" style="width:36px;height:36px" aria-label="Send message">${ICONS.send}</button>
          </form>
          ${bottomNav("chat")}`;
      }

      case "profile": {
        const menu = [
          { icon: ICONS.user, label: "Profile", route: "edit-profile" },
          { icon: ICONS.heart, label: "Favorite", route: "favorites" },
          { icon: ICONS.wallet, label: "Payment Method", route: "payment-method" },
          { icon: ICONS.lock, label: "Privacy Policy", route: "privacy" },
          { icon: ICONS.gear, label: "Settings", route: "settings" },
          { icon: ICONS.help, label: "Help", route: "help" },
          { icon: ICONS.logout, label: "Logout", action: "open-logout" },
        ];
        return `${statusBar(false)}
          ${topBar("My Profile")}
          <div class="screen-body"><div class="screen-pad" style="align-items:center">
            <div style="position:relative">
              <img class="doc-avatar lg" style="width:94px;height:94px" src="${esc(state.patient.avatar)}" alt="${esc(state.patient.fullName)}" />
              <button class="circle-icon-btn primary" style="position:absolute;right:0;bottom:2px;width:28px;height:28px" data-nav="edit-profile" title="Edit Profile">✎</button>
            </div>
            <h3 style="font-size:21px;font-weight:700">${esc(state.patient.fullName)}</h3>
            <div style="width:100%;display:flex;flex-direction:column;gap:4px;margin-top:6px">
              ${menu.map(m => `
                <button class="profile-menu-item" ${m.route ? `data-nav="${m.route}"` : `data-action="${m.action}"`}>
                  <span class="profile-menu-icon">${m.icon}</span>
                  <span class="profile-menu-label">${m.label}</span>
                  ${m.route ? `<span style="color:var(--dp-accent-mist)">${ICONS.chevronRight}</span>` : ""}
                </button>`).join("")}
            </div>
          </div></div>
          ${bottomNav("profile")}
          ${state.showLogoutModal ? `
            <div class="modal-backdrop" data-action="close-logout">
              <div class="modal-sheet" onclick="event.stopPropagation()">
                <h3 style="font-size:22px;color:var(--dp-primary)">Logout</h3>
                <p style="font-size:14px;color:var(--dp-ink-muted)">Are you sure you want to log out of DermaPulse?</p>
                <div style="display:flex;gap:12px;margin-top:6px">
                  <button class="btn-pill secondary full" style="font-size:16px" data-action="close-logout">Cancel</button>
                  <button class="btn-pill primary full" style="font-size:16px" data-nav="welcome">Yes, Logout</button>
                </div>
              </div>
            </div>` : ""}`;
      }

      case "edit-profile":
        return `${statusBar(false)}
          ${topBar("Profile")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <div style="display:flex;justify-content:center;margin-bottom:4px">
              <img class="doc-avatar lg" style="width:90px;height:90px" src="${esc(state.patient.avatar)}" alt="${esc(state.patient.fullName)}" />
            </div>
            <div class="field-group"><label class="field-label">Full Name</label><input class="field-input" id="epName" value="${esc(state.patient.fullName)}" /></div>
            <div class="field-group"><label class="field-label">Phone Number</label><input class="field-input" id="epPhone" value="${esc(state.patient.phone)}" /></div>
            <div class="field-group"><label class="field-label">Email</label><input class="field-input" id="epEmail" value="${esc(state.patient.email)}" /></div>
            <div class="field-group"><label class="field-label">Date Of Birth</label><input class="field-input" id="epDob" value="${esc(state.patient.dob)}" /></div>
            <div style="margin-top:10px"><button class="btn-pill primary full" data-action="save-profile">Update Profile</button></div>
          </div></div>`;

      case "settings":
        return `${statusBar(false)}
          ${topBar("Settings")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <button class="profile-menu-item" data-nav="notif-settings">
              <span class="profile-menu-icon">${ICONS.bell}</span>
              <span class="profile-menu-label">Notification Setting</span>
              <span style="color:var(--dp-primary)">${ICONS.chevronRight}</span>
            </button>
            <button class="profile-menu-item" data-nav="password-manager">
              <span class="profile-menu-icon">${ICONS.lock}</span>
              <span class="profile-menu-label">Password Manager</span>
              <span style="color:var(--dp-primary)">${ICONS.chevronRight}</span>
            </button>
            <button class="profile-menu-item" data-action="delete-account">
              <span class="profile-menu-icon" style="color:var(--dp-danger)">${ICONS.user}</span>
              <span class="profile-menu-label">Delete Account</span>
              <span style="color:var(--dp-primary)">${ICONS.chevronRight}</span>
            </button>
          </div></div>`;

      case "notif-settings":
        return `${statusBar(false)}
          ${topBar("Notification Setting")}
          <div class="screen-body"><div class="screen-pad no-nav">
            ${Object.entries(state.notifPrefs).map(([label, on]) => `
              <div class="toggle-row">
                <span style="font-size:15px;font-weight:500">${esc(label)}</span>
                <button class="toggle-switch ${on ? "on" : ""}" data-toggle-pref="${esc(label)}" aria-pressed="${on}"></button>
              </div>`).join("")}
          </div></div>`;

      case "password-manager":
        return `${statusBar(false)}
          ${topBar("Password Manager")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <div class="field-group">
              <label class="field-label">Current Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div class="field-group">
              <label class="field-label">New Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div class="field-group">
              <label class="field-label">Confirm New Password</label>
              <input class="field-input" type="password" value="••••••••••••" />
            </div>
            <div style="margin-top:24px"><button class="btn-pill primary full" data-action="change-pass">Change Password</button></div>
          </div></div>`;

      case "privacy":
        return `${statusBar(false)}
          ${topBar("Privacy Policy")}
          <div class="screen-body"><div class="screen-pad no-nav">
            <span style="font-size:12px;font-weight:600;color:var(--dp-primary-soft)">Last updated: 29/12/2026</span>
            <p style="font-size:13px;line-height:1.5;color:var(--dp-ink-muted)">DermaPulse safeguards your clinical dermatology records, skin photos, and consultation notes using end-to-end encryption under strict medical privacy standards. We only share health information with your chosen board-certified specialist and authorized care partners with your explicit consent.</p>
            <h4 style="color:var(--dp-primary);font-size:16px;margin-top:6px">Terms &amp; Conditions</h4>
            <ol style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.5;color:var(--dp-ink-muted)">
              <li>You control appointment records, photo uploads, and messaging permissions at all times.</li>
              <li>Billing details are tokenized securely and never stored in plain text.</li>
              <li>You may export or delete your clinical profile from Settings whenever needed.</li>
              <li>Our clinic support desk responds to privacy requests within 24 hours.</li>
            </ol>
          </div></div>`;

      case "help": {
        const fq = state.faqSearch.trim().toLowerCase();
        const faqs = DATA.faqs.filter(f => !fq || f.q.toLowerCase().includes(fq) || f.a.toLowerCase().includes(fq));
        const channels = [
          { name: "Customer Service", detail: "24/7 India Clinic Support Desk" },
          { name: "Website", detail: "dermapulse.in" },
          { name: "WhatsApp", detail: "+91 98200 45120" },
          { name: "Instagram", detail: "@dermapulse.india" },
        ];
        return `${statusBar(true)}
          <div style="background:var(--dp-primary);color:#FFFFFF;padding:12px 24px 18px">
            <div style="display:flex;align-items:center;margin-bottom:10px">
              <button class="back-btn" style="color:#FFFFFF" data-action="back">${ICONS.back}</button>
              <h2 class="top-title" style="color:#FFFFFF">Help Center</h2>
              <span style="width:34px"></span>
            </div>
            <p style="text-align:center;font-size:13px;opacity:0.9;margin-bottom:10px">How Can We Help You?</p>
            <div class="search-pill" style="background:#FFFFFF">
              <span style="color:var(--dp-primary);display:grid;place-items:center;margin-left:6px">${ICONS.search}</span>
              <input id="faqSearchInput" type="text" placeholder="Search..." value="${esc(state.faqSearch)}" />
            </div>
          </div>
          <div class="seg-tabs" style="padding-top:12px">
            <button class="seg-tab ${state.helpTab === "faq" ? "active" : ""}" data-help-tab="faq">FAQ</button>
            <button class="seg-tab ${state.helpTab === "contact" ? "active" : ""}" data-help-tab="contact">Contact Us</button>
          </div>
          <div class="screen-body"><div class="screen-pad no-nav">
            ${state.helpTab === "faq" ? faqs.map((f, i) => `
              <div class="faq-item">
                <button class="faq-q" data-faq-idx="${i}">
                  <span>${esc(f.q)}</span>
                  <span style="color:var(--dp-primary)">${state.openFaqIdx === i ? "▴" : "▾"}</span>
                </button>
                ${state.openFaqIdx === i ? `<div class="faq-a">${esc(f.a)}</div>` : ""}
              </div>`).join("") : channels.map(ch => `
              <button class="profile-menu-item" data-action="toast-contact" data-contact="${esc(ch.name)}">
                <span class="profile-menu-icon">${ICONS.help}</span>
                <span class="profile-menu-label">${esc(ch.name)}<small style="display:block;font-size:11px;color:var(--dp-ink-muted)">${esc(ch.detail)}</small></span>
                <span style="color:var(--dp-primary)">${ICONS.chevronRight}</span>
              </button>`).join("")}
          </div></div>`;
      }

      default:
        return "";
    }
  }

  // ---------- Render Wirepipeline Rail & Visual Board ----------
  function renderRail() {
    const rail = document.getElementById("pipelineRail");
    rail.innerHTML = `
      <div class="rail-brand">
        <img src="./assets/icons/dermapulse-mark-white.svg" alt="DermaPulse" />
        <div>
          <h1>DermaPulse</h1>
          <p>Dermatology Clinic · 37-Frame System</p>
        </div>
      </div>
      <div class="rail-mode-bar">
        <button class="rail-mode-btn ${state.viewMode === "prototype" ? "active" : ""}" data-view-mode="prototype">Live Prototype</button>
        <button class="rail-mode-btn ${state.viewMode === "wireflow" ? "active" : ""}" data-view-mode="wireflow">Wirepipelines</button>
      </div>
      ${DATA.pipelines.map(p => `
        <div class="pipeline-group">
          <div class="pipeline-group-title">
            <span class="pipeline-group-num">${p.code}</span>
            <span>${esc(p.title)}</span>
          </div>
          <div class="pipeline-steps">
            ${p.steps.map(s => `
              <button class="pipe-node ${state.route === s.route ? "active" : ""}" data-jump="${s.route}">
                <span>${esc(s.title)}</span>
                <span class="code">${s.code}</span>
              </button>`).join("")}
          </div>
        </div>`).join("")}
      <div class="rail-footer">
        <span class="token-dot-chip"><i style="background:#0F768A"></i>#0F768A</span>
        <span class="token-dot-chip"><i style="background:#D2ECF1"></i>#D2ECF1</span>
        <span class="token-dot-chip"><i style="background:#ECF6F8"></i>#ECF6F8</span>
        <span class="token-dot-chip"><i style="background:#0B1B24"></i>#0B1B24</span>
      </div>`;
  }

  function renderWireflowBoard() {
    const board = document.getElementById("wireflowBoard");
    board.classList.toggle("visible", state.viewMode === "wireflow");
    board.innerHTML = DATA.pipelines.map(p => `
      <section class="wf-lane">
        <div class="wf-lane-head">
          <h3><span>PIPELINE ${p.code}</span> ${esc(p.title)}</h3>
          <span style="font-size:12px;color:var(--dp-primary);font-weight:600">${p.steps.length} interactive screens</span>
        </div>
        <div class="wf-nodes-row">
          ${p.steps.map((s, idx) => `
            <button class="wf-card ${state.route === s.route ? "active" : ""}" data-jump="${s.route}">
              <div class="wf-code">${s.code}</div>
              <div class="wf-title">${esc(s.title)}</div>
            </button>
            ${idx < p.steps.length - 1 ? `<span class="wf-arrow">${esc(s.edge || "Next")}</span>` : ""}
          `).join("")}
        </div>
      </section>`).join("");
  }

  function renderAll() {
    renderRail();
    renderWireflowBoard();

    const phone = document.getElementById("phoneViewport");
    phone.classList.toggle("hidden", state.viewMode !== "prototype");
    phone.innerHTML = renderScreen();
    renderToast();

    const meta = routeMeta();
    const pill = document.getElementById("activeRoutePill");
    if (pill) {
      pill.innerHTML = `<span class="badge">${meta.step.code}</span> <span>${esc(meta.pipeline.title)} → ${esc(meta.step.title)}</span>`;
    }

    // Bind live inputs that need input listeners
    const homeSearch = document.getElementById("homeSearchInput");
    if (homeSearch) {
      homeSearch.addEventListener("input", (e) => {
        state.homeSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderAll();
        const el = document.getElementById("homeSearchInput");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
    }

    const faqSearch = document.getElementById("faqSearchInput");
    if (faqSearch) {
      faqSearch.addEventListener("input", (e) => {
        state.faqSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderAll();
        const el = document.getElementById("faqSearchInput");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
    }

    // Live virtual card preview bindings
    const ccHolder = document.getElementById("ccHolder");
    const ccNumber = document.getElementById("ccNumber");
    const ccExpiry = document.getElementById("ccExpiry");
    if (ccHolder) ccHolder.addEventListener("input", e => { state.booking.cardHolder = e.target.value; document.getElementById("vcHolder").textContent = e.target.value || "CARD HOLDER"; });
    if (ccNumber) ccNumber.addEventListener("input", e => { state.booking.cardNumber = e.target.value; document.getElementById("vcNum").textContent = e.target.value || "0000 0000 0000 0000"; });
    if (ccExpiry) ccExpiry.addEventListener("input", e => { state.booking.expiry = e.target.value; document.getElementById("vcExp").textContent = e.target.value || "MM/YY"; });

    // Chat form submission
    const chatForm = document.getElementById("chatForm");
    if (chatForm) {
      const feed = document.getElementById("chatFeed");
      if (feed) feed.scrollTop = feed.scrollHeight;
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = document.getElementById("chatInput");
        const txt = inp.value.trim();
        if (!txt) return;
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        state.chatMessages.push({ from: "user", text: txt, time: timeStr });
        state.chatTyping = true;
        renderAll();
        setTimeout(() => {
          state.chatTyping = false;
          state.chatMessages.push({
            from: "doctor",
            text: "Thank you for the update! I have noted that in your DermaPulse chart and we will review it during your consultation.",
            time: timeStr,
          });
          if (state.route === "chat") renderAll();
        }, 900);
      });
    }
  }

  // ---------- Delegated Event Handler ----------
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-nav],[data-jump],[data-view-mode],[data-action],[data-week-day],[data-open-doc],[data-doc-info],[data-toggle-fav],[data-sort],[data-fav-tab],[data-open-service],[data-cal-day],[data-book-day],[data-slot],[data-booking-for],[data-bk-gender],[data-pay-method],[data-apt-tab],[data-apt-details],[data-apt-cancel],[data-rebook-doc],[data-review-doc],[data-cancel-reason],[data-star],[data-toggle-pref],[data-help-tab],[data-faq-idx],[data-toggle-pwd]");
    if (!el) return;

    if (el.dataset.viewMode) {
      state.viewMode = el.dataset.viewMode;
      renderAll();
      return;
    }
    if (el.dataset.jump) {
      navigate(el.dataset.jump, { viewMode: "prototype" });
      return;
    }
    if (el.dataset.toggleFav) {
      e.stopPropagation();
      const doc = getDoctor(el.dataset.toggleFav);
      doc.favorite = !doc.favorite;
      showToast(doc.favorite ? `Saved ${doc.shortName} to Favorites` : `Removed ${doc.shortName} from Favorites`);
      renderAll();
      return;
    }
    if (el.dataset.docInfo) {
      e.stopPropagation();
      state.selectedDoctorId = el.dataset.docInfo;
      navigate("doctor-info");
      return;
    }
    if (el.dataset.openDoc) {
      state.selectedDoctorId = el.dataset.openDoc;
      navigate("doctor-profile");
      return;
    }
    if (el.dataset.weekDay) {
      state.selectedWeekDay = Number(el.dataset.weekDay);
      renderAll();
      return;
    }
    if (el.dataset.sort) {
      state.doctorSort = el.dataset.sort;
      renderAll();
      return;
    }
    if (el.dataset.favTab) {
      state.favTab = el.dataset.favTab;
      renderAll();
      return;
    }
    if (el.dataset.openService !== undefined) {
      const idx = Number(el.dataset.openService);
      state.openServiceIdx = state.openServiceIdx === idx ? -1 : idx;
      renderAll();
      return;
    }
    if (el.dataset.calDay) {
      const day = Number(el.dataset.calDay);
      if (day >= 22) {
        state.booking.day = day;
        navigate("schedule");
      }
      return;
    }
    if (el.dataset.bookDay) {
      state.booking.day = Number(el.dataset.bookDay);
      renderAll();
      return;
    }
    if (el.dataset.slot) {
      state.booking.time = el.dataset.slot;
      renderAll();
      return;
    }
    if (el.dataset.bookingFor) {
      state.booking.bookingFor = el.dataset.bookingFor;
      if (el.dataset.bookingFor === "Yourself") state.booking.patientName = state.patient.fullName;
      renderAll();
      return;
    }
    if (el.dataset.bkGender) {
      state.booking.gender = el.dataset.bkGender;
      renderAll();
      return;
    }
    if (el.dataset.payMethod) {
      state.booking.paymentMethod = el.dataset.payMethod;
      renderAll();
      return;
    }
    if (el.dataset.aptTab) {
      state.aptTab = el.dataset.aptTab;
      renderAll();
      return;
    }
    if (el.dataset.aptDetails) {
      const apt = state.appointments.find(a => a.id === el.dataset.aptDetails);
      if (apt) {
        state.selectedDoctorId = apt.doctorId;
        state.booking.patientName = apt.patientName;
        state.booking.bookingFor = apt.bookingFor;
        state.booking.age = apt.age;
        state.booking.gender = apt.gender;
        state.booking.problem = apt.problem;
      }
      navigate("details");
      return;
    }
    if (el.dataset.aptCancel) {
      state.activeAppointmentId = el.dataset.aptCancel;
      navigate("cancel-appointment");
      return;
    }
    if (el.dataset.rebookDoc) {
      state.selectedDoctorId = el.dataset.rebookDoc;
      navigate("schedule");
      return;
    }
    if (el.dataset.reviewDoc) {
      state.selectedDoctorId = el.dataset.reviewDoc;
      navigate("add-review");
      return;
    }
    if (el.dataset.cancelReason) {
      state.cancelReason = el.dataset.cancelReason;
      renderAll();
      return;
    }
    if (el.dataset.star) {
      state.reviewRating = Number(el.dataset.star);
      renderAll();
      return;
    }
    if (el.dataset.togglePref) {
      const k = el.dataset.togglePref;
      state.notifPrefs[k] = !state.notifPrefs[k];
      renderAll();
      return;
    }
    if (el.dataset.helpTab) {
      state.helpTab = el.dataset.helpTab;
      renderAll();
      return;
    }
    if (el.dataset.faqIdx !== undefined) {
      const i = Number(el.dataset.faqIdx);
      state.openFaqIdx = state.openFaqIdx === i ? -1 : i;
      renderAll();
      return;
    }
    if (el.dataset.togglePwd) {
      const inp = document.getElementById(el.dataset.togglePwd);
      if (inp) inp.type = inp.type === "password" ? "text" : "password";
      return;
    }
    if (el.dataset.nav) {
      navigate(el.dataset.nav);
      return;
    }

    switch (el.dataset.action) {
      case "back":
        goBack();
        break;
      case "complete-signup": {
        const n = document.getElementById("suName")?.value.trim();
        const em = document.getElementById("suEmail")?.value.trim();
        if (n) state.patient.fullName = n;
        if (em) state.patient.email = em;
        showToast("Welcome to DermaPulse!");
        navigate("home");
        break;
      }
      case "reset-pass":
        showToast("Password updated securely");
        navigate("login");
        break;
      case "save-schedule": {
        state.booking.patientName = document.getElementById("bkName")?.value.trim() || state.booking.patientName;
        state.booking.age = document.getElementById("bkAge")?.value.trim() || state.booking.age;
        state.booking.problem = document.getElementById("bkProblem")?.value.trim() || state.booking.problem;
        navigate("details");
        break;
      }
      case "save-card":
        state.booking.paymentMethod = "RuPay Card";
        showToast("Payment card saved");
        navigate("review-summary");
        break;
      case "pay-now": {
        const doc = getDoctor(state.selectedDoctorId);
        state.appointments.unshift({
          id: "apt-" + Date.now(),
          doctorId: doc.id,
          status: "upcoming",
          date: `${state.booking.day} Oct 2026`,
          time: `${state.booking.time} - +30m`,
          patientName: state.booking.patientName,
          bookingFor: state.booking.bookingFor,
          age: state.booking.age,
          gender: state.booking.gender,
          problem: state.booking.problem,
        });
        state.aptTab = "upcoming";
        navigate("payment-success");
        break;
      }
      case "confirm-cancel": {
        const apt = state.appointments.find(a => a.id === state.activeAppointmentId);
        if (apt) apt.status = "cancelled";
        state.aptTab = "cancelled";
        showToast("Appointment cancelled & refund initiated");
        navigate("appointments");
        break;
      }
      case "submit-review":
        showToast("Thank you for rating your DermaPulse specialist!");
        state.aptTab = "complete";
        navigate("appointments");
        break;
      case "mark-all-read":
        state.notifications.forEach(n => { n.unread = false; });
        showToast("All notifications marked as read");
        renderAll();
        break;
      case "open-logout":
        state.showLogoutModal = true;
        renderAll();
        break;
      case "close-logout":
        state.showLogoutModal = false;
        renderAll();
        break;
      case "save-profile": {
        state.patient.fullName = document.getElementById("epName")?.value.trim() || state.patient.fullName;
        state.patient.phone = document.getElementById("epPhone")?.value.trim() || state.patient.phone;
        state.patient.email = document.getElementById("epEmail")?.value.trim() || state.patient.email;
        state.patient.dob = document.getElementById("epDob")?.value.trim() || state.patient.dob;
        showToast("Profile updated");
        navigate("profile");
        break;
      }
      case "change-pass":
        showToast("Password changed successfully");
        navigate("settings");
        break;
      case "delete-account":
        showToast("Account deletion requires email confirmation");
        break;
      case "toast-call":
        showToast("Starting encrypted voice consultation...");
        break;
      case "toast-video":
        showToast("Connecting HD dermatology video room...");
        break;
      case "toast-confirmed":
        showToast("Appointment attendance confirmed");
        break;
      case "play-voice":
        showToast("Playing Dr. Meera's voice note (02:50)...");
        break;
      case "toast-contact":
        showToast(`Opening ${el.dataset.contact || "Support"}...`);
        break;
    }
  });

  // Boot
  renderAll();
})();
