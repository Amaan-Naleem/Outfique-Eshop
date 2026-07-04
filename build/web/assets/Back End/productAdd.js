async function addProduct() {
    console.log("CLICKED");
    const  title = document.getElementById("pName").value;
    const  price = document.getElementById("pPrice").value;
    const  categoryId = document.getElementById("pCategory").value;
    const brandId = document.getElementById("brand").value;
    const modelId = document.getElementById("model").value;
    const  description = document.getElementById("Description").value;
    const condition = document.getElementById("pBadge").value;
    const colorId = document.getElementById("colors").value;
    const qty = document.getElementById("qtyInput").value;


    const image1 = document.getElementById("img1").files[0];
    const image2 = document.getElementById("img2").files[0];
    const image3 = document.getElementById("img3").files[0];



    const  form = new FormData();
    form.append("title", title);
    form.append("price", price);
    form.append("categoryId", categoryId);
    form.append("brandId", brandId);
    form.append("modelId", modelId);
    form.append("description", description);
    form.append("condition", condition);
    form.append("colorId", colorId);
    form.append("qty", qty);
    form.append("image1", image1);
    form.append("image2", image2);
    form.append("image3", image3);

    const response = await fetch(
            "SaveProduct",
            {
                method: "POST",
                        body:form
            }
    );




}
