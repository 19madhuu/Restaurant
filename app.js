let sign = document.querySelector(".sign-up");
let popup = document.querySelector(".signup");

sign.addEventListener("click", () => {
    popup.classList.remove("hide");
});

function closePopup (){
    console.log("function is called");
    popup.classList.add("hide");
}

// Login page validation
function myfunction(){
let val_name = document.getElementById("log-ename").value.trim();
let val_pass = document.getElementById("log-pwd").value.trim();

if (val_name === "" || val_pass === "") {
    console.log("flag");
    alert("Please enter both email and password");
    return false; // Prevent form submission
}

if(val_name === "admin" && val_pass === "123"){
    window.location.href="first.html";
    return false;
}
else{
    console.log("flag");
    alert("Check the email and password");
    return false;
}
}

/* gpt mix
// function addToCart(imageUrl, price) {
//     // Store the image URL and price in session storage
//     sessionStorage.setItem('cartImage', imageUrl);
//     sessionStorage.setItem('cartPrice', price);

//     // Redirect to the cart page
//     window.location.href = "cart.html";
// }

// var imageUrl = sessionStorage.getItem('cartImage');
//         var price = sessionStorage.getItem('cartPrice');

//         // Display the image and price
//         var cartImage = document.getElementById('cartImage');
//         cartImage.src = imageUrl;

//         var cartPrice = document.getElementById('cartPrice');
//         cartPrice.textContent = 'Price: Rs. ' + price + '/-';


/// Get the shopping cart button and the cart container
// const shopBtn = document.querySelector('.shopBtn');
// const cartContainer = document.querySelector('.container1');

// // Function to show the cart
// function showCart() {
//     cartContainer.classList.add('showCart');
// }

// // Function to hide the cart
// function hideCart() {
//     cartContainer.classList.remove('showCart');
// }

// // Event listener for the shopping cart button
// shopBtn.addEventListener('click', showCart);

// // Event listener for the close button in the cart
// document.querySelector('.close').addEventListener('click', hideCart); */


/*let addBtn = document.querySelector(".shopBtn");
let closeBtn = document.querySelector(".checkOut");

let adjust = document.querySelector(".adjust2");

let listCart = document.querySelector(".listCart");

let total = document.querySelector(".total");

let body = document.querySelector("body");

let quantity = document.querySelector(".quantity");

addBtn.addEventListener("click", () =>{
    body.classList.add("active");
})

closeBtn.addEventListener("click", () =>{
    body.classList.remove("active");
})

let products = [
    {
    id: 1,
    fname: "Haryana Thali",
    images: "hr.jpeg",
    price : 150
},
{
    id: 2,
    fname: "Dahi puri",
    images: "bajra-rotla.jpeg",
    price : 206
},
{
    id: 3,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 150
},
{
    id: 4,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 156
},
{
    id: 5,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 155
},
{
    id: 6,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 154
},
{
    id: 7,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 153
},
{
    id: 8,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 152
},
{
    id: 9,
    fname: "Haryana Thali",
    images: "content_img/hr.jpeg",
    price : 150
},
]

let listCarts = [];

const initApp = () =>{
    products.forEach((value, key) =>{
        let newDiv = document.createElement("div");
        newDiv.classList.add("first1-image");
        newDiv.innerHTML= `
            <img src  = "content_img/${value.images}">
            <div class = "title">${value,fname}</div>
            <div class = "price">${value,price.toLocalString()}
            </div>
            <button onclick="addToCart(${key})"> ADD To Cart </button>

        `
        adjust.appendChild(newDiv)
    })
}

initApp(); */


document.addEventListener("DOMContentLoaded", function() {
    let addBtn = document.querySelector(".shopBtn");
    let closeBtn = document.querySelector(".checkOut");
    let body = document.querySelector("body");

    addBtn.addEventListener("click", () => {
        body.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        body.classList.remove("active");
    });
});


    let products = [
        {
            id: 1,
            fname: "Haryana Thali",
            images: "hr.jpeg",
            price: 150
        },
        {
            id: 2,
            fname: "Aloo Paratha with Curd",
            images: "paratha.jpeg",
            price: 140
        },
        // Add more products as needed
    ];

    let listCarts = [];

    const initApp = () => {
        let adjust = document.querySelector(".adjust2");

        products.forEach((value) => {
            let newDiv = document.createElement("div");
            newDiv.classList.add("first1-image");
            newDiv.innerHTML = `
                <img src="content_img/${value.images}" alt="dishes" />
                <div class="price2">
                    <p>${value.fname}<br />Price Rs. ${value.price}/-</p>
                    <br />
                    <div class="addtoCart">
                        <button class="addCart" onclick="addToCart('${value.images}', '${value.price}')">ADD TO CART</button>
                    </div>
                </div>
            `;
            adjust.appendChild(newDiv);
        });
    };

    initApp();

    function addToCart(image, price) {
        let newCartItem = {
            image: image,
            price: parseInt(price)
        };
        listCarts.push(newCartItem);
        updateCart();
    }

    function updateCart() {
        let listCart = document.querySelector(".listCart");
        let total = document.querySelector(".total");
        let cartTotal = 0;
        listCart.innerHTML = "";
        listCarts.forEach((item) => {
            let newCartItem = document.createElement("div");
            newCartItem.classList.add("items");
            newCartItem.innerHTML = `
                <div class="image">
                    <img src="content_img/${item.image}" alt="" />
                </div>
                <div class="name">${item.fname}</div>
                <div class="totalprice">Rs. ${item.price}/-</div>
                <div class="quantity">
                    <span class="minus">-</span>
                    <span>1</span>
                    <span class="plus">+</span>
                </div>
            `;
            listCart.appendChild(newCartItem);
            cartTotal += item.price;
        });
        total.innerText = `Total: Rs. ${cartTotal}/-`;
    }

