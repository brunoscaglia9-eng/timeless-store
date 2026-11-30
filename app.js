// ---------- Catálogo ----------
const TOPS = ["S", "M", "L", "XL"];
const PRODUCTS = [
  { id: "sp5der-web-hoodie", brand: "Sp5der", name: "Buzo Spire Pink", cat: "Buzos", price: 80000, imgs: ["img_3716", "img_3723"], sizes: TOPS, badge: "Hot", desc: "Hoodie negro con telaraña rosa en puff print y strass en las mangas. Algodón pesado, fit oversize." },
  { id: "chrome-horseshoe-tee", brand: "Chrome Hearts", name: "Remera Horseshoe", cat: "Remeras", price: 40000, imgs: ["img_3748", "img_3745"], sizes: TOPS, badge: "Nuevo", desc: "Remera negra con herradura blanca estampada en la espalda y cruz en el pecho. Logo en la manga." },
  { id: "jordan-4-black", brand: "Jordan", name: "Jordan 4 All Black", cat: "Calzado", price: 80000, imgs: ["img_3874"], sizes: ["40", "41", "42", "43"], soldOut: ["40", "41", "43"], badge: "Último par", desc: "Jordan 4 totalmente negras, nubuck y detalles en goma. Con caja original. Único par disponible en talle 42." },
  { id: "corteiz-alcatraz-tee", brand: "Corteiz", name: "Remera Alcatraz Pink", cat: "Remeras", price: 40000, imgs: ["img_3706", "img_3709"], sizes: TOPS, desc: "Remera boxy negra con el clásico logo Alcatraz en rosa. Tela gruesa, cuello reforzado." },
  { id: "adidas-puffer", brand: "Adidas", name: "Campera Puffer Black", cat: "Camperas", price: 80000, imgs: ["img_3679", "img_3680"], sizes: TOPS, desc: "Campera inflable con capucha desmontable, logo bordado al frente y logo grande en la espalda. Para el frío en serio." },
  { id: "carhartt-detroit", brand: "Carhartt", name: "Campera Detroit Washed", cat: "Camperas", price: 80000, imgs: ["img_3849"], sizes: ["M", "L", "XL"], desc: "Detroit jacket en canvas lavado negro, cuello de corderoy y forro interior. Un clásico que mejora con el uso." },
  { id: "emotion-angel-black", brand: "Emotion", name: "Remera Angel Black", cat: "Remeras", price: 52000, imgs: ["img_3761", "img_3764"], sizes: TOPS, desc: "Remera negra con ángel y lettering graffiti al frente; monograma gigante en la espalda." },
  { id: "emotion-angel-white", brand: "Emotion", name: "Remera Angel White", cat: "Remeras", price: 52000, imgs: ["img_3753", "img_3757"], sizes: TOPS, desc: "La versión blanca: querubín a color al frente y monograma gris en la espalda." },
  { id: "embossed-hoodie", brand: "Timeless Select", name: "Buzo Embossed Black", cat: "Buzos", price: 50000, imgs: ["img_3768", "img_3773"], sizes: TOPS, desc: "Hoodie negro con gráfico en relieve tono sobre tono, adelante y atrás. Minimalista y pesado." },
  { id: "jordan-tracksuit", brand: "Jordan", name: "Conjunto Tech Grey", cat: "Buzos", price: 80000, imgs: ["img_3832"], sizes: TOPS, badge: "Conjunto", desc: "Conjunto campera con capucha + jogger en gris con paneles negros. Jumpman bordado." },
  { id: "chrome-cross-cap", brand: "Chrome Hearts", name: "Gorra CH Cross Black", cat: "Gorras", price: 30000, imgs: ["img_3877"], sizes: ["Única"], desc: "Gorra negra con CH bordado y parches de cruces en cuero. Cierre ajustable." },
  { id: "chrome-trucker-pink", brand: "Chrome Hearts", name: "Trucker Hollywood Pink", cat: "Gorras", price: 30000, imgs: ["img_3893"], sizes: ["Única"], badge: "Pink", desc: "Trucker rosa y blanca con parche Hollywood. Malla trasera y snapback." },
  { id: "bastard-studios-tee", brand: "Bastard", name: "Remera Studios 13", cat: "Remeras", price: 58000, imgs: ["img_3689"], sizes: TOPS, desc: "Remera negra con gráficos Bstrd Studios en blanco al frente." },
  { id: "bastard-logo-tee", brand: "Bastard", name: "Remera Logo Mini", cat: "Remeras", price: 48000, imgs: ["img_3686"], sizes: TOPS, desc: "Remera negra básica con logo chico en el pecho. La que vas a usar todos los días." },
  { id: "polo-pony-tee", brand: "Ralph Lauren", name: "Remera Pony Black", cat: "Remeras", price: 45000, imgs: ["img_3737", "img_3739"], sizes: TOPS, desc: "Remera negra con el pony bordado al tono. Clásica, limpia, combina con todo." },
];
const CATS = ["Todo", "Remeras", "Buzos", "Camperas", "Gorras", "Calzado"];
const FREE_SHIP = 120000;
const STORE_KEY = "timeless-cart";

// ---------- Helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const money = (n) => "$" + n.toLocaleString("es-AR");
const src = (k) => `img/${k}.jpg`;
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
  if (Array.isArray(saved)) cart = saved.filter((l) => byId(l.id));
} catch { cart = []; }
const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch {} };

// ---------- Filtros + grilla ----------
let currentCat = "Todo";
function renderFilters() {
  $("#filters").innerHTML = CATS.map((c) => {
    const n = c === "Todo" ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c).length;
    return `<button class="chip" role="tab" aria-selected="${c === currentCat}" data-cat="${c}">${c}<span class="n">${n}</span></button>`;
  }).join("");
}
function renderGrid() {
  const list = currentCat === "Todo" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === currentCat);
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" data-open="${p.id}" style="animation-delay:${i * 40}ms" tabindex="0" aria-label="${esc(p.name)}">
      <div class="card-media">
        ${p.badge ? `<span class="badge ${p.badge === "Pink" ? "pink" : ""}">${esc(p.badge)}</span>` : ""}
        <img src="${src(p.imgs[0])}" alt="${esc(p.brand + " " + p.name)}" loading="lazy">
        ${p.imgs[1] ? `<img class="alt" src="${src(p.imgs[1])}" alt="" loading="lazy">` : ""}
        <button class="quick" data-open="${p.id}">Ver producto</button>
      </div>
      <div class="card-info">
        <div><p class="card-brand">${esc(p.brand)}</p><p class="card-name">${esc(p.name)}</p></div>
        <p class="card-price">${p.was ? `<s>${money(p.was)}</s>` : ""}${money(p.price)}</p>
      </div>
    </article>`).join("");
}
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  currentCat = b.dataset.cat;
  renderFilters();
  renderGrid();
});

// ---------- Modal de producto ----------
const modal = $("#modal");
let active = null, chosenSize = null;
function openProduct(id) {
  const p = byId(id);
  if (!p) return;
  active = p;
  chosenSize = p.sizes.length === 1 ? p.sizes[0] : null;
  $("#mBrand").textContent = p.brand + " · " + p.cat;
  $("#mTitle").textContent = p.name;
  $("#mPrice").innerHTML = money(p.price) + (p.was ? `<s>${money(p.was)}</s>` : "");
  $("#mInstall").textContent = `3 cuotas sin interés de ${money(Math.round(p.price / 3))} · ${money(Math.round(p.price * 0.9))} con transferencia`;
  $("#mDesc").textContent = p.desc;
  setMainImg(0);
  $("#mThumbs").innerHTML = p.imgs.length > 1
    ? p.imgs.map((k, i) => `<button data-thumb="${i}" aria-current="${i === 0}" aria-label="Foto ${i + 1}"><img src="${src(k)}" alt=""></button>`).join("")
    : "";
  renderSizes();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function setMainImg(i) {
  $("#mImg").src = src(active.imgs[i]);
  $("#mImg").alt = active.brand + " " + active.name;
  document.querySelectorAll("#mThumbs button").forEach((b) => b.setAttribute("aria-current", String(+b.dataset.thumb === i)));
}
function renderSizes() {
  const sold = active.soldOut || [];
  $("#mSizes").innerHTML = active.sizes.map((s) =>
    `<button class="size" data-size="${s}" aria-pressed="${s === chosenSize}" ${sold.includes(s) ? "disabled" : ""}>${s}</button>`).join("");
  const btn = $("#mAdd");
  btn.disabled = !chosenSize;
  btn.textContent = chosenSize ? `Agregar al carrito — ${money(active.price)}` : "Elegí un talle";
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!drawer.classList.contains("open")) document.body.style.overflow = "";
}
$("#mThumbs").addEventListener("click", (e) => { const b = e.target.closest("[data-thumb]"); if (b) setMainImg(+b.dataset.thumb); });
$("#mSizes").addEventListener("click", (e) => { const b = e.target.closest("[data-size]"); if (b && !b.disabled) { chosenSize = b.dataset.size; renderSizes(); } });
$("#mAdd").addEventListener("click", () => {
  if (!active || !chosenSize) return;
  addToCart(active.id, chosenSize);
  closeModal();
  toast(`${active.name} (${chosenSize}) agregado al carrito`);
});
modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });

document.addEventListener("click", (e) => {
  const o = e.target.closest("[data-open]");
  if (o && !modal.contains(o)) openProduct(o.dataset.open);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); closeCart(); }
  if (e.key === "Enter" && e.target.matches(".card")) openProduct(e.target.dataset.open);
});

// ---------- Carrito ----------
const drawer = $("#drawer");
function addToCart(id, size) {
  const line = cart.find((l) => l.id === id && l.size === size);
  if (line) line.qty++;
  else cart.push({ id, size, qty: 1 });
  save();
  renderCart();
  const c = $("#cartCount");
  c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
}
function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  save();
  renderCart();
}
function subtotal() { return cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0); }
function renderCart() {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  $("#cartCount").textContent = count;
  const body = $("#cartItems");
  if (!cart.length) {
    body.innerHTML = `<div class="empty"><img src="img/logo-white.png" alt=""><p>Tu carrito está vacío.</p><p style="margin-top:6px">Date una vuelta por la tienda.</p></div>`;
  } else {
    body.innerHTML = cart.map((l, i) => {
      const p = byId(l.id);
      return `<div class="line">
        <img src="${src(p.imgs[0])}" alt="">
        <div>
          <p class="line-name">${esc(p.name)}</p>
          <p class="line-meta">${esc(p.brand)} · Talle ${esc(l.size)}</p>
          <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Restar">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="Sumar">+</button></div>
        </div>
        <div class="line-right"><strong>${money(p.price * l.qty)}</strong><button class="remove" data-rm="${i}">Quitar</button></div>
      </div>`;
    }).join("");
  }
  const sub = subtotal();
  $("#cartSubtotal").textContent = money(sub);
  $("#cartTransfer").textContent = money(Math.round(sub * 0.9));
  $("#shipFill").style.width = Math.min(100, (sub / FREE_SHIP) * 100) + "%";
  $("#shipMsg").textContent = sub >= FREE_SHIP ? "¡Tenés envío gratis!" : `Te faltan ${money(FREE_SHIP - sub)} para el envío gratis`;
  const co = $("#checkout");
  co.setAttribute("aria-disabled", String(!cart.length));
  co.href = cart.length ? "https://wa.me/5493406649403?text=" + encodeURIComponent(orderMessage()) : "https://wa.me/5493406649403";
}
function orderLines() {
  return cart.map((l) => { const p = byId(l.id); return `• ${p.brand} ${p.name} (${l.size}) x${l.qty} — ${money(p.price * l.qty)}`; });
}
function orderMessage(cliente) {
  const quien = cliente ? `Soy ${cliente.nombre} (${cliente.entrega}). ` : "";
  return `Hola Timeless! ${quien}Quiero hacer este pedido:\n${orderLines().join("\n")}\n\nTotal: ${money(subtotal())}`;
}
$("#cartItems").addEventListener("click", (e) => {
  const q = e.target.closest("[data-q]");
  if (q) return changeQty(+q.dataset.q, +q.dataset.d);
  const r = e.target.closest("[data-rm]");
  if (r) { cart.splice(+r.dataset.rm, 1); save(); renderCart(); }
});
function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); if (!modal.classList.contains("open")) document.body.style.overflow = ""; }
$("#cartOpen").addEventListener("click", openCart);
drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close-cart]")) closeCart(); });

// ---------- Checkout: registra el pedido y abre WhatsApp ----------
// URL de la aplicación web de Google Apps Script (termina en /exec).
// Vacía = no se registra nada y solo se abre WhatsApp, como antes.
let URL_AUTOMATIZACION = "https://script.google.com/macros/s/AKfycbwyiy6sYwBUHRDud7qNrhcFhx-9EXHFUKtowVoEbpZjW-duU9avmydRb67yfyjCRxo/exec";

const coForm = $("#coForm");
function datosCliente() {
  const f = new FormData(coForm);
  return {
    nombre: String(f.get("nombre") || "").trim(),
    telefono: String(f.get("telefono") || "").trim(),
    email: String(f.get("email") || "").trim(),
    entrega: String(f.get("entrega") || "Envío"),
    sitio_web: String(f.get("sitio_web") || ""),
  };
}
function registrarPedido(cliente) {
  if (!URL_AUTOMATIZACION) return;
  const datos = new URLSearchParams({
    ...cliente,
    detalle: orderLines().join("\n"),
    total: String(subtotal()),
  });
  // sendBeacon se envía aunque se abra WhatsApp enseguida y no lo frena el bloqueador de pop-ups.
  const enviado = navigator.sendBeacon && navigator.sendBeacon(URL_AUTOMATIZACION, datos);
  if (!enviado) fetch(URL_AUTOMATIZACION, { method: "POST", mode: "no-cors", keepalive: true, body: datos }).catch(() => {});
}
$("#checkout").addEventListener("click", (e) => {
  if (!cart.length) { e.preventDefault(); return; }
  if (!coForm.checkValidity()) {
    e.preventDefault();
    coForm.reportValidity();
    toast("Completá tu nombre y WhatsApp para seguir");
    return;
  }
  const cliente = datosCliente();
  registrarPedido(cliente);
  e.currentTarget.href = "https://wa.me/5493406649403?text=" + encodeURIComponent(orderMessage(cliente));
  toast("Abrimos WhatsApp con tu pedido");
});

// ---------- Toast ----------
let tt;
function toast(t) {
  const el = $("#toast");
  el.textContent = t;
  el.classList.add("show");
  clearTimeout(tt);
  tt = setTimeout(() => el.classList.remove("show"), 2400);
}

// ---------- Init ----------
$("#dropPrice").textContent = money(byId("jordan-4-black").price);
renderFilters();
renderGrid();
renderCart();
