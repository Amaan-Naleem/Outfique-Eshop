async function adminSignin() {
    document.getElementById("ofqVault").classList.remove("is-sealed");
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const adminSignin = {
        email: email,
        password: password
    };
    const adminSignInJSON = JSON.stringify(adminSignin);
    const response = await fetch(
            "AdminSignin",
            {
                method: "POST",
                body: adminSignInJSON,
                headers: {
                    "Content-Type": "application/json"
                }
            }
    );
    document.getElementById("ofqVault").classList.add("is-sealed");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            if (json.message === "1") {
                showNotify("Access denied. Your account is not verified. Please contact admin.");
            } else {
                window.location = "admin.html";
            }
        } else {
            showNotify(json.message);
        }
    } else {
        showNotify("Sign in failed Please Try Again Later !");
    }
}












function showNotify(message, type = "error") {
    let bar = document.getElementById("notifyBar");

    // create if not exists
    if (!bar) {
        bar = document.createElement("div");
        bar.id = "notifyBar";
        bar.className = "notify-bar";

        bar.innerHTML = `
      <div class="notify-inner">
        <div class="icon">⚠</div>
        <div>
          <div class="brand">OUTFIQUE</div>
          <div id="notifyMsg" class="notify-text"></div>
        </div>
        <div class="progress"></div>
      </div>
    `;

        document.body.appendChild(bar);
    }

    const msg = bar.querySelector("#notifyMsg");
    const icon = bar.querySelector(".icon");
    const progress = bar.querySelector(".progress");

    msg.innerText = message;

    bar.className = "notify-bar " + type + " show";

    if (type === "error")
        icon.innerText = "❌";
    if (type === "success")
        icon.innerText = "✔";
    if (type === "warning")
        icon.innerText = "⚠";

    // restart progress
    progress.style.animation = "none";
    progress.offsetHeight;
    progress.style.animation = "load 3s linear forwards";

    setTimeout(() => {
        bar.classList.add("hide");
    }, 2600);

    setTimeout(() => {
        bar.className = "notify-bar";
    }, 3200);
}
















//ofq admin auth loader

function openOfqVault() {
    const vault = document.getElementById("ofqVault");
    if (!vault)
        return;

    const console_ = document.getElementById("ofqConsole");
    if (console_)
        console_.classList.remove("is-granted");

    // reset step dots
    document.querySelectorAll(".ofq-steps__dot").forEach((d) => d.classList.remove("is-on"));

    vault.classList.remove("is-sealed");
    vault.style.animation = "ofqVaultIn 0.3s ease forwards";

    startOfqAuthCycle();
}

function closeOfqVault( { granted = false } = {}) {
    const vault = document.getElementById("ofqVault");
    if (!vault)
        return;

    stopOfqAuthCycle();

    const finalize = () => {
        vault.style.animation = "ofqVaultOut 0.45s cubic-bezier(0.4, 0, 0.2, 1) forwards";
        setTimeout(() => vault.classList.add("is-sealed"), 460);
    };

    if (granted) {
        const console_ = document.getElementById("ofqConsole");
        const status = document.querySelector(".ofq-status");
        // light up all step dots
        document.querySelectorAll(".ofq-steps__dot").forEach((d) => d.classList.add("is-on"));
        if (console_)
            console_.classList.add("is-granted");
        if (status)
            status.textContent = "Access granted";
        setTimeout(finalize, 950); // hold success state so user sees the tick
    } else {
        finalize();
}
}

/* ── Auth step cycling (status text + step dots) ──────────────────── */
const OFQ_AUTH_STEPS = [
    "Verifying credentials",
    "Authenticating identity",
    "Checking clearance",
    "Preparing dashboard",
];
let ofqAuthTimer = null;
let ofqAuthIdx = 0;

function startOfqAuthCycle() {
    const status = document.querySelector(".ofq-status");
    const dots = document.querySelectorAll(".ofq-steps__dot");
    if (!status)
        return;

    ofqAuthIdx = 0;
    status.textContent = OFQ_AUTH_STEPS[0];
    if (dots[0])
        dots[0].classList.add("is-on");

    ofqAuthTimer = setInterval(() => {
        ofqAuthIdx = (ofqAuthIdx + 1) % OFQ_AUTH_STEPS.length;

        // reset dots when cycle restarts, otherwise advance
        if (ofqAuthIdx === 0) {
            dots.forEach((d) => d.classList.remove("is-on"));
            dots[0] && dots[0].classList.add("is-on");
        } else if (dots[ofqAuthIdx]) {
            dots[ofqAuthIdx].classList.add("is-on");
        }

        status.style.opacity = "0";
        status.style.transform = "translateY(4px)";
        status.style.transition = "opacity 0.25s, transform 0.25s";

        setTimeout(() => {
            status.textContent = OFQ_AUTH_STEPS[ofqAuthIdx];
            status.style.opacity = "1";
            status.style.transform = "translateY(0)";
        }, 260);
    }, 1500);
}

function stopOfqAuthCycle() {
    clearInterval(ofqAuthTimer);
    ofqAuthTimer = null;
}

/* ── Flash (toast) helpers ────────────────────────────────────────── */
function flashOfqDeny(message) {
    document.querySelectorAll(".ofq-flash").forEach((t) => t.remove());

    const toast = document.createElement("div");
    toast.className = "ofq-flash ofq-flash--deny";
    toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
    <span>${message}</span>
  `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => toast.classList.add("is-live"));
    });

    setTimeout(() => {
        toast.classList.remove("is-live");
        setTimeout(() => toast.remove(), 350);
    }, 4000);
}

function flashOfqGrant(message) {
    document.querySelectorAll(".ofq-flash").forEach((t) => t.remove());

    const toast = document.createElement("div");
    toast.className = "ofq-flash ofq-flash--grant";
    toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
    <span>${message}</span>
  `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => toast.classList.add("is-live"));
    });

    setTimeout(() => {
        toast.classList.remove("is-live");
        setTimeout(() => toast.remove(), 350);
    }, 3500);
}

/* ── AdminSignIn — call this from your admin sign-in form ───────── */
async function AdminSignIn() {
    // Adjust the field IDs to match your admin sign-in form inputs
    const emailEl = document.getElementById("adminEmail");
    const passwordEl = document.getElementById("adminPassword");

    if (!emailEl || !passwordEl) {
        flashOfqDeny("Form fields not found.");
        return;
    }

    const email = emailEl.value.trim();
    const password = passwordEl.value;

    if (!email || !password) {
        flashOfqDeny("Please fill in all fields.");
        return;
    }

    openOfqVault();

    try {
        const response = await fetch("AdminSignIn", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email, password}),
        });

        if (response.ok) {
            const json = await response.json();

            if (json.status) {
                closeOfqVault({granted: true});
                setTimeout(() => {
                    window.location.href = "admin-dashboard.html";
                }, 1300);
            } else {
                closeOfqVault();
                flashOfqDeny(json.message || "Invalid credentials. Access denied.");
            }
        } else {
            closeOfqVault();
            flashOfqDeny("Sign-in failed. Please try again later.");
        }
    } catch (err) {
        closeOfqVault();
        flashOfqDeny("Network error. Please check your connection.");
        console.error("[AdminSignIn]", err);
    }
}

/* ── Enter key binding on password field ──────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
    const pw = document.getElementById("adminPassword");
    if (pw)
        pw.addEventListener("keydown", (e) => e.key === "Enter" && AdminSignIn());
});

//ofq admin auth loader