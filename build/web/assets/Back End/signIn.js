//async function SignIn() {
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;
//
//
//   const signIn = {
//       email: email,
//     password: password
//   };
//
//   const signInJson = JSON.stringify(signIn);
//
//
//   const response = await fetch(
//            "SignIn",
//           {
//               body: signInJson,
//               method: "POST",
//              header: {
//                   "Content-Type": "application/json"
//               }
//           }
//   );
//   if (response.ok) {
//       const json = await response.json();
//        if (json.status) {
//            if (json.message === "1") {
//             window.location = "verify-account.html";
//           } else {
//                window.location = "index.html";
//          }
//       } else {
//           showPremiumError(json.message);
//       }
//    } else {
//       showPremiumError("Sign in failed Please Try Again Later !");
//  }}
//



async function SignIn() {

   // SHOW LOADING
   document.getElementById("loadingScreen").classList.remove("hidden");

   const email = document.getElementById("email").value;
   const password = document.getElementById("password").value;

   const signIn = {
       email: email,
       password: password
   };

   const response = await fetch("SignIn", {
       method: "POST",
       headers: {
           "Content-Type": "application/json"
       },
       body: JSON.stringify(signIn)
   });

   // HIDE LOADING (always)
   document.getElementById("loadingScreen").classList.add("hidden");

   if (response.ok) {
       const json = await response.json();

       if (json.status) {
           if (json.message === "1") {
               window.location = "verify-account.html";
           } else {
               window.location = "index.html";
           }
       } else {
           showPremiumError(json.message);
       }
   } else {
       showPremiumError("Sign in failed Please Try Again Later !");
   }
}

















// Premium error notification function
function showPremiumError(message) {
    // Create notification if it doesn't exist
    let errorNotification = document.getElementById('premium-error-notification');

    if (!errorNotification) {
        errorNotification = document.createElement('div');
        errorNotification.id = 'premium-error-notification';
        errorNotification.className = 'error-notification';
        errorNotification.innerHTML = `
            <div class="notification-border"></div>
            <div class="notification-content">
                <div class="error-icon">
                    <svg viewBox="0 0 24 24">
                        <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" />
                    </svg>
                </div>
                <div class="error-content">
                    <div class="error-header">
                        <h3 class="error-title">Error Occurred</h3>
                        <span class="error-time">Just now</span>
                    </div>
                    <p class="error-message">${message}</p>
                </div>
                <button class="close-btn" id="closeErrorBtn">
                    <svg viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
                    </svg>
                </button>
            </div>
            <div class="error-progress"></div>
        `;
        document.body.appendChild(errorNotification);

        // Add close button event
        document.getElementById('closeErrorBtn').addEventListener('click', hidePremiumError);
    } else {
        // Update existing notification
        errorNotification.querySelector('.error-message').textContent = message;
        errorNotification.querySelector('.error-time').textContent = 'Just now';

        // Reset progress bar
        const progress = errorNotification.querySelector('.error-progress');
        progress.style.width = '100%';
        progress.style.animation = 'none';
        progress.offsetHeight; // Trigger reflow
        progress.style.animation = 'progressAnimation 5s linear forwards';
    }

    // Show with animation
    errorNotification.classList.add('show-notification');

    // Auto-hide after 5 seconds
    setTimeout(hidePremiumError, 5000);
}

function hidePremiumError() {
    const errorNotification = document.getElementById('premium-error-notification');
    if (errorNotification) {
        errorNotification.classList.remove('show-notification');
        errorNotification.classList.add('hide-notification');

        // Remove element after animation completes
        setTimeout(() => {
            if (errorNotification.parentNode) {
                errorNotification.parentNode.removeChild(errorNotification);
            }
        }, 300);
    }
}



// notify-success.js
function showNotifySuccess(message, animation = 'notify-slide') {
    let ns = document.getElementById('notify-success-root');

    if (!ns) {
        ns = document.createElement('div');
        ns.id = 'notify-success-root';
        ns.className = `notify-success-root ${animation}`;
        ns.innerHTML = `
            <div class="notify-left-border"></div>
            <div class="notify-icon">
                <div class="notify-icon-bg"></div>
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="notify-content">
                <div class="notify-header">
                    <h3 class="notify-title">Success</h3>
                    <span class="notify-time">Just now</span>
                </div>
                <p class="notify-message">${message}</p>
                <div class="notify-progress"><div class="notify-progress-fill"></div></div>
            </div>
            <button class="notify-close-btn" id="notifyCloseBtn">
                <i class="fas fa-times"></i>
            </button>
        `;
        document.body.appendChild(ns);
        document.getElementById('notifyCloseBtn').addEventListener('click', hideNotifySuccess);
    } else {
        ns.querySelector('.notify-message').textContent = message;
        ns.querySelector('.notify-time').textContent = 'Just now';
        const progress = ns.querySelector('.notify-progress');
        progress.innerHTML = '<div class="notify-progress-fill"></div>';
        ns.className = `notify-success-root ${animation}`;
    }

    clearTimeout(ns.dismissTimer);
    ns.dismissTimer = setTimeout(hideNotifySuccess, 5000);
}

function hideNotifySuccess() {
    const ns = document.getElementById('notify-success-root');
    if (ns) {
        ns.className = 'notify-success-root notify-hide';
        setTimeout(() => {
            if (ns.parentNode)
                ns.parentNode.removeChild(ns);
        }, 600);
    }
}





















//load screeeen  
function showLoading() {
  const screen = document.getElementById("loadingScreen");
  if (!screen) return;

  // Reset hidden state & kick off entry
  screen.classList.remove("hidden");
  screen.style.animation = "screenFadeIn 0.3s ease forwards";

  // Cycle status messages while waiting
  startStatusCycle();
}

function hideLoading() {
  const screen = document.getElementById("loadingScreen");
  if (!screen) return;

  stopStatusCycle();

  // Fade-out animation, then fully hide
  screen.style.animation = "screenFadeOut 0.45s cubic-bezier(0.4, 0, 0.2, 1) forwards";
  setTimeout(() => screen.classList.add("hidden"), 460);
}

/* ── Status text cycling ──────────────────────────────────────────── */
const STATUS_MESSAGES = [
  "Signing you in",
  "Verifying credentials",
  "Almost there",
  "Securing session",
];
let statusTimer = null;
let statusIndex = 0;

function startStatusCycle() {
  const label = document.querySelector(".loader-label");
  if (!label) return;

  statusIndex = 0;
  label.textContent = STATUS_MESSAGES[0];

  statusTimer = setInterval(() => {
    statusIndex = (statusIndex + 1) % STATUS_MESSAGES.length;
    label.style.opacity = "0";
    label.style.transform = "translateY(4px)";
    label.style.transition = "opacity 0.25s, transform 0.25s";

    setTimeout(() => {
      label.textContent = STATUS_MESSAGES[statusIndex];
      label.style.opacity = "1";
      label.style.transform = "translateY(0)";
    }, 260);
  }, 1800);
}

function stopStatusCycle() {
  clearInterval(statusTimer);
  statusTimer = null;
}

/* ── Error Toast ──────────────────────────────────────────────────── */
function showPremiumError(message) {
  // Remove any existing toast
  document.querySelectorAll(".premium-toast").forEach((t) => t.remove());

  const toast = document.createElement("div");
  toast.className = "premium-toast";
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
    <span>${message}</span>
  `;

  // Inline styles so no extra CSS file dependency (override in your sheet if desired)
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "32px",
    left: "50%",
    transform: "translateX(-50%) translateY(20px)",
    background: "rgba(20, 10, 10, 0.88)",
    border: "1px solid rgba(239, 68, 68, 0.45)",
    backdropFilter: "blur(12px)",
    color: "rgba(255,255,255,0.92)",
    padding: "13px 20px",
    borderRadius: "14px",
    fontFamily: "'Syne', sans-serif",
    fontSize: "13.5px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    zIndex: "10000",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(239,68,68,0.15) inset",
    opacity: "0",
    transition: "opacity 0.3s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1)",
    maxWidth: "90vw",
    pointerEvents: "none",
  });

  // Color the icon red
  toast.querySelector("svg").style.color = "#f87171";
  toast.querySelector("svg").style.flexShrink = "0";

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
    });
  });

  // Auto-dismiss after 4 s
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(12px)";
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}

/* ── SignIn ───────────────────────────────────────────────────────── */
async function SignIn() {
  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");

  if (!emailEl || !passwordEl) {
    showPremiumError("Form fields not found.");
    return;
  }

  const email    = emailEl.value.trim();
  const password = passwordEl.value;

  // Basic client-side validation
  if (!email || !password) {
    showPremiumError("Please enter your email and password.");
    return;
  }

  showLoading();

  try {
    const response = await fetch("SignIn", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    hideLoading();

    if (response.ok) {
      const json = await response.json();

      if (json.status) {
        // Small delay so the hide animation finishes before navigating
        setTimeout(() => {
          window.location.href =
            json.message === "1" ? "verify-account.html" : "index.html";
        }, 480);
      } else {
        showPremiumError(json.message || "Sign in failed. Please try again.");
      }
    } else {
      showPremiumError("Sign in failed. Please try again later.");
    }
  } catch (err) {
    hideLoading();
    showPremiumError("Network error. Please check your connection.");
    console.error("[SignIn]", err);
  }
}

/* ── Optional: bind Enter key on password field ───────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const pw = document.getElementById("password");
  if (pw) pw.addEventListener("keydown", (e) => e.key === "Enter" && SignIn());
});



//load screeeeen 