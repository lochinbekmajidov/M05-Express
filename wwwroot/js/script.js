const products = [
    { name: "Hot-Dog Klassik", price: 20, icon: "🌭" },
    { name: "Hot-Dog Pishloqli", price: 25, icon: "🌭" },
    { name: "Burger Big-Max", price: 35, icon: "🍔" },
    { name: "Lavash Go'shtli", price: 30, icon: "🌯" },
    { name: "Club Sandwich", price: 28, icon: "🥪" },
    { name: "Chizburger", price: 32, icon: "🍔" },
    { name: "Doner", price: 40, icon: "🥙" },
    { name: "Pizza Pepperoni", price: 70, icon: "🍕" },
    { name: "Coca-Cola 0.5", price: 10, icon: "🥤" },
    { name: "Fanta 0.5", price: 10, icon: "🥤" }
];

let cart = [];
let total = 0;

// Menyuni yuklash
function loadMenu() {
    const list = document.getElementById('product-list');
    list.innerHTML = "";
    products.forEach(p => {
        list.innerHTML += `
            <div class="bg-white p-5 rounded-3xl shadow-sm hover:shadow-md transition-all flex items-center justify-between border border-gray-50 group">
                <div class="flex items-center space-x-5">
                    <div class="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-all">${p.icon}</div>
                    <div>
                        <h3 class="font-bold text-lg text-dark group-hover:text-orangePrimary transition-all">${p.name}</h3>
                        <p class="text-orangePrimary font-extrabold text-2xl mt-1">${p.price} <span class="text-sm font-medium text-gray-400">somoni</span></p>
                    </div>
                </div>
                <button onclick="addToCart('${p.name}', ${p.price})" class="bg-orangePrimary hover:bg-orangeDark text-white w-12 h-12 rounded-2xl font-bold text-3xl flex items-center justify-center transition-all shadow-md shadow-orange-100 active:scale-95">+</button>
            </div>
        `;
    });
}

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    const cartItemsDiv = document.getElementById('cart-items');
    if (cart.length === 1) cartItemsDiv.innerHTML = "";
    cartItemsDiv.innerHTML += `
        <p class="flex justify-between items-center bg-gray-800/50 p-3 rounded-xl border border-gray-700 text-white text-sm">
            <span>${name}</span> <span class="font-bold text-orangePrimary">${price} somoni</span>
        </p>`;
    document.getElementById('total-price').innerText = total;
}

function showCheckout() {
    if (cart.length === 0) { alert("Savatcha bo'sh!"); return; }
    document.getElementById('page-menu').classList.add('hidden');
    document.getElementById('page-checkout').classList.remove('hidden');
    document.getElementById('prepayment-info').innerHTML = `
        <div class="bg-orange-50 p-6 rounded-3xl mb-6 text-center border border-orange-100 shadow-inner">
            <p class="text-orange-800 font-bold mb-2">Oldindan 30% to'lov:</p>
            <span class="text-4xl font-black text-orangePrimary">${(total * 0.3).toFixed(2)}</span>
            <span class="text-xl font-bold text-orangePrimary">somoni</span>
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

// Telegramga yuborish funksiyasi
async function finishOrder() {
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const time = document.getElementById('arrival-time').value;

    if(!phone || !address) { alert("Iltimos, ma'lumotlarni to'ldiring!"); return; }

    let orderDetails = `📦 *Yangi buyurtma!* (%23MajidovExpress)\n\n📱 Telefon: ${phone}\n🏠 Manzil: ${address}\n⏰ Vaqt: ${time}\n\n🛒 Mahsulotlar:\n`;
    cart.forEach(item => { orderDetails += `- ${item.name}: ${item.price} somoni\n`; });
    orderDetails += `\n💰 Jami: ${total} somoni`;

    const BOT_TOKEN = '8327139855:AAEOcwwAnUnGNSyp0OE4CWR5wIW155kPwNU';
    const CHAT_ID = '5869116499'; // Siz yuborgan ID

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${orderDetails}&parse_mode=Markdown`;

    try {
        await fetch(url);
        document.getElementById('page-checkout').classList.add('hidden');
        document.getElementById('order-message').classList.remove('hidden');
        document.getElementById('booked-time').innerText = time.replace(/-/g, ' ');
    } catch (e) {
        alert("Xatolik yuz berdi! Internetni tekshiring.");
    }
}

loadMenu();