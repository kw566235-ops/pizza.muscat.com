/**
 * Pizza Muscat (بيتزا مسقط) 
 * Application Logic - Vibrant Edition
 */

const PRODUCTS = [
    {
        id: 1,
        name: "مارجريتا إيطالية",
        category: "pizza",
        desc: "صلصة طماطم غنية، جبنة موزاريلا ذائبة، وريحان طازج.",
        image: "pizza_margherita_image_muscat.png",
        prices: { small: 2.5, medium: 3.5, large: 4.5 }
    },
    {
        id: 2,
        name: "بيبروني حار",
        category: "pizza",
        desc: "شرائح بيبروني مقرمشة، جبنة إضافية وفلفل حار.",
        image: "pizza_pepperoni_image_muscat.png",
        prices: { small: 3.0, medium: 4.0, large: 5.0 }
    },
    {
        id: 3,
        name: "خضار المشكل",
        category: "pizza",
        desc: "مزيج من الخضار الطازجة الملونة المقطعة يومياً.",
        image: "pizza_veggie_image_muscat.png",
        prices: { small: 2.8, medium: 3.8, large: 4.8 }
    },
    {
        id: 4,
        name: "سبيشل مسقط",
        category: "pizza",
        desc: "خلطة الشيف السرية مع قطع الدجاج المشوي والصوص المدخن.",
        image: "pizza_special_image_muscat.png",
        prices: { small: 4.5, medium: 5.5, large: 6.5 }
    },
    {
        id: 5,
        name: "فرايز الجبنة والجلابينو",
        category: "fries",
        desc: "بطاطس مقرمشة مغطاة بصوص الجبنة المدخن وجلابينو.",
        image: "vibrant_fries_loaded.png",
        prices: { standard: 1.5, regular: 1.5, large: 2.5 }
    },
    {
        id: 7,
        name: "فرايز الدايناميت",
        category: "fries",
        desc: "بطاطس حارة مغطاة بصوص الدايناميت المميز والبصل الأخضر.",
        image: "vibrant_fries_dynamite.png",
        prices: { standard: 2.5, regular: 2.5, large: 3.5 }
    },
    {
        id: 8,
        name: "فرايز الترفل والبارميزان",
        category: "fries",
        desc: "بطاطس مقرمشة مع زيت الترفل الأبيض وجبن البارميزان المعتق.",
        image: "vibrant_fries_truffle.png",
        prices: { standard: 3.5, regular: 3.5, large: 4.5 }
    },
    {
        id: 6,
        name: "موجيتو الفواكه",
        category: "drinks",
        desc: "مزيج منعش من الفواكه الاستوائية مع النعناع والليمون.",
        image: "vibrant_drinks_mojito.png",
        prices: { regular: 1.2, large: 1.8 }
    },
    {
        id: 9,
        name: "كولر الباشن فروت",
        category: "drinks",
        desc: "باشن فروت طازج مع لمسة من الانتعاش الصيفي.",
        image: "vibrant_drinks_passion.png",
        prices: { regular: 2.0, large: 2.5 }
    },
    {
        id: 10,
        name: "ليمون بالنعناع",
        category: "drinks",
        desc: "الخيار الكلاسيكي المنعش، محضر بخلطتنا الخاصة.",
        image: "vibrant_drinks_mint_lemonade.png",
        prices: { regular: 1.2, large: 1.8 }
    },
    {
        id: 11,
        name: "بلو لاجون",
        category: "drinks",
        desc: "مشروب أزرق منعش مستوحى من المحيط.",
        image: "vibrant_drinks_blue_lagoon.png",
        prices: { regular: 1.5, large: 2.2 }
    }
];

let cart = [];
let user = JSON.parse(localStorage.getItem('pizza_user')) || null;

// UI Elements
const menuGrid = document.getElementById('main-menu');
const cartSidebar = document.getElementById('cart-sidebar');
const cartList = document.getElementById('cart-items-list');
const cartTotal = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-counter');
const welcomeMsg = document.getElementById('user-welcome');
const loginModal = document.getElementById('login-modal');
const toast = document.getElementById('vibrant-toast');
const ticker = document.getElementById('order-ticker');
const paymentModal = document.getElementById('payment-modal');
let selectedPaymentMethod = null;


// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    document.querySelectorAll('.floating-decor').forEach((el, index) => {
        const speed = (index + 1) * 0.2;
        el.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
    
    if (scrolled > 50) document.getElementById('top-nav').classList.add('scrolled');
    else document.getElementById('top-nav').classList.remove('scrolled');
});

function filterMenu(category) {
    const pills = document.querySelectorAll('.btn-cat');
    pills.forEach(p => p.classList.remove('active'));
    if (event) event.target.classList.add('active');

    const filtered = category === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
    renderMenu(filtered);
}

function renderMenu(data = PRODUCTS) {
    menuGrid.innerHTML = data.map(p => {
        const sizeOptions = Object.keys(p.prices).map(size => {
            const label = size === 'small' ? 'صغير' : size === 'medium' ? 'وسط' : size === 'large' ? 'كبير' : size === 'regular' ? 'عادي' : 'ستاندرد';
            return `<option value="${size}">${label} (${p.prices[size].toFixed(3)})</option>`;
        }).join('');
        
        return `
        <div class="pizza-card">
            <img src="${p.image}" class="pizza-img" alt="${p.name}">
            <div class="pizza-info">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <select id="size-${p.id}" style="background:var(--dark); color:white; border:1px solid var(--primary); padding:8px; border-radius:8px;">
                        ${sizeOptions}
                    </select>
                    <button class="cart-btn" onclick="addToCart(${p.id})">أضف +</button>
                </div>
            </div>
        </div>
    `}).join('');
}

function addToCart(pid) {
    const pizza = PRODUCTS.find(p => p.id === pid);
    const size = document.getElementById(`size-${pid}`).value;
    const price = pizza.prices[size];
    
    // Check if item with same ID and SIZE already exists
    const existing = cart.find(it => it.id === pid && it.selectedSize === size);
    if (existing) {
        existing.qty++;
    } else {
        const label = size === 'small' ? 'صغير' : size === 'medium' ? 'وسط' : size === 'large' ? 'كبير' : size === 'regular' ? 'عادي' : 'ستاندرد';
        cart.push({ 
            ...pizza, 
            selectedSize: size, 
            price, 
            qty: 1,
            sizeLabel: label
        });
    }
    
    updateCart();
    
    toast.innerText = `تمت إضافة ${pizza.name}! 😋`;
    toast.classList.add('active');
    setTimeout(() => toast.classList.remove('active'), 2500);
}

function updateCart() {
    cartCount.innerText = cart.reduce((s, it) => s + it.qty, 0);
    cartList.innerHTML = cart.map((item, i) => `
        <div style="margin-bottom:1.5rem; background:rgba(255,255,255,0.03); padding:12px; border-radius:20px; border: 1px solid rgba(255,255,255,0.05);">
            <div style="display:flex; align-items:center; gap:15px; margin-bottom:10px;">
                <img src="${item.image}" style="width:60px; height:60px; object-fit:cover; border-radius:15px;">
                <div style="flex:1;">
                    <div style="font-weight:bold; font-size:1.1rem;">${item.name}</div>
                    <select class="cart-size-select" onchange="updateItemSize(${i}, this.value)">
                        <option value="small" ${item.selectedSize === 'small' ? 'selected' : ''}>صغير</option>
                        <option value="medium" ${item.selectedSize === 'medium' ? 'selected' : ''}>وسط</option>
                        <option value="large" ${item.selectedSize === 'large' ? 'selected' : ''}>كبير</option>
                    </select>
                </div>
                <button onclick="removeFromCart(${i})" style="background:none; border:none; color:var(--primary); cursor:pointer;"><i data-lucide="trash-2" size="20"></i></button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap:12px; background:var(--dark); padding:5px 10px; border-radius:10px;">
                    <button class="qty-btn" onclick="changeQty(${i}, -1)">-</button>
                    <span style="font-weight:900; min-width:20px; text-align:center;">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
                </div>
                <div style="font-weight:900; color:var(--secondary); font-size:1.2rem;">${(item.price * item.qty).toFixed(3)} ر.ع</div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.innerText = `${total.toFixed(3)} ر.ع`;
    
    // Delivery Progress Logic
    const threshold = 10.000;
    const progressFill = document.getElementById('progress-fill');
    const progressMsg = document.getElementById('progress-msg');
    
    if (total >= threshold) {
        progressFill.style.width = '100%';
        progressFill.style.background = '#10b981';
        progressMsg.innerHTML = '<i data-lucide="check-circle" size="14"></i> مبروك! حصلت على توصيل مجاني';
        progressMsg.style.color = '#10b981';
    } else {
        const remaining = threshold - total;
        const percent = (total / threshold) * 100;
        progressFill.style.width = `${percent}%`;
        progressFill.style.background = 'var(--secondary)';
        progressMsg.innerText = `أضف ${remaining.toFixed(3)} ر.ع لتوصيل مجاني!`;
        progressMsg.style.color = 'var(--secondary)';
    }

    lucide.createIcons();
}

function changeQty(i, delta) {
    cart[i].qty += delta;
    if (cart[i].qty < 1) return removeFromCart(i);
    updateCart();
}

function updateItemSize(i, newSize) {
    const item = cart[i];
    item.selectedSize = newSize;
    item.price = item.prices[newSize];
    item.sizeLabel = newSize === 'small' ? 'صغير' : newSize === 'medium' ? 'وسط' : newSize === 'large' ? 'كبير' : newSize === 'regular' ? 'عادي' : 'ستاندرد';
    updateCart();
}

function removeFromCart(i) {
    cart.splice(i, 1);
    updateCart();
}

function toggleCart() {
    if (cartSidebar.style.right === '0px') cartSidebar.style.right = '-100%';
    else cartSidebar.style.right = '0px';
}

function handleLogin(e) {
    e.preventDefault();
    user = {
        name: document.getElementById('user-name').value,
        phone: document.getElementById('user-phone').value
    };
    localStorage.setItem('pizza_user', JSON.stringify(user));
    loginModal.style.visibility = 'hidden';
    loginModal.style.opacity = '0';
    welcomeMsg.innerText = `أهلاً بك، ${user.name.split(' ')[0]} 👋`;
}

function checkout() {
    if (cart.length === 0) return alert('السلة فارغة!');
    if (!user) {
        loginModal.style.visibility = 'visible';
        loginModal.style.opacity = '1';
        return;
    }
    
    // Show Payment Modal
    paymentModal.style.visibility = 'visible';
    paymentModal.style.opacity = '1';
}

function selectPayment(method, el) {
    selectedPaymentMethod = method;
    document.querySelectorAll('.payment-card').forEach(card => card.classList.remove('selected'));
    el.classList.add('selected');
    
    const btn = document.getElementById('final-checkout-btn');
    btn.style.opacity = '1';
    btn.style.pointerEvents = 'all';
}

function closePaymentModal() {
    paymentModal.style.visibility = 'hidden';
    paymentModal.style.opacity = '0';
}

function processFinalOrder() {
    if (!selectedPaymentMethod) return;
    
    let msg = `*طلب جديد من بيتزا مسقط* 🍕\n`;
    msg += `العميل: ${user.name}\nالهاتف: ${user.phone}\n`;
    msg += `-------------------\n`;
    cart.forEach((it, idx) => {
        msg += `${idx+1}. *${it.name}* (${it.sizeLabel}) x${it.qty}\n`;
        msg += `   ${(it.price * it.qty).toFixed(3)} ر.ع\n`;
    });
    const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    msg += `-------------------\n`;
    msg += `*المجموع: ${total.toFixed(3)} ر.ع*\n`;
    if (total >= 10.000) {
        msg += `✅ *التوصيل: مجاني* 🚚\n`;
    } else {
        msg += `ℹ️ *التوصيل: يطبق لاحقاً*\n`;
    }
    msg += `-------------------\n`;
    msg += `💳 *طريقة الدفع: ${selectedPaymentMethod}*\n`;
    msg += `-------------------\n`;
    
    window.open(`https://wa.me/96895528077?text=${encodeURIComponent(msg)}`);
    closePaymentModal();
}


function startTicker() {
    const mockPizzas = ["مارجريتا", "بيبروني", "سبيشل مسقط"];
    const mockNames = ["خالد", "أحمد", "منى", "فاطمة"];
    
    setInterval(() => {
        if (Math.random() > 0.6) {
            const name = mockNames[Math.floor(Math.random()*mockNames.length)];
            const pizza = mockPizzas[Math.floor(Math.random()*mockPizzas.length)];
            ticker.querySelector('span').innerHTML = `قام <b>${name}</b> بطلب <b>${pizza}</b> للتو! 🔥`;
            ticker.style.display = 'flex';
            setTimeout(() => ticker.style.display = 'none', 6000);
        }
    }, 20000);
}

window.onload = () => {
    if (!user) {
        setTimeout(() => {
            loginModal.style.visibility = 'visible';
            loginModal.style.opacity = '1';
        }, 2000);
    } else {
        welcomeMsg.innerText = `أهلاً بك، ${user.name.split(' ')[0]} 👋`;
    }
    renderMenu();
    startTicker();
};
