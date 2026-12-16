
// Product details stored in an array

let products = [
    {
        name: "Saree",
        description: "Beautiful traditional saree",
        price: 1499,
        image: "images/saree.jpg"
    },
    {
        name: "Kurti",
        description: "Comfortable stylish kurti",
        price: 799,
        image: "images/kurti.jpg"
    },
    {
        name: "Western Wear",
        description: "Trendy western outfit",
        price: 999,
        image: "images/western.jpg"
    },
    {
        name: "Fashion Dress",
        description: "Elegant party wear dress",
        price: 1299,
        image: "images/clothing.jpg"
    },
    {
        name: "Casual Top",
        description: "Beautiful casual top",
        price: 599,
        image: "images/western.jpg"
    },
    {
        name: "Traditional Wear",
        description: "Traditional ethnic outfit",
        price: 1099,
        image: "images/saree.jpg"
    }
];

// Get product container
let productList = document.getElementById("product-list");

// Generate product cards using loop

products.forEach(function(product) {

    productList.innerHTML += `
        <article class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <p>Price: ₹${product.price}</p>

            <button class="add-cart">
                Add to Cart
            </button>

        </article>
    `;

});
let cartCount = 0;

let cart = document.getElementById("cart");

let buttons = document.querySelectorAll(".add-cart");

buttons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        cartCount++;

        cart.innerHTML = "Cart (" + cartCount + ")";

        document.getElementById("message").innerHTML =
            products[index].name + " added to cart successfully!";

    });

});
// Contact Form Validation

let form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message-box").value;

    let formMessage = document.getElementById("form-message");

    if (name.length < 3) {
        formMessage.innerHTML = "Name must contain at least 3 characters!";
    }

    else if (!email.includes("@") || !email.includes(".")) {
        formMessage.innerHTML = "Please enter a valid email!";
    }

    else if (message.length < 10) {
        formMessage.innerHTML = "Message must contain at least 10 characters!";
    }

    else {
        formMessage.innerHTML = "Your enquiry submitted successfully!";
        form.reset();
    }

});
// Time Based Greeting

let hour = new Date().getHours();

let greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.innerHTML = "Good Morning! Welcome to Sandy Store!";
}

else if (hour < 17) {
    greeting.innerHTML = "Good Afternoon! Welcome to Sandy Store!";
}

else if (hour < 20) {
    greeting.innerHTML = "Good Evening! Welcome to Sandy Store!";
}

else {
    greeting.innerHTML = "Good Night! Welcome to Sandy Store!";
}
// Automatic Footer Year

let year = new Date().getFullYear();

document.getElementById("year").innerHTML = year;
// Dark and Light Theme Toggle

let themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.innerHTML = "Light Mode";
    }

    else {
        themeButton.innerHTML = "Dark Mode";
    }

});
// Back to Top Button

let topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    }

    else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
alert("Welcome to Sandy Clothing Store!");
let externalLinks = document.querySelectorAll('#contact a[target="_blank"]');

externalLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        let result = confirm("Do you want to open this external link?");

        if (result == false) {
            event.preventDefault();
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {

    console.log("Sandy Clothing Store Loaded Successfully!");

    const welcomeBtn = document.getElementById("welcomeBtn");

    if (welcomeBtn) {
        welcomeBtn.addEventListener("click", function () {
            alert("Thank you for visiting Sandy Clothing Store!");
        });
    }

});
// Alert message
document.getElementById("welcomeBtn").addEventListener("click", function () {
    alert("Welcome to Sandy Clothing Store!");
});

// Confirm message
document.getElementById("offerBtn").addEventListener("click", function () {
    let answer = confirm("Would you like to explore our fashion offers?");

    if (answer) {
        alert("Enjoy exploring our collection!");
    }
});

// Prompt with validation
document.getElementById("styleBtn").addEventListener("click", function () {
    let style = prompt("Enter your favourite clothing style:");

    if (style && style.trim() !== "") {
        document.getElementById("styleMessage").textContent =
            "Great! You like " + style.trim() + " style.";
    } else {
        alert("Please enter a valid style.");
    }
});
const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {
    musicBtn.addEventListener("click", function () {
        if (music.paused) {
            music.play();
            musicBtn.textContent = "Pause Music";
        } else {
            music.pause();
            musicBtn.textContent = "Play Music";
        }
    });
}

