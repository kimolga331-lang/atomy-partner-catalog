const products = [
  { id: 1, name: "Атоми ХемоХИМ", category: "Здоровье", price: 51000, oldPrice: 66300, pv: 60000, image: "https://image.atomy.kz/260_260/RU/goods/R00001/org/612/250523000041612.jpg" },
  { id: 2, name: "Атоми ХемоХИМ набор 4 шт", category: "Наборы", price: 190000, oldPrice: 247000, pv: 240000, image: "https://image.atomy.kz/260_260/RU/goods/R00002/org/605/250523000041605.jpg" },
  { id: 3, name: "Атоми Кофе Арабика 50 шт", category: "Продукты питания", price: 6600, oldPrice: 8600, pv: 2000, image: "https://image.atomy.kz/610_610/RU/goods/R00973/org/646/250523000041646.jpg" },
  { id: 4, name: "Атоми Зубная паста набор 4 шт", category: "Личная гигиена", price: 3400, oldPrice: 4500, pv: 3000, image: "https://image.atomy.kz/610_610/KZ/goods/F00523/org/371/260113000048371.jpg" },
  { id: 5, name: "Атоми Оралкеар набор", category: "Личная гигиена", price: 7800, oldPrice: 10200, pv: 7000, image: "https://image.atomy.kz/610_610/KZ/goods/F00520/org/257/251111000048257.jpg" },
  { id: 6, name: "Атоми Ивнинг Кеар набор", category: "Красота", price: 15300, oldPrice: 19900, pv: 12000, image: "https://image.atomy.kz/610_610/KZ/goods/F00351/org/864/251030000047864.jpg" },
  { id: 7, name: "Атоми Витамин С", category: "Здоровье", price: 12300, oldPrice: 16000, pv: 9000, image: "https://image.atomy.kz/260_260/RU/goods/R00003/org/612/250523000041612.jpg" },
  { id: 8, name: "Атоми Зубная паста набор", category: "Личная гигиена", price: 9600, oldPrice: 12500, pv: 4000, image: "https://image.atomy.kz/610_610/KZ/goods/F00523/org/371/260113000048371.jpg" }
];

const sets = [
  { title: "Утренний старт", text: "Кофе и продукты для бодрого начала дня", image: products[2].image, ids: [3, 7] },
  { title: "Здоровье семьи", text: "Базовый набор для ежедневного ухода", image: products[0].image, ids: [1, 7] },
  { title: "Уход за улыбкой", text: "Набор для комфортной ежедневной гигиены", image: products[3].image, ids: [4, 5] }
];

let cart = JSON.parse(localStorage.getItem("atomy-cart") || "{}");
let activeCategory = "Все";
const format = value => new Intl.NumberFormat("ru-KZ").format(value) + " ₸";

function saveCart() {
  localStorage.setItem("atomy-cart", JSON.stringify(cart));
  renderCart();
}

function getCategories() {
  return ["Все", ...new Set(products.map(product => product.category))];
}

function renderCategories() {
  document.getElementById("categories").innerHTML = getCategories().map(category =>
    `<button class="category ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
  ).join("");
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter(product =>
    (activeCategory === "Все" || product.category === activeCategory) &&
    product.name.toLowerCase().includes(search)
  );
  document.getElementById("productGrid").innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="pv-tag">${product.pv.toLocaleString("ru-RU")} PV</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="price-row">
          <div>
            <span class="old-price">${format(product.oldPrice)}</span>
            <span class="price">${format(product.price)}</span>
          </div>
          <button class="add-button" data-add="${product.id}" aria-label="Добавить ${product.name}">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderSets() {
  document.getElementById("setsGrid").innerHTML = sets.map(set => `
    <article class="set-card">
      <img src="${set.image}" alt="${set.title}" loading="lazy">
      <div class="set-info">
        <h3>${set.title}</h3>
        <p>${set.text}</p>
        <button class="text-button" data-set="${sets.indexOf(set)}">Добавить набор →</button>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const entries = Object.entries(cart).map(([id, quantity]) => ({
    product: products.find(item => item.id === Number(id)),
    quantity
  })).filter(entry => entry.product);
  const totalQuantity = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  document.getElementById("cartCount").textContent = totalQuantity;

  if (!entries.length) {
    document.getElementById("cartItems").innerHTML = '<div class="cart-empty">Корзина пока пуста</div>';
  } else {
    document.getElementById("cartItems").innerHTML = entries.map(({ product, quantity }) => `
      <div class="cart-item">
        <img src="${product.image}" alt="">
        <div><h3>${product.name}</h3><strong>${format(product.price)}</strong></div>
        <div class="qty">
          <button data-minus="${product.id}" aria-label="Уменьшить">−</button>
          <span>${quantity}</span>
          <button data-plus="${product.id}" aria-label="Увеличить">+</button>
        </div>
      </div>
    `).join("");
  }

  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const pv = entries.reduce((sum, entry) => sum + entry.product.pv * entry.quantity, 0);
  document.getElementById("cartTotal").textContent = format(total);
  document.getElementById("cartPv").textContent = pv.toLocaleString("ru-RU");
}

function openDrawer(drawer) {
  document.querySelectorAll(".drawer.open").forEach(item => item.classList.remove("open"));
  drawer.classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDrawers() {
  document.querySelectorAll(".drawer.open").forEach(item => item.classList.remove("open"));
  document.getElementById("overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function sendWhatsApp(message) {
  window.open("https://wa.me/77011456111?text=" + encodeURIComponent(message), "_blank", "noopener");
}

function renderCalculator() {
  document.getElementById("calculatorItems").innerHTML = products.slice(2, 8).map(product => `
    <div class="calc-row">
      <label>${product.name}<small>${format(product.oldPrice - product.price)} экономии за единицу</small></label>
      <div class="calc-controls">
        <button data-calc-minus="${product.id}">−</button>
        <span data-calc-qty="${product.id}">0</span>
        <button data-calc-plus="${product.id}">+</button>
      </div>
    </div>
  `).join("");
  document.querySelectorAll("[data-calc-qty]").forEach(item => item.textContent = "0");
  document.getElementById("yearSaving").textContent = "0 ₸";
}

function updateSaving() {
  let monthly = 0;
  document.querySelectorAll("[data-calc-qty]").forEach(qty => {
    const product = products.find(item => item.id === Number(qty.dataset.calcQty));
    monthly += (product.oldPrice - product.price) * Number(qty.textContent);
  });
  document.getElementById("yearSaving").textContent = format(monthly * 12);
}

document.getElementById("categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", renderProducts);
document.getElementById("productGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = button.dataset.add;
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  button.animate([{ transform: "scale(.8)" }, { transform: "scale(1)" }], { duration: 180 });
});

document.getElementById("setsGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-set]");
  if (!button) return;
  const set = sets[Number(button.dataset.set)];
  set.ids.forEach(id => cart[id] = (cart[id] || 0) + 1);
  saveCart();
  openDrawer(document.getElementById("cartDrawer"));
});

document.getElementById("cartItems").addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  if (plus) cart[plus.dataset.plus] = (cart[plus.dataset.plus] || 0) + 1;
  if (minus) {
    const id = minus.dataset.minus;
    cart[id] -= 1;
    if (cart[id] <= 0) delete cart[id];
  }
  if (plus || minus) saveCart();
});

document.getElementById("cartTop").addEventListener("click", () => openDrawer(document.getElementById("cartDrawer")));
document.getElementById("openCalculator").addEventListener("click", () => openDrawer(document.getElementById("calculatorDrawer")));
document.getElementById("openRegistration").addEventListener("click", () => openDrawer(document.getElementById("registrationDrawer")));
document.getElementById("overlay").addEventListener("click", closeDrawers);
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", closeDrawers));

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-scroll]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.scroll).scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("sendCart").addEventListener("click", () => {
  const entries = Object.entries(cart).map(([id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return product ? `• ${product.name} — ${quantity} шт. × ${format(product.price)}` : "";
  }).filter(Boolean);
  if (!entries.length) {
    sendWhatsApp("Здравствуйте, хочу сделать заказ в Atomy.");
    return;
  }
  const total = Object.entries(cart).reduce((sum, [id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  sendWhatsApp(`Здравствуйте, хочу оформить заказ:\n\n${entries.join("\n")}\n\nИтого: ${format(total)}`);
});

document.getElementById("calculatorItems").addEventListener("click", event => {
  const plus = event.target.closest("[data-calc-plus]");
  const minus = event.target.closest("[data-calc-minus]");
  if (!plus && !minus) return;
  const id = plus ? plus.dataset.calcPlus : minus.dataset.calcMinus;
  const qty = document.querySelector(`[data-calc-qty="${id}"]`);
  qty.textContent = String(Math.max(0, Number(qty.textContent) + (plus ? 1 : -1)));
  updateSaving();
});

document.getElementById("registrationForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message =
    "Здравствуйте, хочу зарегистрироваться в Atomy.\n\n" +
    `Имя: ${data.get("name")}\n` +
    `Телефон: ${data.get("phone")}\n` +
    `Город: ${data.get("city")}`;
  sendWhatsApp(message);
});

renderCategories();
renderProducts();
renderSets();
renderCart();
renderCalculator();
