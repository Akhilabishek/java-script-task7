// Task 1 — Product Card Design
// Using the same API, display each product with:
// Product image, Product title, Category, Price, Description and View Product button.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let apicard = document.querySelector(".apicard");

    jsData.forEach(product => {

        apicard.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" width="150">

                <h2>${product.title}</h2>

                <p>Category: ${product.category}</p>

                <p>${product.description}</p>

                <h3>$${product.price}</h3>

                <button>View Product</button>
            </div>
        `;

    });

});

// Output
// Product image
// Product title
// Category
// Description
// Price
// View Product button



// Task 2 — Show Only 5 Products
// Modify the code so that only the first 5 products are displayed.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let apicard = document.querySelector(".apicard");

    let products = jsData.slice(0, 5);

    products.forEach(product => {

        apicard.innerHTML += `
            <div>
                <img src="${product.image}" width="150">
                <h2>${product.title}</h2>
                <p>$${product.price}</p>
            </div>
        `;

    });

});

// Output
// Only the first 5 products are displayed.



// Task 3 — Price Filter
// Display only products whose price is greater than $50.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let apicard = document.querySelector(".apicard");

    let products = jsData.filter(product => product.price > 50);

    products.forEach(product => {

        apicard.innerHTML += `
            <div>
                <img src="${product.image}" width="150">
                <h2>${product.title}</h2>
                <p>Price: $${product.price}</p>
            </div>
        `;

    });

});

// Output
// Products with price greater than $50 are displayed.



// Task 4 — Category Filter
// Display only products from the category "men's clothing".

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let apicard = document.querySelector(".apicard");

    let products = jsData.filter(product =>
        product.category === "men's clothing"
    );

    products.forEach(product => {

        apicard.innerHTML += `
            <div>
                <img src="${product.image}" width="150">
                <h2>${product.title}</h2>
                <p>Category: ${product.category}</p>
                <p>Price: $${product.price}</p>
            </div>
        `;

    });

});

// Output
// Only Men's Clothing products are displayed.



// Task 5 — Product Count
// Above the cards, display Total Products.
// The number should come dynamically from the API.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let count = document.querySelector(".count");

    count.innerHTML = `Total Products: ${jsData.length}`;

});

// Output
// Total Products: 20



// Task 6 — Search Product
// Create an input and button.
// Search for a product name and display matching products.

let input = document.querySelector("#searchInput");
let searchButton = document.querySelector("#searchButton");

searchButton.addEventListener("click", () => {

    fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(jsData => {

        let searchValue = input.value.toLowerCase();

        let products = jsData.filter(product =>
            product.title.toLowerCase().includes(searchValue)
        );

        let apicard = document.querySelector(".apicard");

        apicard.innerHTML = "";

        products.forEach(product => {

            apicard.innerHTML += `
                <div>
                    <img src="${product.image}" width="150">
                    <h2>${product.title}</h2>
                    <p>$${product.price}</p>
                </div>
            `;

        });

    });

});

// Output
// Enter "shirt" in the search box.
// Matching shirt products are displayed.



// Task 7 — Sort Products by Price
// Create Low → High and High → Low buttons.
// Arrange products based on price.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let apicard = document.querySelector(".apicard");

    function displayProducts(products) {

        apicard.innerHTML = "";

        products.forEach(product => {

            apicard.innerHTML += `
                <div>
                    <h2>${product.title}</h2>
                    <p>$${product.price}</p>
                </div>
            `;

        });

    }

    document.querySelector("#lowHigh").addEventListener("click", () => {

        let products = [...jsData];

        products.sort((a, b) => a.price - b.price);

        displayProducts(products);

    });

    document.querySelector("#highLow").addEventListener("click", () => {

        let products = [...jsData];

        products.sort((a, b) => b.price - a.price);

        displayProducts(products);

    });

});

// Output
// Low → High displays products from lowest price to highest price.
// High → Low displays products from highest price to lowest price.



// Task 8 — Dynamic Category Buttons
// Create category buttons dynamically from the API data.
// Categories: All, Men's Clothing, Women's Clothing, Jewelery, Electronics.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let categoryBox = document.querySelector(".categories");
    let apicard = document.querySelector(".apicard");

    let categories = [
        "All",
        "men's clothing",
        "women's clothing",
        "jewelery",
        "electronics"
    ];

    categories.forEach(category => {

        let button = document.createElement("button");

        button.innerText = category;

        button.addEventListener("click", () => {

            let products;

            if (category === "All") {
                products = jsData;
            } else {
                products = jsData.filter(product =>
                    product.category === category
                );
            }

            apicard.innerHTML = "";

            products.forEach(product => {

                apicard.innerHTML += `
                    <div>
                        <img src="${product.image}" width="150">
                        <h2>${product.title}</h2>
                        <p>${product.category}</p>
                        <p>$${product.price}</p>
                    </div>
                `;

            });

        });

        categoryBox.appendChild(button);

    });

});

// Output
// Dynamic category buttons are created.
// Clicking a category displays only products from that category.



// Final Task — Mini Fake Store Website
// Build a complete Fake Store Product Page using the API.
// It should contain Search, Categories, Sorting, Product Count and Product Cards.

fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(jsData => {

    let apicard = document.querySelector(".apicard");
    let count = document.querySelector(".count");
    let categories = document.querySelector(".categories");

    count.innerHTML = `Total Products: ${jsData.length}`;

    function displayProducts(products) {

        apicard.innerHTML = "";

        products.forEach(product => {

            apicard.innerHTML += `
                <div class="product-card">

                    <img src="${product.image}" width="150">

                    <h2>${product.title}</h2>

                    <p>Category: ${product.category}</p>

                    <p>${product.description}</p>

                    <h3>$${product.price}</h3>

                    <button>Add to Cart</button>

                </div>
            `;

        });

    }

    displayProducts(jsData);


    // Search
    document.querySelector("#searchButton")
    .addEventListener("click", () => {

        let value = document
            .querySelector("#searchInput")
            .value
            .toLowerCase();

        let result = jsData.filter(product =>
            product.title.toLowerCase().includes(value)
        );

        displayProducts(result);

    });


    // Categories
    let categoryList = [
        "All",
        "men's clothing",
        "women's clothing",
        "jewelery",
        "electronics"
    ];

    categoryList.forEach(category => {

        let button = document.createElement("button");

        button.innerText = category;

        button.addEventListener("click", () => {

            let result;

            if (category === "All") {
                result = jsData;
            } else {
                result = jsData.filter(product =>
                    product.category === category
                );
            }

            displayProducts(result);

        });

        categories.appendChild(button);

    });


    // Low to High
    document.querySelector("#lowHigh")
    .addEventListener("click", () => {

        let result = [...jsData];

        result.sort((a, b) => a.price - b.price);

        displayProducts(result);

    });


    // High to Low
    document.querySelector("#highLow")
    .addEventListener("click", () => {

        let result = [...jsData];

        result.sort((a, b) => b.price - a.price);

        displayProducts(result);

    });

});

// Output
// 🛒 FAKE STORE
// Search Product
// All
// Men's Clothing
// Women's Clothing
// Jewelery
// Electronics
// Low → High
// High → Low
// Total Products: 20
// Product Image
// Product Title
// Category
// Description
// Price
// Add to Cart button