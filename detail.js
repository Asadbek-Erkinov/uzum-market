document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));
  if (!product) return;

  const img = document.getElementById("productImage");
  const title = document.getElementById("title");
  const priceEl = document.getElementById("price");
  const monthlyEl = document.getElementById("monthly");
  const countEl = document.getElementById("count");

  img.src = `https://images.uzum.uz/${product.photos?.[0]?.key || product.mainPhotoKey}/main_page_banner.jpg`;
  title.innerText = product.title;

  let count = 1;
  let month = 24;
  const basePrice = product.minSellPrice;

  function render() {
    const total = basePrice * count;
    priceEl.innerText = total.toLocaleString() + " so'm";
    monthlyEl.innerText =
      Math.floor(total / month).toLocaleString() +
      " so'm × " + month + " oy";
    countEl.innerText = count;
  }

  render();

  document.getElementById("plus").onclick = () => {
    count++;
    render();
  };

  document.getElementById("minus").onclick = () => {
    if (count > 1) count--;
    render();
  };

  document.querySelectorAll(".installment button").forEach(btn => {
    btn.onclick = () => {
      document.querySelector(".installment .active")?.classList.remove("active");
      btn.classList.add("active");
      month = +btn.dataset.month;
      render();
    };
  });

  document.getElementById("addToCart").onclick = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const index = cart.findIndex(
      i => i.productId === product.productId
    );

    if (index !== -1) {
      cart[index].quantity += count;
    } else {
      cart.push({
        productId: product.productId,
        title: product.title,
        price: basePrice,
        quantity: count,
        image: product.photos?.[0]?.key || product.mainPhotoKey
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "cart.html";
  };
});
