function getCartData() {
    const cartData = JSON.parse(localStorage.getItem("addtocartProduct"));

    if (!cartData) {
        return [];
    } else {
        return cartData;
    }
}

function saveCartData(arr) {
    localStorage.setItem("addtocartProduct", JSON.stringify(arr));
}

const mainDiv = document.getElementById("container");
const totalPriceElement = document.getElementById("total-price");
const totalItemsElement = document.getElementById("total-items");
const orderButton = document.getElementById("order-button");

const dataStore = getCartData();


for (let i = 0; i < dataStore.length; i++) {
    if (!dataStore[i].quantity) {
        dataStore[i].quantity = 1;
    }
}

saveCartData(dataStore);



function calculateTotal() {

    let grandTotal = 0;
    let totalItems = 0;

    for (let i = 0; i < dataStore.length; i++) {

        const productTotal =
            dataStore[i].discount_price * dataStore[i].quantity;

        grandTotal = grandTotal + productTotal;

        totalItems = totalItems + dataStore[i].quantity;
    }

    totalPriceElement.textContent =
        "Grand Total: ₹" + grandTotal.toLocaleString("en-IN");

    totalItemsElement.textContent =
        "Total Items: " + totalItems;
}


function displayCartProducts() {

    mainDiv.innerHTML = "";

    if (dataStore.length === 0) {

        mainDiv.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty!</h2>
                <p>Please add some products to your cart.</p>
            </div>
        `;

        calculateTotal();
        return;
    }

    for (let i = 0; i < dataStore.length; i++) {

        const currentProduct = dataStore[i];

        const storeDiv = document.createElement("div");
        storeDiv.classList.add("product-card");

        const detailStore = document.createElement("div");
        detailStore.classList.add("product-details");

        const productImage = document.createElement("img");
        productImage.src = currentProduct.image;
        productImage.alt = currentProduct.name;

        const productName = document.createElement("p");
        productName.textContent = currentProduct.name;
        productName.classList.add("product-name");

        const brand = document.createElement("p");
        brand.textContent = currentProduct.brand;
        brand.classList.add("brand");

        const discountPrice = document.createElement("p");
        discountPrice.textContent =
            "₹" + currentProduct.discount_price;
        discountPrice.classList.add("discount-price");

        const originalPrice = document.createElement("p");
        originalPrice.textContent =
            "₹" + currentProduct.original_price;
        originalPrice.classList.add("original-price");

        const discount = document.createElement("p");
        discount.textContent = currentProduct.discount;

        const quantitySection = document.createElement("div");
        quantitySection.classList.add("quantity-section");

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";

        const quantity = document.createElement("p");
        quantity.textContent = currentProduct.quantity;
        quantity.classList.add("quantity");

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";


        const productTotal = document.createElement("p");
        productTotal.classList.add("product-total");


        function updateProductTotal() {

            const total =
                currentProduct.discount_price * currentProduct.quantity;

            productTotal.textContent =
                "Total: ₹" + total.toLocaleString("en-IN");
        }

        updateProductTotal();

        increaseButton.addEventListener("click", function (){

            currentProduct.quantity++;
            quantity.textContent = currentProduct.quantity;

            updateProductTotal();
            saveCartData(dataStore);
            calculateTotal();
        });


        decreaseButton.addEventListener("click", function (){

            if (currentProduct.quantity > 1) {
                currentProduct.quantity--;
            }

            quantity.textContent = currentProduct.quantity;

            updateProductTotal();
            saveCartData(dataStore);
            calculateTotal();
        });

        quantitySection.appendChild(increaseButton);
        quantitySection.appendChild(quantity);
        quantitySection.appendChild(decreaseButton);

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("remove-button");

        removeButton.addEventListener("click", function () {

            const productIndex = dataStore.indexOf(currentProduct);

            if (productIndex !== -1) {
                dataStore.splice(productIndex, 1);
                saveCartData(dataStore);
                displayCartProducts();
            }
        });

        detailStore.appendChild(productName);
        detailStore.appendChild(brand);
        detailStore.appendChild(discountPrice);
        detailStore.appendChild(originalPrice);
        detailStore.appendChild(discount);

        storeDiv.appendChild(productImage);
        storeDiv.appendChild(detailStore);
        storeDiv.appendChild(quantitySection);
        storeDiv.appendChild(productTotal);
        storeDiv.appendChild(removeButton);

        mainDiv.appendChild(storeDiv);
    }

    calculateTotal();
}

orderButton.addEventListener("click", function () {

    if (dataStore.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your order total is ₹" +
            calculateOrderAmount().toLocaleString("en-IN"));
    }

});


function calculateOrderAmount() {

    let total = 0;

    for (let i = 0; i < dataStore.length; i++) {

        total +=
            dataStore[i].discount_price * dataStore[i].quantity;
    }

    return total;
}

displayCartProducts();
