async function viewAllProducts() {
    const response = await fetch("LoadData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            console.log(json);
            document.getElementById("all-item-count").innerHTML = json.allProductCount;
            loadOption("brand", json.brandList, "name");
            loadOption("condition", json.conditionList, "name");
            loadOption("color", json.colorList, "name");
            loadOption("category", json.categoryList, "name");
            loadOption("model", json.modelList, "name");
            loadOption("size", json.sizeList, "name");


            updateProductView(json.productList);
        } else {
            showNotify("Something Went Wrong !");
        }
    } else {
        showNotify("Something Went Wrong !");
    }
}

function loadOption(prefix, dataList, property) {
    const options = document.getElementById(prefix + "-option");
    const template = document.getElementById(prefix + "-li");
    if (!options || !template)
        return;

    options.innerHTML = "";

    dataList.forEach(item => {
        const clone = template.cloneNode(true);
        clone.removeAttribute("id");
        clone.classList.remove("choosen", "ofq-chip--active", "ofq-swatch--active");

        const target = clone.querySelector("#" + prefix + "-a");
        if (!target)
            return;
        target.removeAttribute("id");

        const input = clone.querySelector("input");
        if (input) {
            input.removeAttribute("id");
            input.type = "radio";
            input.name = prefix;
            input.value = item.id;
            input.dataset.name = item[property];
            input.checked = false;
        }

        if (prefix === "color") {
            clone.style.borderColor = "black";
            clone.style.setProperty("--sw", item[property]);
            clone.dataset.color = item[property];
            target.style.backgroundColor = item[property];
        } else {
            clone.dataset[prefix] = item[property];
            target.innerHTML = item[property];
        }

        options.appendChild(clone);
    });
}

async function searchProducts(firstResult) {

    const brand_option = document.querySelector('#brand-option input[name="brand"]:checked')?.dataset.name;


    const category_option = document.querySelector('#category-option input[name="category"]:checked')?.dataset.name;


    const model_option = document.querySelector('#model-option input[name="model"]:checked')?.dataset.name;


    const conditionEl = document.querySelector("#condition-option .choosen");
    const condition_option = conditionEl ? (conditionEl.dataset.condition || conditionEl.textContent.trim()) : undefined;


    const sizeEl = document.querySelector("#size-option .choosen");
    const size_option = sizeEl ? (sizeEl.dataset.size || sizeEl.textContent.trim()) : undefined;


    const color_option = document.querySelector("#color-option .choosen")?.dataset.color;


    const price_range_start = window.ofqPriceRange.start;
    const price_range_end = window.ofqPriceRange.end;


    const data = {
        firstResult: firstResult,
        brand_option: brand_option,
        category_option: category_option,
        model_option: model_option,
        condition_option: condition_option,
        size_option: size_option,
        color_option: color_option,
        price_range_start: price_range_start,
        price_range_end: price_range_end

    };
    const dataJSON = JSON.stringify(data);
    const response = await fetch("SearchProducts",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"

                },
                body: dataJSON

            }
    );

    if (response.ok) {
        const  json = await response.json();
        if (json.status) {

            updateProductView(json.productList);
        } else {
            showNotify("Something went wrong Please Try Again Later!");
        }
    } else {
        showNotify("Something went wrong Please Try Again Later!");
    }

}















const st_product = document.getElementById("ofqGrid");
function  updateProductView(productList) {
    const product_container = document.getElementById("st-product-container");
    product_container.innerHTML = "";
    productList.forEach(product => {
        let st_product_clone = st_product.cloneNode(true);
        st_product_clone.querySelector("#st-product-a-1").href = "single-product.html?id=" + product.id;

        const cardImg = st_product_clone.querySelector(".ofq-card-img");
        cardImg.classList.remove("ofq-img-ph");
        cardImg.style.animation = "none";
        cardImg.style.background = "url('product-images/" + product.id + "/Front View.png') center/cover no-repeat";
        st_product_clone.querySelector(".ofq-card-brand").innerHTML = product.brand.name;
        st_product_clone.querySelector(".ofq-card-name").innerHTML = product.name;
        st_product_clone.querySelector(".ofq-card-meta").innerHTML = product.model.name + " · " + product.category.name + " · " + product.color.name;
        st_product_clone.querySelector(".ofq-card-price").innerHTML = "Rs. " + new Intl.NumberFormat("en-us", {minimumFractionDigits: 2}).format(product.price);
//        st_product_clone.querySelector("#add-to-cart-main").addEventListener(
//                "click", (e) => {
//            addToCart(product.id, 1);
//            e.preventDefault();
//        })
//                ;
st_product_clone.querySelector("#st-product-a-2").href="single-product.html?id=" + product.id;
        product_container.appendChild(st_product_clone);
    });
}


async function addToCart(productID, qty) {
    const response    =  await fetch("AddToCart?prId=" + productID + "&qty=" + qty);
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
                showNotifySuccess(json.message);
        } else {
        }
    } else {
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