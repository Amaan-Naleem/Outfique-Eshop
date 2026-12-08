//const NEW_ARRIVALS_LIMIT = 8;
//const NEW_ARRIVAL_FALLBACK_IMG = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80";
//async function CheckSessionCart() {
//    const response = await fetch("CheckSessionCart");
//    if (response.ok) {
//
//    } else {
//        showPremiumError("Something Went Wrong ! Try Again Shortly!");
//    }
//}
//
//
//
//async function loadnewArrivals() {
//    const response = await fetch("LoadNewArrivals");
//
//    if (response.ok) {
//        const json = await response.json();
//
//        if (json.status) {
//            const container = document.getElementById("productsGrid");
//            container.innerHTML = "";
//
//            if (json.productList.length === 0) {
//                container.innerHTML = '<p class="section-sub">No new arrivals yet. Check back soon.</p>';
//                return;
//            }
//
//            json.productList.forEach((product, i) => {
//                const price = new Intl.NumberFormat("en-US", {minimumFractionDigits: 2}).format(product.price);
//                const category = product.category ? product.category.name : "";
//
//                container.insertAdjacentHTML("beforeend", `
//        <div class="product-card" style="animation-delay:${i * 0.08}s">
//          <div class="product-img-wrap">
//            <img src="product-images/${product.id}/Front View.png" alt="${product.name}" loading="lazy"
//                 onerror="this.onerror=null;this.src='${NEW_ARRIVAL_FALLBACK_IMG}';" />
//            <div class="product-badge">New</div>
//            <button class="product-fav" onclick="toggleFav(this, event)" aria-label="Add to wishlist">
//              <svg viewBox="0 0 24 24" stroke-width="1.6">
//                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
//              </svg>
//            </button>
//            <div class="product-actions">
//              <button class="btn-cart magnetic" onclick="addNewArrivalToCart(${product.id}, this)">Add to Cart</button>
//              <button class="btn-view magnetic" onclick="window.location='single-product.html?id=${product.id}'">View</button>
//            </div>
//          </div>
//          <div class="product-info">
//            <div class="product-cat">${category}</div>
//            <div class="product-name">${product.name}</div>
//            <div class="product-bottom">
//              <div class="product-price">Rs. ${price}</div>
//            </div>
//          </div>
//        </div>`);
//            });
//        } else {
//            showPremiumError(json.message);
//        }
//    } else {
//        showPremiumError("New Arrivals Loading Failed !");
//    }
//}
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//// Premium error notification function
//function showPremiumError(message) {
//    // Create notification if it doesn't exist
//    let errorNotification = document.getElementById('premium-error-notification');
//
//    if (!errorNotification) {
//        errorNotification = document.createElement('div');
//        errorNotification.id = 'premium-error-notification';
//        errorNotification.className = 'error-notification';
//        errorNotification.innerHTML = `
//            <div class="notification-border"></div>
//            <div class="notification-content">
//                <div class="error-icon">
//                    <svg viewBox="0 0 24 24">
//                        <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" />
//                    </svg>
//                </div>
//                <div class="error-content">
//                    <div class="error-header">
//                        <h3 class="error-title">Error Occurred</h3>
//                        <span class="error-time">Just now</span>
//                    </div>
//                    <p class="error-message">${message}</p>
//                </div>
//                <button class="close-btn" id="closeErrorBtn">
//                    <svg viewBox="0 0 24 24">
//                        <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
//                    </svg>
//                </button>
//            </div>
//            <div class="error-progress"></div>
//        `;
//        document.body.appendChild(errorNotification);
//
//        // Add close button event
//        document.getElementById('closeErrorBtn').addEventListener('click', hidePremiumError);
//    } else {
//        // Update existing notification
//        errorNotification.querySelector('.error-message').textContent = message;
//        errorNotification.querySelector('.error-time').textContent = 'Just now';
//
//        // Reset progress bar
//        const progress = errorNotification.querySelector('.error-progress');
//        progress.style.width = '100%';
//        progress.style.animation = 'none';
//        progress.offsetHeight; // Trigger reflow
//        progress.style.animation = 'progressAnimation 5s linear forwards';
//    }
//
//    // Show with animation
//    errorNotification.classList.add('show-notification');
//
//    // Auto-hide after 5 seconds
//    setTimeout(hidePremiumError, 5000);
//}
//
//function hidePremiumError() {
//    const errorNotification = document.getElementById('premium-error-notification');
//    if (errorNotification) {
//        errorNotification.classList.remove('show-notification');
//        errorNotification.classList.add('hide-notification');
//
//        // Remove element after animation completes
//        setTimeout(() => {
//            if (errorNotification.parentNode) {
//                errorNotification.parentNode.removeChild(errorNotification);
//            }
//        }, 300);
//    }
//}
//
//
//
//// notify-success.js
//function showNotifySuccess(message, animation = 'notify-slide') {
//    let ns = document.getElementById('notify-success-root');
//
//    if (!ns) {
//        ns = document.createElement('div');
//        ns.id = 'notify-success-root';
//        ns.className = `notify-success-root ${animation}`;
//        ns.innerHTML = `
//            <div class="notify-left-border"></div>
//            <div class="notify-icon">
//                <div class="notify-icon-bg"></div>
//                <i class="fas fa-check-circle"></i>
//            </div>
//            <div class="notify-content">
//                <div class="notify-header">
//                    <h3 class="notify-title">Success</h3>
//                    <span class="notify-time">Just now</span>
//                </div>
//                <p class="notify-message">${message}</p>
//                <div class="notify-progress"><div class="notify-progress-fill"></div></div>
//            </div>
//            <button class="notify-close-btn" id="notifyCloseBtn">
//                <i class="fas fa-times"></i>
//            </button>
//        `;
//        document.body.appendChild(ns);
//        document.getElementById('notifyCloseBtn').addEventListener('click', hideNotifySuccess);
//    } else {
//        ns.querySelector('.notify-message').textContent = message;
//        ns.querySelector('.notify-time').textContent = 'Just now';
//        const progress = ns.querySelector('.notify-progress');
//        progress.innerHTML = '<div class="notify-progress-fill"></div>';
//        ns.className = `notify-success-root ${animation}`;
//    }
//
//    clearTimeout(ns.dismissTimer);
//    ns.dismissTimer = setTimeout(hideNotifySuccess, 5000);
//}
//
//function hideNotifySuccess() {
//    const ns = document.getElementById('notify-success-root');
//    if (ns) {
//        ns.className = 'notify-success-root notify-hide';
//        setTimeout(() => {
//            if (ns.parentNode)
//                ns.parentNode.removeChild(ns);
//        }, 600);
//    }
//}
const NEW_ARRIVALS_LIMIT = 8;
const NEW_ARRIVAL_FALLBACK_IMG = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80";
async function CheckSessionCart() {
    const response = await fetch("CheckSessionCart");
    if (response.ok) {

    } else {
        showPremiumError("Something Went Wrong ! Try Again Shortly!");
    }
}



async function loadnewArrivals() {
    const response = await fetch("LoadNewArrivals");

    if (response.ok) {
        const json = await response.json();

        if (json.status) {
            const container = document.getElementById("productsGrid");
            container.innerHTML = "";

            if (json.productList.length === 0) {
                container.innerHTML = '<p class="section-sub">No new arrivals yet. Check back soon.</p>';
                return;
            }

            json.productList.forEach((product, i) => {
                container.insertAdjacentHTML("beforeend", productCardHTML(product, (i * 0.08).toFixed(2)));
            });
        } else {
            showPremiumError(json.message);
        }
    } else {
        showPremiumError("New Arrivals Loading Failed !");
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