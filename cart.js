const cartList = document.getElementById("cart-list");
const productsCountEl = document.getElementById("productsCount");
const productsTotalEl = document.getElementById("productsTotal");
const uzumPriceEl = document.getElementById("uzumPrice");
const noUzumPriceEl = document.getElementById("noUzumPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartList.innerHTML = "";

  let totalCount = 0;
  let totalPrice = 0;

  cart.forEach((item, i) => {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;

    cartList.innerHTML += `
     <div class="cart-item">
       <div class="wrap-img">
     <img src="https://images.uzum.uz/${item.image}/main_page_banner.jpg">
     <h3>${item.title}</h3>
       </div>
       
        <div class="wrap-btn">
          <button onclick="changeQty(${i}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${i}, 1)">+</button>
        </div>

        <div class="wrap-price">
        <strong>${(item.price * item.quantity).toLocaleString()} so'm</strong>
        <br>
        <button onclick="removeItem(${i})">❌ yo'q qilish</button>
        </div>

      </div>

    `;
  });

  // 🔢 Mahsulotlar soni
  productsCountEl.innerText = totalCount;

  // 💰 Mahsulotlar jami    
  productsTotalEl.innerText = totalPrice.toLocaleString() + " so'm";

 // 💜 Uzum karta bilan
uzumPriceEl.innerText =
  totalPrice.toLocaleString() + " so'm";

// 💳 Uzum kartasiz (+10%)
const noUzumPrice = Math.floor(totalPrice * 1.1);
noUzumPriceEl.innerText =
  noUzumPrice.toLocaleString() + " so'm";


  localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(index, value) {
  cart[index].quantity += value;
  if (cart[index].quantity < 1) {
    cart[index].quantity = 1;
  }
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

renderCart();
