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
                document.getElementById("mainImage").src = "product-images/" + json.product.id + "/Front View.jpg";
                document.getElementById("thumbImg1").src = "product-images/" + json.product.id + "/Front View.jpg";
                document.getElementById("thumbImg2").src = "product-images/" + json.product.id + "/Back View.jpg";
                document.getElementById("thumbImg3").src = "product-images/" + json.product.id + "/Folded View.jpg";
                document.getElementById("thumbImg3").src = "product-images/" + json.product.id + "/Folded View.jpg";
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
                    addToCart(json.product.id, document.getElementById("add-to-cart-qty").value);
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
                                <div class="card__media"><img src="product-images/${p.id}/Front View.jpg" alt="${p.name}"></div>
                                <div class="card__body"><h3>${p.name}</h3><p class="card__price">$${new Intl.NumberFormat("en-us", {minimumFractionDigits: 2}).format(p.price)}</p></div>
                            </article>`;
                });
//                similer-products


            } else {
            }
        } else {
        }
    }


    function addToCart(productId, qty) {
        console.log(productId + " " + qty);
    }
}