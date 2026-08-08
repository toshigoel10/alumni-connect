/* ============================================================
   ALUMNI CONNECT — SHARED SCRIPT
   Small, dependency-free helpers used across every page.
   Requires data.js to be loaded first (for SAMPLE_DATA / getBotReply).
   Organized in sections so it's easy to find what you need.
   ============================================================ */

/* ---------- 1. NAVBAR SCROLL SHADOW ---------- */
function initNavbarScroll() {
  const nav = document.querySelector(".site-navbar");
  if (!nav) return;
  const onScroll = () => {
    nav.style.boxShadow = window.scrollY > 8
      ? "0 4px 20px rgba(11,61,145,0.10)"
      : "0 1px 0 var(--border)";
  };
  window.addEventListener("scroll", onScroll);
  onScroll();
}

/* ---------- 2. SCROLL REVEAL ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!items.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((item) => observer.observe(item));
}

/* ---------- 3. NETWORK MOTIF (SVG generator) ----------
   Draws the dotted node/line graph used in the hero and dividers.
   Generated with JS (rather than a static image) so it can be
   reused at any size across pages with slight randomised variation.
   Marked aria-hidden since it's purely decorative. */
function drawNetworkField(containerId, nodeCount = 26) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.setAttribute("aria-hidden", "true");
  el.setAttribute("focusable", "false");

  const w = 1000, h = 700;
  const points = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
  }));

  let lines = "";
  points.forEach((p, i) => {
    const distances = points
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    distances.forEach((o) => {
      const q = points[o.j];
      lines += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" />`;
    });
  });

  let nodes = "";
  points.forEach((p, i) => {
    const isPulse = i % 6 === 0;
    nodes += `<circle class="node ${isPulse ? "pulse" : ""}" cx="${p.x}" cy="${p.y}" r="${isPulse ? 4 : 2.5}" />`;
  });

  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${lines}${nodes}</svg>`;
}

/* ---------- 4. SIDEBAR TOGGLE (app shell pages) ---------- */
function initSidebarToggle() {
  const toggleBtns = document.querySelectorAll(".sidebar-toggle-btn");
  const sidebar = document.querySelector(".app-sidebar");
  const backdrop = document.querySelector(".sidebar-backdrop");
  if (!sidebar) return;

  let lastToggle = null;

  const open = (btn) => {
    lastToggle = btn;
    sidebar.classList.add("show");
    backdrop?.classList.add("show");
    toggleBtns.forEach((b) => b.setAttribute("aria-expanded", "true"));
    sidebar.querySelector(".side-link")?.focus();
  };

  const close = () => {
    sidebar.classList.remove("show");
    backdrop?.classList.remove("show");
    toggleBtns.forEach((b) => b.setAttribute("aria-expanded", "false"));
    lastToggle?.focus();
  };

  toggleBtns.forEach((btn) => {
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "appSidebar");
    btn.setAttribute("aria-label", "Toggle navigation menu");
    btn.addEventListener("click", () => {
      sidebar.classList.contains("show") ? close() : open(btn);
    });
  });

  backdrop?.addEventListener("click", close);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("show")) close();
  });
}

/* ---------- 5. ACTIVE SIDEBAR / NAV LINK ---------- */
function markActiveLink(selector) {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(selector).forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------- 6. UTILITIES ---------- */
function debounce(fn, wait = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(field, message) {
  if (!field) return;
  let hint = field.parentElement.querySelector(".field-error");
  if (!hint) {
    hint = document.createElement("div");
    hint.className = "field-error";
    hint.id = `${field.id || field.name}-error`;
    field.insertAdjacentElement("afterend", hint);
  }
  if (message) {
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", hint.id);
    hint.textContent = message;
  } else {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    hint.textContent = "";
  }
}

function showGridLoading(targetId, count = 6) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.setAttribute("aria-busy", "true");
  const card = `
    <div class="col-md-6 col-lg-4">
      <div class="card-soft p-4 h-100 skeleton-card">
        <div class="skeleton-line w-40 mb-3" style="height:46px;width:46px;border-radius:50%;"></div>
        <div class="skeleton-line w-70 mb-2"></div>
        <div class="skeleton-line w-50 mb-3"></div>
        <div class="skeleton-line w-100"></div>
      </div>
    </div>`;
  el.innerHTML = card.repeat(count);
}

function loadWithSkeleton(targetId, renderFn, { count = 6, delay = 400 } = {}) {
  showGridLoading(targetId, count);
  setTimeout(() => {
    const el = document.getElementById(targetId);
    renderFn();
    el?.setAttribute("aria-busy", "false");
  }, delay);
}

/* ---------- AUTH GUARD (protects app/ pages) ---------- */
function requireAuth() {
  const authData = localStorage.getItem("alumniAuth");
  if (!authData) {
    window.location.href = "../login.html";
    return null;
  }
  try {
    return JSON.parse(authData);
  } catch {
    window.location.href = "../login.html";
    return null;
  }
}

function applyUserToSidebar(user) {
  if (!user) return;
  const initials = (user.fullName || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  document.querySelectorAll(".sidebar-user .avatar-circle").forEach((el) => (el.textContent = initials));
  document.querySelectorAll(".app-topbar .avatar-circle").forEach((el) => (el.textContent = initials));
  document.querySelectorAll(".sidebar-user .fw-semibold").forEach((el) => (el.textContent = user.fullName || "User"));
  document.querySelectorAll(".sidebar-user p.small[style]").forEach((el) => {
    if (user.batch) el.textContent = `Batch of ${user.batch}`;
  });
}

function logout() {
  localStorage.removeItem("alumniAuth");
  window.location.href = "../login.html";
}

/* ---------- 7. FORM VALIDATION ---------- */
function initFormValidation(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  function validateField(field) {
    if (!field) return true;
    const value = field.value.trim();

    if (field.hasAttribute("required") && !value) {
      setFieldError(field, "This field is required.");
      return false;
    }
    if (field.type === "email" && value && !EMAIL_RE.test(value)) {
      setFieldError(field, "Enter a valid email address.");
      return false;
    }
    if (field.type === "password" && field.name === "password" && value && value.length < 6) {
      setFieldError(field, "Password must be at least 6 characters.");
      return false;
    }
    if (field.name === "confirm_password") {
      const password = form.querySelector('input[name="password"]');
      if (value && password && value !== password.value) {
        setFieldError(field, "Passwords do not match.");
        return false;
      }
    }
    setFieldError(field, "");
    return true;
  }

  form.querySelectorAll("input").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll("input").forEach((field) => {
      if (!validateField(field)) valid = false;
    });

    const feedback = form.querySelector(".form-feedback");
    const submitBtn = form.querySelector('button[type="submit"]');

    if (!valid) {
      if (feedback) {
        feedback.textContent = "Please fix the highlighted fields above.";
        feedback.className = "form-feedback text-danger mt-3 fw-semibold";
      }
      form.querySelector(".is-invalid")?.focus();
      return;
    }

    const password = form.querySelector('input[name="password"]');
    const payload = {
      email: form.querySelector('input[name="email"]')?.value.trim(),
      password: password?.value,
      fullName: form.querySelector('input[name="fullname"]')?.value.trim(),
      batch: form.querySelector('input[name="batch"]')?.value.trim()
    };

    if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.originalText = submitBtn.textContent; submitBtn.textContent = "Please wait…"; }
    if (feedback) {
      feedback.textContent = formId === "loginForm" ? "Signing you in..." : "Creating your account...";
      feedback.className = "form-feedback text-info mt-3 fw-semibold";
    }

    try {
      const res = await fetch(formId === "loginForm" ? "/api/login" : "/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Request failed");
      }
      if (feedback) {
        feedback.textContent = formId === "loginForm" ? "Welcome back! Redirecting..." : "Account created! Redirecting...";
        feedback.className = "form-feedback text-success mt-3 fw-semibold";
      }
      localStorage.setItem("alumniAuth", JSON.stringify(data.user));
      setTimeout(() => { window.location.href = "app/dashboard.html"; }, 900);
    } catch (error) {
      if (feedback) {
        feedback.textContent = error.message || "Something went wrong. Please try again.";
        feedback.className = "form-feedback text-danger mt-3 fw-semibold";
      }
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.originalText; }
    }
  });
}

/* ---------- 8. CHATBOT LOGIC ---------- */
function appendChatBubble(container, text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${sender}`;
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const withBold = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  bubble.innerHTML = withBold;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
  return bubble;
}

function initChatbot() {
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const window_ = document.getElementById("chatWindow");
  if (!form || !window_) return;

  window_.setAttribute("aria-live", "polite");
  window_.setAttribute("role", "log");
  input?.setAttribute("aria-label", "Type your message to the AI assistant");

  const sendBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    appendChatBubble(window_, text, "user");
    input.value = "";
    input.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    const typing = document.createElement("div");
    typing.className = "chat-bubble bot typing-dots";
    typing.setAttribute("aria-label", "Assistant is typing");
    typing.innerHTML = "<span></span><span></span><span></span>";
    window_.appendChild(typing);
    window_.scrollTop = window_.scrollHeight;

    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    })
      .then((res) => res.json())
      .then((data) => {
        typing.remove();
        const reply = data.success ? data.reply : "Sorry, something went wrong. Please try again.";
        appendChatBubble(window_, reply, "bot");
      })
      .catch(() => {
        typing.remove();
        appendChatBubble(window_, "Sorry, I couldn't connect right now. Please try again.", "bot");
      })
      .finally(() => {
        input.disabled = false;
        if (sendBtn) sendBtn.disabled = false;
        input.focus();
      });
  });

  document.querySelectorAll(".chat-suggestions button").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.textContent;
      form.dispatchEvent(new Event("submit"));
    });
  });
}

/* ---------- 9. CARD RENDERERS ---------- */
function renderAlumniCards(target, data) {
  const el = document.getElementById(target);
  if (!el) return;
  const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");

  el.innerHTML = data.map((a) => {
    const isConnected = auth && (a.connectedBy || []).includes(auth.id);
    return `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="card-soft p-4 h-100">
        <div class="d-flex align-items-center gap-3 mb-3">
          <div class="avatar-circle" aria-hidden="true">${a.initials}</div>
          <div>
            <h6 class="mb-0">${a.name}</h6>
            <small class="text-soft">Batch of ${a.grad}</small>
          </div>
        </div>
        <p class="mb-1 fw-semibold small">${a.role}</p>
        <p class="mb-3 text-soft small"><i class="bi bi-building me-1" aria-hidden="true"></i>${a.company} &nbsp; <i class="bi bi-geo-alt ms-1 me-1" aria-hidden="true"></i>${a.location}</p>
        <div class="mb-3">${(a.tags || []).map((t) => `<span class="tag-pill me-1">${t}</span>`).join("")}</div>
        <button class="btn ${isConnected ? "btn-brand" : "btn-outline-brand"} btn-sm w-100 connect-btn" data-alumni-id="${a._id}" ${isConnected ? "disabled" : ""}>
          ${isConnected ? "Connected ✓" : `Connect with ${a.name}`}
        </button>
      </div>
    </div>`;
  }).join("");

  el.querySelectorAll(".connect-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");
      if (!auth) return;
      btn.disabled = true;
      btn.textContent = "Connecting...";
      try {
        const res = await fetch(`/api/alumni/${btn.dataset.alumniId}/connect`, {
          method: "POST",
          headers: { Authorization: `Bearer ${auth.id}` }
        });
        const result = await res.json();
        if (result.success) {
          btn.textContent = "Connected ✓";
          btn.classList.remove("btn-outline-brand");
          btn.classList.add("btn-brand");
        } else {
          btn.disabled = false;
          btn.textContent = "Try again";
        }
      } catch {
        btn.disabled = false;
        btn.textContent = "Try again";
      }
    });
  });

  initScrollReveal();
}

function renderEventCards(target, data) {
  const el = document.getElementById(target);
  if (!el) return;
  const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");

  el.innerHTML = data.map((ev) => {
    const isRegistered = auth && (ev.registeredUsers || []).includes(auth.id);
    return `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="card-soft p-4 h-100 d-flex flex-column">
        <span class="tag-pill mb-3 align-self-start">${ev.tag}</span>
        <h6 class="mb-2">${ev.title}</h6>
        <p class="text-soft small mb-1"><i class="bi bi-calendar3 me-1" aria-hidden="true"></i>${ev.date} · ${ev.time}</p>
        <p class="text-soft small mb-3"><i class="bi bi-geo-alt me-1" aria-hidden="true"></i>${ev.mode}</p>
        <p class="mono small text-blue mb-3">${ev.attendees} attending</p>
        <button class="btn ${isRegistered ? "btn-outline-brand" : "btn-brand"} btn-sm mt-auto register-btn" data-event-id="${ev._id}" ${isRegistered ? "disabled" : ""}>
          ${isRegistered ? "Registered ✓" : `Register for ${ev.title}`}
        </button>
      </div>
    </div>`;
  }).join("");

  el.querySelectorAll(".register-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");
      if (!auth) return;
      btn.disabled = true;
      btn.textContent = "Registering...";
      try {
        const res = await fetch(`/api/events/${btn.dataset.eventId}/register`, {
          method: "POST",
          headers: { Authorization: `Bearer ${auth.id}` }
        });
        const result = await res.json();
        if (result.success) {
          btn.textContent = "Registered ✓";
          btn.classList.remove("btn-brand");
          btn.classList.add("btn-outline-brand");
        } else {
          btn.disabled = false;
          btn.textContent = "Try again";
        }
      } catch {
        btn.disabled = false;
        btn.textContent = "Try again";
      }
    });
  });

  initScrollReveal();
}
function renderJobCards(target, data) {
  const el = document.getElementById(target);
  if (!el) return;
  const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");

  el.innerHTML = data.map((j) => {
    const isApplied = auth && (j.appliedBy || []).includes(auth.id);
    return `
    <div class="col-12 reveal">
      <div class="card-soft p-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-tile" aria-hidden="true"><i class="bi bi-briefcase"></i></div>
          <div>
            <h6 class="mb-1">${j.title}</h6>
            <p class="text-soft small mb-1">${j.company} · ${j.location}</p>
            <span class="tag-pill">${j.type}</span>
            <span class="text-soft small ms-2">Referred by ${j.referrer} · ${j.posted}</span>
          </div>
        </div>
        <button class="btn ${isApplied ? "btn-brand" : "btn-outline-brand"} btn-sm apply-btn" data-job-id="${j._id}" ${isApplied ? "disabled" : ""}>
          ${isApplied ? "Applied ✓" : `Apply to ${j.title}`}
        </button>
      </div>
    </div>`;
  }).join("");

  el.querySelectorAll(".apply-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");
      if (!auth) return;
      btn.disabled = true;
      btn.textContent = "Applying...";
      try {
        const res = await fetch(`/api/jobs/${btn.dataset.jobId}/apply`, {
          method: "POST",
          headers: { Authorization: `Bearer ${auth.id}` }
        });
        const result = await res.json();
        if (result.success) {
          btn.textContent = "Applied ✓";
          btn.classList.remove("btn-outline-brand");
          btn.classList.add("btn-brand");
        } else {
          btn.disabled = false;
          btn.textContent = "Try again";
        }
      } catch {
        btn.disabled = false;
        btn.textContent = "Try again";
      }
    });
  });

  initScrollReveal();
}

function renderMentorCards(target, data) {
  const el = document.getElementById(target);
  if (!el) return;
  const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");

  el.innerHTML = data.map((m) => {
    const isRequested = auth && (m.requestedBy || []).includes(auth.id);
    return `
    <div class="col-md-6 reveal">
      <div class="card-soft p-4 h-100">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div class="d-flex align-items-center gap-3">
            <div class="avatar-circle" aria-hidden="true">${m.initials}</div>
            <div>
              <h6 class="mb-0">${m.name}</h6>
              <small class="text-soft">${m.role}</small>
            </div>
          </div>
          <span class="match-score">${m.match}% match</span>
        </div>
        <p class="text-soft small mb-3"><i class="bi bi-stars me-1" aria-hidden="true"></i>${m.expertise}</p>
        <button class="btn ${isRequested ? "btn-outline-brand" : "btn-brand"} btn-sm w-100 request-btn" data-mentor-id="${m._id}" ${isRequested ? "disabled" : ""}>
          ${isRequested ? "Requested ✓" : `Request Mentorship from ${m.name}`}
        </button>
      </div>
    </div>`;
  }).join("");

  el.querySelectorAll(".request-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const auth = JSON.parse(localStorage.getItem("alumniAuth") || "null");
      if (!auth) return;
      btn.disabled = true;
      btn.textContent = "Sending request...";
      try {
        const res = await fetch(`/api/mentors/${btn.dataset.mentorId}/request`, {
          method: "POST",
          headers: { Authorization: `Bearer ${auth.id}` }
        });
        const result = await res.json();
        if (result.success) {
          btn.textContent = "Requested ✓";
          btn.classList.remove("btn-brand");
          btn.classList.add("btn-outline-brand");
        } else {
          btn.disabled = false;
          btn.textContent = "Try again";
        }
      } catch {
        btn.disabled = false;
        btn.textContent = "Try again";
      }
    });
  });

  initScrollReveal();
}

/* ---------- 10. JOBS PAGE FILTERS ---------- */
async function initJobsPage() {
  const searchInput = document.getElementById("searchJobs");
  const typeSelect = document.getElementById("filterType");
  const locationSelect = document.getElementById("filterLocation");
  const jobsGrid = document.getElementById("jobsGrid");
  if (!jobsGrid) return;

  showGridLoading("jobsGrid", 4);

  let JOBS_DATA = [];
  try {
    const res = await fetch("/api/jobs");
    const data = await res.json();
    JOBS_DATA = data.jobs || [];
  } catch (err) {
    jobsGrid.innerHTML = `
      <div class="col-12">
        <div class="card-soft p-5 text-center">
          <h6 class="mb-2">Couldn't load jobs</h6>
          <p class="text-soft mb-0">Please check your connection and try again.</p>
        </div>
      </div>`;
    return;
  }

  const locations = [...new Set(JOBS_DATA.map((job) => job.location))].sort();
  locations.forEach((location) => {
    const option = document.createElement("option");
    option.value = location;
    option.textContent = location;
    locationSelect?.appendChild(option);
  });

  const renderFilteredJobs = () => {
    const query = searchInput?.value.trim().toLowerCase() || "";
    const typeValue = typeSelect?.value || "all";
    const locationValue = locationSelect?.value || "all";

    const filtered = JOBS_DATA.filter((job) => {
      const matchesQuery = !query || [job.title, job.company, job.location, job.type, job.referrer].some((value) => value.toLowerCase().includes(query));
      const matchesType = typeValue === "all" || job.type === typeValue;
      const matchesLocation = locationValue === "all" || job.location === locationValue;
      return matchesQuery && matchesType && matchesLocation;
    });

    if (!filtered.length) {
      jobsGrid.innerHTML = `
        <div class="col-12">
          <div class="card-soft p-5 text-center">
            <h6 class="mb-2">No roles match your filters</h6>
            <p class="text-soft mb-0">Try broadening your search or check back soon for fresh openings.</p>
          </div>
        </div>`;
      return;
    }

    renderJobCards("jobsGrid", filtered);
  };

  const debouncedFilter = debounce(renderFilteredJobs, 200);
  searchInput?.addEventListener("input", debouncedFilter);
  [typeSelect, locationSelect].forEach((field) => field?.addEventListener("change", renderFilteredJobs));

  document.addEventListener("jobs:filters-reset", renderFilteredJobs);
  renderFilteredJobs();
}

/* ---------- 11. INIT ON LOAD ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initScrollReveal();
  initSidebarToggle();
  initChatbot();
  initJobsPage();
  initFormValidation("loginForm");
  initFormValidation("registerForm");
  markActiveLink(".nav-link, .side-link");

  if (document.querySelector(".app-sidebar")) {
    const user = requireAuth();
    applyUserToSidebar(user);
  }
});