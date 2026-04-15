const products = [
    { name: "Hot-Dog Klassik", price: 20, icon: "🌭", category: "Fast Food" },
    { name: "Hot-Dog Pishloqli", price: 25, icon: "🌭", category: "Fast Food" },
    { name: "Burger Big-Max", price: 35, icon: "🍔", category: "Fast Food" },
    { name: "Lavash Go'shtli", price: 30, icon: "🌯", category: "Fast Food" },
    { name: "Club Sandwich", price: 28, icon: "🥪", category: "Fast Food" },
    { name: "Chizburger", price: 32, icon: "🍔", category: "Fast Food" },
    { name: "Doner", price: 40, icon: "🥙", category: "Fast Food" },
    { name: "Pizza Pepperoni", price: 70, icon: "🍕", category: "Fast Food" },
    { name: "Coca-Cola 0.5", price: 10, icon: "🥤", category: "Ichimliklar" },
    { name: "Fanta 0.5", price: 10, icon: "🥤", category: "Ichimliklar" }
];

let cart = [];
let total = 0;

function initApp() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
    loadMenu();
}

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }

function loadMenu() {
    const list = document.getElementById('product-list');
    list.innerHTML = "";
    products.forEach(p => {
        list.innerHTML += `
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div class="flex items-center space-x-6">
                    <div class="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-4xl">${p.icon}</div>
                    <div>
                        <h3 class="font-bold text-lg text-dark">${p.name}</h3>
                        <p class="text-orangePrimary font-black text-xl">${p.price} somoni</p>
                    </div>
                </div>
                <button onclick="addToCart('${p.name}', ${p.price})" class="bg-dark hover:bg-orangePrimary text-white w-12 h-12 rounded-xl font-bold">+</button>
            </div>
        `;
    });
}

function renderCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    cartItemsDiv.innerHTML = cart.length === 0 ? '<p class="text-center italic py-2">Hozircha bo\'sh...</p>' : "";
    total = 0;
    cart.forEach(item => {
        total += item.price;
        cartItemsDiv.innerHTML += `
            <div class="flex justify-between bg-gray-900 p-3 rounded-lg text-gray-200 mb-2">
                <span>${item.name}</span>
                <span class="font-bold text-orangePrimary">${item.price} somoni</span>
            </div>`;
    });
    document.getElementById('total-price').innerText = total;
}

function addToCart(name, price) { cart.push({ name, price }); saveCart(); renderCart(); }

function showCheckout() {
    if (cart.length === 0) { alert("Savatcha bo'sh!"); return; }
    document.getElementById('page-menu').classList.add('hidden');
    document.getElementById('page-checkout').classList.remove('hidden');
    document.getElementById('prepayment-info').innerHTML = `
        <div class="bg-orange-50 p-6 rounded-2xl text-center">
            <p class="text-orange-800 font-bold">Oldindan 30% to'lov:</p>
            <span class="text-3xl font-black text-orangePrimary">${(total * 0.3).toFixed(2)} somoni</span>
        </div>`;
}

function selectPayment(type) {
    document.getElementById('card-details').classList.toggle('hidden', type !== 'Card');
    document.getElementById('call-info').classList.toggle('hidden', type !== 'Cash');
    document.getElementById('payment-confirm').classList.remove('hidden');
}

function confirmPayment() {
    document.getElementById('final-submit').classList.remove('hidden');
    document.getElementById('payment-confirm').classList.add('hidden');
}

// 1. Buyurtmani yuborish
async function finishOrder() {
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const time = document.getElementById('arrival-time').value;

    if (!phone || !address) { alert("Iltimos, ma'lumotlarni to'ldiring!"); return; }

    // Mahsulotlar ro'yxatini shakllantirish
    let cartDetails = "";
    cart.forEach(item => {
        cartDetails += `- ${item.name}: ${item.price} somoni\n`;
    });

    try {
        // A. Backendga saqlash
        const response = await fetch('http://localhost:5021/api/order/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                PhoneNumber: phone,
                Address: address,
                TotalAmount: total
            })
        });

        if (!response.ok) throw new Error("Server xatosi!");

        // B. Telegramga yuboriladigan matn (Siz so'ragan format)
        const text = `📦 Yangi buyurtma! (#MajidovExpress)\n\n` +
            `📱 Tel: ${phone}\n` +
            `🏠 Manzil: ${address}\n` +
            `⏰ Vaqt: ${time.replace(/-/g, ' ')}\n\n` +
            `🛒 Mahsulotlar:\n${cartDetails}\n` +
            `💰 Jami: ${total} somoni`;

        const BOT_TOKEN = '8327139855:AAEOcwwAnUnGNSyp0OE4CWR5wIW155kPwNU';
        const CHAT_ID = '5869116499';

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(text)}`);

        // Tozalash
        localStorage.removeItem('cart');
        cart = [];
        renderCart();
        document.getElementById('page-checkout').classList.add('hidden');
        document.getElementById('order-message').classList.remove('hidden');
        document.getElementById('booked-time').innerText = time.replace(/-/g, ' ');

    } catch (e) {
        console.error(e);
        alert("Buyurtma yuborilmadi.");
    }
}

initApp();