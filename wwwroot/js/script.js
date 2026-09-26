
const defaultProducts = [
    { name: "Dvoynoy Chiz Burger + Free + Coca-Cola 0.5L", price: 60, img: "https://vash-shampur.ru/upload/iblock/c34/c34791e8460699a22f3099951917f8a9.jpg", tag: "COMBO" },
    { name: "Gamburger 2x + Free 2x + Coca-Cola 0.5L 2x", price: 110, img: "https://chefrestoran.ru/wp-content/uploads/2018/10/combo-gamburger.jpg", tag: "COMBO" },
    { name: "Chiz Burger 3x + Free 3x + Coca-Cola 1L", price: 147, img: "https://www.oshefs.com/wp-content/uploads/2021/04/Combo-Burger.jpg", tag: "COMBO" },
    { name: "Mix Burger 4x + Free 4x + Coca-Cola 1.5L", price: 190, img: "https://munchbox.uz/wp-content/uploads/2022/10/mix-burger-combo.jpg", tag: "COMBO" },
    { name: "Hot-Dog Combo + Free + Pepsi", price: 45, img: "https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6", tag: "COMBO" },

    { name: "Chiz Burger", price: 35, img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9", tag: "BURGER" },
    { name: "Mak Burger", price: 40, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", tag: "BURGER" },
    { name: "Chicken Burger", price: 30, img: "https://images.unsplash.com/photo-1610614819513-58e34989848b", tag: "BURGER" },
    { name: "Double Cheese Burger", price: 55, img: "https://images.unsplash.com/photo-1534790563335-b8401147ae8e", tag: "BURGER" },
    { name: "Beef Burger", price: 45, img: "https://images.unsplash.com/photo-1550547660-d9450f859349", tag: "BURGER" },
    { name: "Zinger Burger", price: 38, img: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9", tag: "BURGER" },
    { name: "Fish Burger", price: 32, img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48", tag: "BURGER" },

    { name: "Lavash Standard", price: 28, img: "https://images.unsplash.com/photo-1626700051175-656a42def4e1", tag: "LAVASH" },
    { name: "Lavash Sirli", price: 32, img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47", tag: "LAVASH" },
    { name: "Lavash Big", price: 38, img: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85", tag: "LAVASH" },
    { name: "Tovuqli Lavash", price: 27, img: "https://images.unsplash.com/photo-1562059390-a761a084768e", tag: "LAVASH" },

    { name: "Pepironi Pizza (Katta)", price: 100, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e", tag: "PIZZA" },
    { name: "Mexican Pizza (O'rta)", price: 75, img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e", tag: "PIZZA" },
    { name: "Margarita Pizza", price: 65, img: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38", tag: "PIZZA" },
    { name: "Gribnaya Pizza", price: 80, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591", tag: "PIZZA" },
    { name: "Assorti Pizza", price: 95, img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47", tag: "PIZZA" },
    { name: "Ohotnichya Pizza", price: 85, img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65", tag: "PIZZA" },

    { name: "Hot-Dog Oddiy", price: 15, img: "https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6", tag: "HOTDOG" },
    { name: "Hot-Dog Qirollik", price: 22, img: "https://images.unsplash.com/photo-1599599810694-b5b37304c041", tag: "HOTDOG" },
    { name: "Shaurma Go'shtli", price: 25, img: "https://images.unsplash.com/photo-1623341214825-9f4f963727da", tag: "SHAURMA" },
    { name: "Shaurma Tovuqli", price: 23, img: "https://images.unsplash.com/photo-1561651823-34feb02250e4", tag: "SHAURMA" },

    { name: "Kartoshka Free", price: 15, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877", tag: "SIDES" },
    { name: "Derevenskaya Kartoshka", price: 18, img: "https://images.unsplash.com/photo-1518013431117-eb1465fd5752", tag: "SIDES" },
    { name: "Naggetsy (6 ta)", price: 22, img: "https://images.unsplash.com/photo-1562967914-608f82629710", tag: "SIDES" },
    { name: "Naggetsy (12 ta)", price: 40, img: "https://images.unsplash.com/photo-1541544741938-0af808871cc0", tag: "SIDES" },
    { name: "Cheese Sticks", price: 25, img: "https://images.unsplash.com/photo-1531384639400-d1dfdc3973fa", tag: "SIDES" },

    { name: "Coca-Cola 0.5L", price: 8, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97", tag: "DRINK" },
    { name: "Coca-Cola 1.5L", price: 15, img: "https://images.unsplash.com/photo-1554866585-cd94860890b7", tag: "DRINK" },
    { name: "Pepsi 0.5L", price: 8, img: "https://images.unsplash.com/photo-1527960669566-f882ba85a4c6", tag: "DRINK" },
    { name: "Fanta 0.5L", price: 8, img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca", tag: "DRINK" },
    { name: "Sprite 0.5L", price: 8, img: "https://images.unsplash.com/photo-1625772290748-39126ddd9627", tag: "DRINK" },
    { name: "Choy (Qora/Ko'k)", price: 4, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574", tag: "DRINK" },
    { name: "Kofe Black", price: 10, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93", tag: "DRINK" },
    { name: "Kappuchino", price: 15, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d", tag: "DRINK" },
    { name: "Sharbat (Sok) 1L", price: 18, img: "https://images.unsplash.com/photo-1613478223719-2ab802602422", tag: "DRINK" }
];

let products = [...defaultProducts]; 
let cart = {};
let userMapLink = "";

async function initApp() {
    await fetchProductsFromAPI(); 
    loadMenu();
    updateUI();
    checkSystemTime();
    setInterval(checkSystemTime, 10000);
}


async function fetchProductsFromAPI() {
    try {
        const response = await fetch('/api/products');
        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                products = data.map(item => ({
                    name: item.name,
                    price: item.price,
                    img: item.img || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
                    tag: item.badge || item.category || "BURGER"
                }));
            }
        }
    } catch (err) {
        console.warn("Serverdan narxlarni olishda xato, standart menyu ishlatiladi:", err);
    }
}

function checkSystemTime() {
    const statusBar = document.getElementById('status-bar');
    const statusPing = document.getElementById('status-ping');
    const statusDot = document.getElementById('status-dot');
    const statusTitle = document.getElementById('status-title');
    const statusSub = document.getElementById('status-sub');
    const clockIcon = document.getElementById('status-clock-icon');

    const now = new Date();
    const hour = now.getHours();
    const min = now.getMinutes();

    const currentTotalMinutes = (hour * 60) + min;
    const startMinutes = 8 * 60;
    const endMinutes = 23 * 60;

    const isOpen = currentTotalMinutes >= startMinutes && currentTotalMinutes < endMinutes;

    if (isOpen) {
        if(statusBar) statusBar.className = "max-w-md mx-auto rounded-[2.5rem] p-5 shadow-xl border-b-4 border-green-700 bg-green-500 text-white flex items-center justify-between";
        if(statusPing) statusPing.className = "animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75";
        if(statusDot) statusDot.className = "relative inline-flex rounded-full h-5 w-5 bg-white";
        if(statusTitle) statusTitle.innerText = "ISH VAQTI OCHIQLIGICHA";
        if(statusSub) statusSub.innerText = "Hozir buyurtma berishingiz mumkin • 08:00 - 23:00";
        if(clockIcon) clockIcon.innerText = "⏳";
    } else {
        if(statusBar) statusBar.className = "max-w-md mx-auto rounded-[2.5rem] p-5 shadow-xl border-b-4 border-red-800 bg-red-600 text-white flex items-center justify-between";
        if(statusPing) statusPing.className = "hidden";
        if(statusDot) statusDot.className = "relative inline-flex rounded-full h-5 w-5 bg-red-200 border-2 border-white";
        if(statusTitle) statusTitle.innerText = "ISH VAQTI TUGADI";
        if(statusSub) statusSub.innerText = "Hozir dam olish vaqti • Ertaga 08:00 da ochiladi";
        if(clockIcon) clockIcon.innerText = "🌙";

        const orderBtn = document.getElementById('confirm-order-btn');
        if(orderBtn) {
            orderBtn.disabled = true;
            orderBtn.style.backgroundColor = "#991b1b";
            orderBtn.innerText = "ISH VAQTI TUGAGAN";
        }
    }
}

function loadMenu() {
    const list = document.getElementById("productGrid");
    if (!list) return;

    list.innerHTML = products.map((p, index) => `
        <div class="product-card bg-white p-4 shadow-sm flex flex-col border border-gray-100 rounded-[2.5rem]" 
             data-name="${p.name.toLowerCase()}" data-tag="${p.tag}">
            <div class="h-36 bg-gray-100 rounded-3xl mb-4 overflow-hidden">
                <img src="${p.img}" class="w-full h-full object-cover">
            </div>
            <h3 class="font-black text-sm uppercase leading-tight h-10 overflow-hidden mb-1 text-gray-800">${p.name}</h3>
            <p class="text-[10px] text-gray-400 font-bold mb-4 uppercase">${p.tag}</p>
            <div class="flex flex-col gap-3 mt-auto">
                <span class="text-xl font-black text-gray-900">${p.price} <span class="text-[10px] font-normal text-gray-500">som</span></span>
                <div id="action-${index}">
                    <button onclick="addToCart(${index}, '${p.name.replace(/'/g, "\\'")}', ${p.price})" class="w-full bg-gray-50 hover:bg-red-600 hover:text-white py-3 rounded-2xl font-black text-[10px] uppercase transition-all">Savatga +</button>
                </div>
                <div id="qty-box-${index}" class="hidden flex items-center justify-between bg-red-600 rounded-2xl p-1">
                    <button onclick="changeQty(${index}, -1)" class="w-10 h-10 text-white"><i class="fas fa-minus"></i></button>
                    <span id="qty-num-${index}" class="font-black text-white">1</span>
                    <button onclick="changeQty(${index}, 1)" class="w-10 h-10 text-white"><i class="fas fa-plus"></i></button>
                </div>
            </div>
        </div>
    `).join("");
}

function addToCart(id, name, price) {
    cart[id] = { id, name, price, qty: 1 };
    document.getElementById(`action-${id}`).classList.add('hidden');
    document.getElementById(`qty-box-${id}`).classList.remove('hidden');
    updateUI();
}

function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) {
        deleteItem(id);
    } else {
        const qtyNum = document.getElementById(`qty-num-${id}`);
        if(qtyNum) qtyNum.innerText = cart[id].qty;
        updateUI();
    }
}

function deleteItem(id) {
    delete cart[id];
    const actionBtn = document.getElementById(`action-${id}`);
    const qtyBox = document.getElementById(`qty-box-${id}`);
    if(actionBtn) actionBtn.classList.remove('hidden');
    if(qtyBox) qtyBox.classList.add('hidden');
    updateUI();
}

function updateUI() {
    let total = 0;
    let count = 0;
    for (let id in cart) {
        total += cart[id].price * cart[id].qty;
        count += cart[id].qty;
    }

    const totalSumEl = document.getElementById('totalSum');
    const totalCountEl = document.getElementById('totalCount');
    const cartBarEl = document.getElementById('cartBar');

    if (totalSumEl) totalSumEl.innerText = total.toLocaleString() + " som";
    if (totalCountEl) totalCountEl.innerText = count + " ta mahsulot";

    if (cartBarEl) {
        if (count > 0) {
            cartBarEl.classList.remove('translate-y-full');
            cartBarEl.classList.add('translate-y-0');
        } else {
            cartBarEl.classList.add('translate-y-full');
            cartBarEl.classList.remove('translate-y-0');
        }
    }
}

function openCartDetails() {
    const modal = document.getElementById('cartDetailsModal');
    if(modal) {
        modal.classList.remove('hidden');
        renderCartItems();
    }
}

function closeCartDetails() {
    const modal = document.getElementById('cartDetailsModal');
    if(modal) modal.classList.add('hidden');
}

function renderCartItems() {
    const list = document.getElementById('cartItemsList');
    let itemsHtml = "";
    let total = 0;

    if (Object.keys(cart).length === 0) {
        list.innerHTML = "<p class='text-center text-gray-500 py-10 font-bold'>Savat bo'sh 😕</p>";
        document.getElementById('cartModalTotal').innerText = "0 som";
        return;
    }

    for (let id in cart) {
        const item = cart[id];
        total += item.price * item.qty;
        itemsHtml += `
            <div class="flex items-center justify-between bg-gray-50 p-4 rounded-[2rem] border border-gray-100">
                <div class="flex flex-col">
                    <h4 class="text-gray-800 font-black text-sm uppercase leading-none">${item.name}</h4>
                    <span class="text-red-600 font-bold text-xs mt-1">${(item.price * item.qty).toLocaleString()} som</span>
                </div>
                <div class="flex items-center gap-3 bg-white shadow-sm border p-1 rounded-full">
                    <button onclick="changeQty(${id}, -1); renderCartItems();" class="w-8 h-8 flex items-center justify-center text-gray-600 font-bold">-</button>
                    <span class="text-gray-800 font-black text-sm">${item.qty}</span>
                    <button onclick="changeQty(${id}, 1); renderCartItems();" class="w-8 h-8 flex items-center justify-center text-gray-600 font-bold">+</button>
                </div>
            </div>
        `;
    }
    list.innerHTML = itemsHtml;
    const modalTotal = document.getElementById('cartModalTotal');
    if(modalTotal) modalTotal.innerText = total.toLocaleString() + " som";
}

function checkout() {
    if (Object.keys(cart).length === 0) {
        alert("Savat bo'sh!");
        return;
    }
    closeCartDetails();
    const checkoutModal = document.getElementById('checkoutModal');
    if(checkoutModal) {
        checkoutModal.classList.remove('hidden');
        calculateTotalWithDelivery();
    }
}

function calculateTotalWithDelivery() {
    let productsTotal = 0;
    for (let id in cart) { productsTotal += cart[id].price * cart[id].qty; }

    const distanceSelect = document.getElementById('distanceSelect');
    let distance = distanceSelect ? parseInt(distanceSelect.value) : 5;

    const deliveryCost = distance * 5;
    const finalTotal = productsTotal + deliveryCost;

    const prepayment = Math.round(finalTotal * 0.3);
    const remainingTotal = finalTotal - prepayment;

    const paymentType = document.getElementById('paymentType').value;
    const cardBlock = document.getElementById('cardInfoBlock');
    const cashBlock = document.getElementById('cashActionBlock');

    if (paymentType === 'Karta') {
        if(cardBlock) cardBlock.classList.remove('hidden');
        if(cashBlock) cashBlock.classList.add('hidden');

        const uzcardCard = "8600123456789012";
        const humoCard   = "9860987654321098";

        document.getElementById('clickLinkUzcard').href = `https://my.click.uz/click_partner/payment?card_id=${uzcardCard}&amount=${prepayment}`;
        document.getElementById('clickLinkHumo').href   = `https://my.click.uz/click_partner/payment?card_id=${humoCard}&amount=${prepayment}`;

        const paymeAmount = prepayment * 100;
        document.getElementById('paymeLinkUzcard').href = `https://checkout.paycom.uz/card/${uzcardCard}/${paymeAmount}`;
        document.getElementById('paymeLinkHumo').href   = `https://checkout.paycom.uz/card/${humoCard}/${paymeAmount}`;

    } else {
        if(cardBlock) cardBlock.classList.add('hidden');
        if(cashBlock) cashBlock.classList.remove('hidden');
    }

    if(document.getElementById('finalCheckoutSum')) document.getElementById('finalCheckoutSum').innerText = finalTotal.toLocaleString();
    if(document.getElementById('prepayAmountText')) document.getElementById('prepayAmountText').innerText = prepayment.toLocaleString();
    if(document.getElementById('remainAmountText')) document.getElementById('remainAmountText').innerText = remainingTotal.toLocaleString();

    return { finalTotal, deliveryCost, distance, prepayment, remainingTotal, paymentType };
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if(modal) modal.classList.add('hidden');
}

function buildOrderText(res, phone, address) {
    let text = `🚀 <b>ФАРМОИШИ НАВ (MAJIDOV EXPRESS)</b>\n\n`;
    text += `📱 <b>Тел:</b> ${phone}\n`;
    text += `🏠 <b>Суроға:</b> ${address}\n`;

    if (userMapLink) {
        text += `📍 <b>Локатсия:</b> <a href="${userMapLink}">Ҷойгиршавии мизоҷ (ИН ҶОРО ЗЕР КУНЕД)</a>\n`;
    } else {
        text += `📍 <b>Локатсия:</b> Фиристода нашуд\n`;
    }

    text += `💳 <b>Усули пардохт:</b> ${res.paymentType}\n`;
    text += `📍 <b>Масофа:</b> ${res.distance} км\n\n`;
    text += ` <b>ТАОМХО:</b>\n`;

    for (let id in cart) {
        text += `🔹 ${cart[id].name} (${cart[id].qty} то) - ${(cart[id].price * cart[id].qty).toLocaleString()} TJS\n`;
    }

    text += `\n───────────────────\n`;
    text += `🚚 <b>Доставка:</b> ${res.deliveryCost} TJS\n`;
    text += `💰 <b>ҶАМЪИ МАБЛАҒ:</b> ${res.finalTotal.toLocaleString()} TJS\n`;
    text += `───────────────────\n`;
    text += `💳 <b>ПЕШПАРДОХТ (30%):</b> ${res.prepayment.toLocaleString()} TJS\n`;
    text += `💵 <b>БА КУРЬЕР НАҚД (70%):</b> ${res.remainingTotal.toLocaleString()} TJS\n`;
    text += `───────────────────\n`;

    if (res.paymentType === 'Karta') {
        text += `\n⚠️ <b>Мизоҷ бояд 30% пешпардохт карда, чекро пешниход кунад.</b>`;
    }
    return text;
}

function sendViaTelegramShare() {
    const phoneInput = document.getElementById('custPhone').value;
    const phone = phoneInput || "977777777";
    const address = document.getElementById('custAddress').value;

    if(!address) { alert("Лутфан, суроғаи худро ворид кунед!"); return; }

    const res = calculateTotalWithDelivery();
    const text = buildOrderText(res, phone, address);

    const operatorTelegramLink = `https://t.me/share/url?url=${encodeURIComponent(text)}\n\nMana shu yerga to'lov chekini rasm qilib biriktiring!`;
    window.open(operatorTelegramLink, '_blank');

    cart = {};
    location.reload();
}

function sendToTelegramBot() {
    const now = new Date();
    const hour = now.getHours();
    if(hour < 8 || hour >= 23) {
        alert("Мубахшед, хозир вақти кории мо нест!");
        return;
    }

    const phoneInput = document.getElementById('custPhone').value;
    const phone = phoneInput || "977777777";
    const address = document.getElementById('custAddress').value;

    if(!address) { alert("Лутфан, суроғаи худро ворид кунед!"); return; }

    const res = calculateTotalWithDelivery();
    const text = buildOrderText(res, phone, address);

    const token = "8327139855:AAEOcwwAnUnGNSyp0OE4CWR5wIW155kPwNU";
    const chatId = "5869116499";

    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(text)}&parse_mode=HTML`;

    fetch(url, { method: 'GET', mode: 'no-cors' })
        .then(() => {
            alert("Фармоиши шумо бо муваффақият қабул шуд! ✅");
            cart = {};
            location.reload();
        })
        .catch(err => {
            console.error("Zaxira tizimi ishga tushdi:", err);
            const imgTrigger = new Image();
            imgTrigger.src = url;

            alert("Фармоиши шумо бо муваффақият қабул шуд! ✅");
            cart = {};
            location.reload();
        });
}

function searchFood() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = card.getAttribute('data-name').includes(input) ? 'flex' : 'none';
    });
}

function showUpsell(productName) {
    const modal = document.getElementById('upsellModal');
    document.getElementById('upsellMsg').innerText = `"${productName}" га яна нималар қўшамиз?`;
    modal.classList.remove('hidden');
}

function handleAddToCartClick(id) {
    const item = products[id];
    if(item && (item.tag === 'LAVASH' || item.tag === 'BURGER')) {
        showUpsell(item.name);
    }
}

function filter(tag) {
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = (tag === 'ALL' || card.getAttribute('data-tag') === tag) ? 'flex' : 'none';
    });
}

function getUserLocation() {
    const btnText = document.getElementById('locationBtnText');
    const addressInput = document.getElementById('custAddress');

    if (!navigator.geolocation) {
        alert("Браузери шумо GPS-ро дастгирӣ намекунад!");
        return;
    }

    btnText.innerText = "Аниқ кардани GPS...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            userMapLink = `https://maps.google.com/?q=${lat},${lon}`;

            btnText.innerText = "Локатсия қабул шуд! ✅";
            btnText.style.color = "#10b981";

            if(!addressInput.value) {
                addressInput.value = "📍 Метавонед ин ҷоро тахрир кунед (Локатсия тавассути GPS)";
            }
        },
        (error) => {
            console.error("GPS xatolik:", error);
            btnText.innerText = "Хатогии GPS ❌";
            alert("Ҷойгиршавиро аниқ карда натавонистем. Лутфан GPS-ро фуру  зон кунед.");
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

document.addEventListener('DOMContentLoaded', initApp);