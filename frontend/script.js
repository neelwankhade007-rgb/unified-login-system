// ===== Login Logic =====
function initLoginPage() {
  const form = document.getElementById("login-form");
  const errorBox = document.getElementById("error-message");

  if (!form) return; // Not on the login page

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Invalid credentials");
        return res.json();
      })
      .then((data) => {
        // Success
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("username", data.username);
        sessionStorage.setItem("loginTime", new Date().toISOString());

        window.location.href = "dashboard.html";
      })
      .catch(() => {
        // Error
        errorBox.classList.add("visible");
      });
  });

  // Hide error when user starts typing again
  document.getElementById("username").addEventListener("input", () => {
    errorBox.classList.remove("visible");
  });
  document.getElementById("password").addEventListener("input", () => {
    errorBox.classList.remove("visible");
  });
}

// ===== Dashboard Logic =====
function initDashboardPage() {
  const welcomeEl = document.getElementById("welcome-name");
  const avatarEl = document.getElementById("avatar-letter");
  const logoutBtn = document.getElementById("logout-btn");
  const sessionEl = document.getElementById("session-time");

  if (!welcomeEl) return;

  // 🔥 Google login handling
  const params = new URLSearchParams(window.location.search);
  const googleName = params.get("name");

  if (googleName) {
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("username", googleName);
    sessionStorage.setItem("loginTime", new Date().toISOString());

    window.history.replaceState({}, document.title, "dashboard.html");
  }

  // Existing check
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
    return;
  }

  const username = sessionStorage.getItem("username") || "User";
  const loginTime = sessionStorage.getItem("loginTime");

  welcomeEl.textContent = username;
  avatarEl.textContent = username.charAt(0).toUpperCase();

  if (sessionEl && loginTime) {
    const date = new Date(loginTime);
    sessionEl.textContent = `Session started: ${date.toLocaleString()}`;
  }

  logoutBtn.addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "index.html";
  });
}

// ===== Button ripple effect =====
document.addEventListener("mousemove", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  btn.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
  btn.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
});

// ===== Initialize the correct page on load =====
document.addEventListener("DOMContentLoaded", () => {
  initLoginPage();
  initDashboardPage();
});

// ===== Google Login =====
function googleLogin() {
  window.location.href = "http://localhost:5000/auth/google";
}