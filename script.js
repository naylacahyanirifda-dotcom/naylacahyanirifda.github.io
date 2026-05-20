// DARK MODE

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});


// HAMBURGER MENU

const hamburger = document.getElementById("hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// CART SYSTEM

let cart = 0;

const cartCount = document.getElementById("cart-count");

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {

  button.addEventListener("click", () => {

    cart++;

    cartCount.textContent = cart;

    alert("Produk berhasil ditambahkan!");

  });

});


// LOGIN POPUP

const loginBtn = document.querySelector(".login-btn");

const loginPopup = document.getElementById("loginPopup");

const closePopup = document.getElementById("closePopup");

loginBtn.addEventListener("click", () => {

  loginPopup.style.display = "flex";

});

closePopup.addEventListener("click", () => {

  loginPopup.style.display = "none";

});


// NAVBAR SHADOW

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){

    navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";

  }else{

    navbar.style.boxShadow = "none";

  }

});


// ANIMATION CARD

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

  card.style.opacity = "0";

  card.style.transform = "translateY(50px)";

  setTimeout(() => {

    card.style.transition = "0.6s";

    card.style.opacity = "1";

    card.style.transform = "translateY(0)";

  }, index * 200);

});