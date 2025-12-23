// Smooth scroll for navbar
$(".nav-links a").click(function (e) {
    e.preventDefault();
    let target = $(this).attr("href");
    $("html, body").animate({
        scrollTop: $(target).offset().top - 80
    }, 800);
});

const slider = document.getElementById('slider');
const cards = Array.from(slider.children);
const cardWidth = cards[0].offsetWidth + 20; // card width + gap

// Clone cards for infinite scroll
cards.forEach(card => slider.appendChild(card.cloneNode(true)));

let scrollAmount = 0;

function slideRight() {
  scrollAmount += cardWidth;
  if (scrollAmount >= slider.scrollWidth / 2) scrollAmount = 0;
  slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}

function slideLeft() {
  scrollAmount -= cardWidth;
  if (scrollAmount < 0) scrollAmount = slider.scrollWidth / 2 - cardWidth;
  slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}

/*function slideRight() {
  scrollAmount += cardWidth;
  
  // If reached the cloned part, reset to original start
  if (scrollAmount >= slider.scrollWidth / 2) {
    scrollAmount = 0;
    slider.scrollLeft = 0;
  }
  
  slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}

function slideLeft() {
  scrollAmount -= cardWidth;
  
  // If scroll goes before start, jump to cloned end
  if (scrollAmount < 0) {
    scrollAmount = slider.scrollWidth / 2 - cardWidth;
    slider.scrollLeft = scrollAmount;
  }
  
  slider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}


// // Buy button animation
// $(".btn-buy").click(function () {
//     $(this).text("Added ✔").css("background", "green");
// });
// $(".btn-buy").mouseleave(function () {
//     $(this).text("Buy Now").css("background", "#ff6f61");
// });*/

/* ================= HERO CAROUSEL JS ================= */

const heroSlider = document.querySelector('.slider');

document.addEventListener('click', function (e) {
  if (e.target.classList.contains('next')) {
    heroSlider.append(heroSlider.firstElementChild);
  }
  if (e.target.classList.contains('prev')) {
    heroSlider.prepend(heroSlider.lastElementChild);
  }
});




// function filterProducts(category) {
//   const products = document.querySelectorAll(".product-card");

//   products.forEach(product => {
//     if (category === "all") {
//       product.style.display = "block";
//     } else if (product.classList.contains(category)) {
//       product.style.display = "block";
//     } else {
//       product.style.display = "none";
//     }
//   });
// }

// function filterProducts(category) {
//   const cards = document.querySelectorAll(".product-card");

//   cards.forEach(card => {
//     if (card.dataset.category === category) {
//       card.style.display = "block";
//     } else {
//       card.style.display = "none";
//     }
//   });
// }
// let allProducts = [];

// fetch("products.json")
//   .then(res => res.json())
//   .then(data => {
//     allProducts = data;
//     renderProducts(allProducts);
//   });

  // Home page product rendering
function renderProducts(products) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="col-md-3 product-card" data-category="${product.category}">
        <div class="flip-card">
          <div class="flip-inner">

            <div class="flip-front">
              <img src="${product.image}" alt="${product.name}">
              <h5 class="style">${product.name}</h5>
            </div>

            <div class="flip-back">
              <p>${product.detail}</p>
              <p class="style">Rs ${product.price}</p>
              <a class="btn-grad" href="#">Buy Now</a>
            </div>

          </div>
        </div>
      </div>
    `;
  });
}

// function filterProducts(category) {
//   const filtered = allProducts.filter(p => p.category === category);
//   renderProducts(filtered);
// }

// function showAll() {
//   renderProducts(allProducts);
// }


