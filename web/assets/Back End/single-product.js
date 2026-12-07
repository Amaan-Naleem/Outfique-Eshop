async function loadData() {
    const  searchParams = new URLSearchParams(window.location.search);
    if (searchParams.has("id")) {
        const productID = searchParams.get("id");
        const response = await fetch("LoadSingleProduct?id=" + productID);
        if (response.ok) {
            const json = await response.json();
            if (json.status) {
                console.log(json);

                //single product images
                document.getElementById("mainImage").src = "product-images/" + json.product.id + "/Front View.png";
                document.getElementById("thumbImg1").src = "product-images/" + json.product.id + "/Front View.png";
                document.getElementById("thumbImg2").src = "product-images/" + json.product.id + "/Back View.png";
                document.getElementById("thumbImg3").src = "product-images/" + json.product.id + "/Folded View.png";
                document.getElementById("thumbImg3").src = "product-images/" + json.product.id + "/Folded View.png";
                //single product images
                document.getElementById("sizeOptions").innerHTML = json.product.size.name;



                //loading color with circle
                const COLOR_MAP = {
                    "black": "#1a1a1a",
                    "white": "#f5f2ec",
                    "blue": "#3b5b8f",
                    "navy": "#22304a",
                    "purple": "#7b5ea7",
                    "red": "#a83232",
                    "green": "#4a6b4f",
                    "camel": "#c9a877",
                    "beige": "#d8c9a8",
                    "brown": "#6b4f3a",
                    "grey": "#8a8a8a",
                    "gray": "#8a8a8a",
                    "pink": "#d98fa5",
                    "yellow": "#d9b84a",
                    "orange": "#cf7f3e",
                    "cream": "#efe8d8"
                };

                function setProductColor(colorName) {
                    const hex = COLOR_MAP[colorName.toLowerCase().trim()] || "#c9a877";
                    document.getElementById("product-color").innerHTML =
                            `<span class="swatch" style="--c:${hex}"></span> ${colorName}`;
                }
                setProductColor(json.product.color.name);
                //loading color with circle


                document.getElementById("product-title").innerHTML = json.product.name;
                document.getElementById("brand-name").innerHTML = json.product.brand.name;
                document.getElementById("model-name").innerHTML = json.product.model.name;
                document.getElementById("product-price").innerHTML = new Intl.NumberFormat(
                        "en-us",
                        {minimumFractionDigits: 2}
                )
                        .format(json.product.price);
                document.getElementById("product-description").innerHTML = json.product.description;
                document.getElementById("product-qualty").innerHTML = json.product.condition.name;

                //add to cart main button
                const addToCartMain = document.getElementById("add-to-cart-main");
                addToCartMain.addEventListener(
                        "click", (e) => {
                    addToCart(json.product.id, document.getElementById("add-to-cart-qty").textContent.trim());
                    e.preventDefault();
                }
                );
                //add to cart main button
                
                
                
                
                
                
                
//                similer-products
                let similer_product_main = document.getElementById("smiler-product-main");
                similer_product_main.innerHTML = "";
                json.productList.forEach((p, i) => {
                    similer_product_main.innerHTML +=
                            `<article class="card reveal in" style="--i:${i}" onclick="window.location='single-product.html?id=${p.id}'">
                                <div class="card__media"><img src="product-images/${p.id}/Front View.png" alt="${p.name}"></div>
                                <div class="card__body"><h3>${p.name}</h3><p class="card__price">$${new Intl.NumberFormat("en-us", {minimumFractionDigits: 2}).format(p.price)}</p></div>
                            </article>`;
                });
//                similer-products


            } else {
            }
        } else {
        }
    }

async function addToCart(productID, qty) {
    const response    =  await fetch("AddToCart?prId=" + productID + "&qty=" + qty);
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
                showNotify(json.message);
        } else {
        }
    } else {
    }
    }
}


function showNotify(message, type = "error") {
    let bar = document.getElementById("notifyBar");
    if (!bar) {
        bar = document.createElement("div");
        bar.id = "notifyBar";
        bar.className = "notify-bar";
        bar.innerHTML = `
      <div class="notify-inner">
        <div class="icon">&#9888;</div>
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
        icon.innerText = "\u274C";
    if (type === "success")
        icon.innerText = "\u2714";
    if (type === "warning")
        icon.innerText = "\u26A0";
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