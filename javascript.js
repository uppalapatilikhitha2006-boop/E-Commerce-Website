// FILTER PRODUCTS

function filterProducts(category){

  const products =
  document.querySelectorAll(".product-card");

  products.forEach(product => {

    if(product.classList.contains(category)){

      product.style.display = "block";

    }else{

      product.style.display = "none";

    }

  });

  document.getElementById("products")
  .scrollIntoView({
    behavior:"smooth"
  });

}

// SHOW ALL PRODUCTS

function showAllProducts(){

  const products =
  document.querySelectorAll(".product-card");

  products.forEach(product => {

    product.style.display = "block";

  });

  document.getElementById("products")
  .scrollIntoView({
    behavior:"smooth"
  });

}

// ADD TO CART

const cartButtons =
document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

  button.addEventListener("click", () => {

    alert("Product Added To Cart 🛒");

  });

});

// CONTACT FORM

const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit",
function(e){

  e.preventDefault();

  alert("Message Sent Successfully ✅");

  contactForm.reset();

});