// 1. Ma'lumotlarni saqlash va elementlarni ushlash
let barchaMaxsulotlar = [];
const grid = document.getElementById('product-grid');
const qidiruvInput = document.getElementById('main-search');
const track = document.getElementById('track');
const dotsContainer = document.getElementById('dots-container');
const sliderSection = document.querySelector('.swiper_intro'); // Slayder turgan qism

// Narx formatlash
const format = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// 2. JSON yuklash va Mahsulotlar
fetch('data.json')
    .then(r => r.json())
    .then(json => {
        barchaMaxsulotlar = json.data.main.content
            .filter(blok => blok.products)
            .flatMap(blok => blok.products);

        ekrangaChiqar(barchaMaxsulotlar);
    });

function ekrangaChiqar(ruyxat) {
    grid.innerHTML = ""; 
    ruyxat.forEach(tovar => {
        const rasmId = tovar.photos?.[0]?.key || tovar.mainPhotoKey;
        const rasmUrl = `https://images.uzum.uz/${rasmId}/main_page_banner.jpg`;
        const hozirgiNarx = tovar.minSellPrice;
        const eskiNarx = tovar.minFullPrice || Math.floor(hozirgiNarx * 1.3); 
        
        grid.innerHTML += `
            <div class="product-card">
                <img src="${rasmUrl}" class="product-card-image">
                <div class="card-content">
                    <div class="prices">
                        <p class="current-price">${format(hozirgiNarx)} so'm</p>
                        <p class="old-price">${format(eskiNarx)} so'm</p>
                    </div>
                    <div class="monthly-pay">${format(Math.floor(hozirgiNarx/12))} so'm/oyiga</div>
                    <p class="product-title">${tovar.title}</p>
                    <div class="rating"><span class="star">★</span> 5.0 (1200 sharh)</div>
                </div>
                <button class="buy-button">Ertaga</button>
            </div>
        `;
    });
}

// 3. SWIPER (SLAYDER) MANTIQI
const uzumImages = [
    "https://images.uzum.uz/d505of3s2tab83s6colg/main_page_banner.jpg",
    "https://images.uzum.uz/d54r3uojsv1neacqolog/main_page_banner.jpg",
    "https://images.uzum.uz/d56h1fbs2tab83s8ap3g/main_page_banner.jpg",
    "https://images.uzum.uz/d4nbgndsp2tr82i89150/main_page_banner.jpg",
    "https://images.uzum.uz/d559628jsv1neacqstug/main_page_banner.jpg",
    "https://images.uzum.uz/d2tdb9niub35i07jlgng/main_page_banner.jpg",
    "https://images.uzum.uz/d52ldmgjsv1neacq4kp0/main_page_banner.jpg",
    "https://images.uzum.uz/d18fmngn274lpu39pnp0/main_page_banner.jpg",
    "https://images.uzum.uz/d5625njs2tab83s87as0/main_page_banner.jpg",
    "https://images.uzum.uz/d4rr95jtqdhgicat5s00/main_page_banner.jpg"
];

let index = 0;
let autoPlayInterval;

function initSlider() {
    track.innerHTML = "";
    dotsContainer.innerHTML = "";
    uzumImages.forEach((src, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.innerHTML = `<img src="${src}" alt="Banner ${i+1}">`;
        track.appendChild(slide);

        const dot = document.createElement('div');
        dot.className = i === 0 ? 'dot active' : 'dot';
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    });
    startAutoPlay();
}

function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    index = (index + 1) % uzumImages.length;
    updateSlider();
}

function goToSlide(n) {
    index = n;
    updateSlider();
}

function startAutoPlay() {
    if(autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(nextSlide, 3000);
}


qidiruvInput.addEventListener('input', (hodisa) => {
    const matn = hodisa.target.value.trim().toLowerCase();
    
    
    if (matn.length > 0) {
        sliderSection.style.display = 'none';
        clearInterval(autoPlayInterval);
    } else {
       
        sliderSection.style.display = 'block';
        startAutoPlay();
    }

 
    const saralanganlar = barchaMaxsulotlar.filter(m => 
        m.title.toLowerCase().includes(matn)
    );
    ekrangaChiqar(saralanganlar);
});


qidiruvInput.addEventListener('focus', () => {
    if (qidiruvInput.value.trim().length > 0) {
        sliderSection.style.display = 'none';
    }
});


initSlider();






document.querySelector('#my-lang-select').addEventListener('change', function() {
    var lang = this.value;
    var googleSelect = document.querySelector('.goog-te-combo');
    
    if (googleSelect) {
        googleSelect.value = lang;
        googleSelect.dispatchEvent(new Event('change')); // Google'ni aldab, o'zgardi deb aytamiz
    }
});

// Google Toolbar-ni majburan yashirish funksiyasi
function hideGoogleBar() {
    var googleBar = document.querySelector('.goog-te-banner-frame');
    if (googleBar) {
        googleBar.style.display = 'none';
        document.body.style.top = '0px';
    }
}

// Select o'zgarganda bir necha millisekund kutib funksiyani ishga tushiramiz
document.querySelector('#my-lang-select').addEventListener('change', function() {
    setTimeout(hideGoogleBar, 500); 
});


 const locations = [
            { uz: "Toshkent", reg: "Toshkent sh." },
            { uz: "Sergeli", reg: "Toshkent sh." },
            { uz: "Bektemir", reg: "Toshkent sh." },
            { uz: "Chilonzor", reg: "Toshkent sh." },
            { uz: "Yunusobod", reg: "Toshkent sh." },
            { uz: "Mirzo Ulug‘bek", reg: "Toshkent sh." },
            { uz: "Yashnobod", reg: "Toshkent sh." },
            { uz: "Mirobod", reg: "Toshkent sh." },
            { uz: "Shayxontohur", reg: "Toshkent sh." },
            { uz: "Olmazor", reg: "Toshkent sh." },
            { uz: "Uchtepa", reg: "Toshkent sh." },
            { uz: "Yakkasaroy", reg: "Toshkent sh." },
            { uz: "Yangihayot", reg: "Toshkent sh." },
            { uz: "Chirchiq", reg: "Toshkent vil." },
            { uz: "Angren", reg: "Toshkent vil." },
            { uz: "Olmaliq", reg: "Toshkent vil." },
            { uz: "Bekobod", reg: "Toshkent vil." },
            { uz: "Yangiyo‘l", reg: "Toshkent vil." },
            { uz: "G‘azalkent", reg: "Toshkent vil." },
            { uz: "Samarqand", reg: "Samarqand vil." },
            { uz: "Kattaqo‘rg‘on", reg: "Samarqand vil." },
            { uz: "Buxoro", reg: "Buxoro vil." },
            { uz: "Gijduvon", reg: "Buxoro vil." },
            { uz: "Andijon", reg: "Andijon vil." },
            { uz: "Asaka", reg: "Andijon vil." },
            { uz: "Namangan", reg: "Namangan vil." },
            { uz: "Chust", reg: "Namangan vil." },
            { uz: "Farg'ona", reg: "Farg'ona vil." },
            { uz: "Qo'qon", reg: "Farg'ona vil." },
            { uz: "Marg'ilon", reg: "Farg'ona vil." },
            { uz: "Qarshi", reg: "Qashqadaryo vil." },
            { uz: "Shahrisabz", reg: "Qashqadaryo vil." },
            { uz: "Termiz", reg: "Surxondaryo vil." },
            { uz: "Nukus", reg: "Qoraqalpog'iston" },
            { uz: "Urganch", reg: "Xorazm vil." },
            { uz: "Xiva", reg: "Xorazm vil." },
            { uz: "Navoiy", reg: "Navoiy vil." },
            { uz: "Zarafshon", reg: "Navoiy vil." },
            { uz: "Guliston", reg: "Sirdaryo vil." },
            { uz: "Jizzax", reg: "Jizzax vil." }
        ];

        let currentSelected = localStorage.getItem('userCity') || "Toshkent";
        document.getElementById('headerCityName').innerText = currentSelected;

        const overlay = document.getElementById('overlay');
        const cityList = document.getElementById('cityList');
        const searchInput = document.getElementById('citySearch');

        // 2. MODALNI OCHISH/YOPISH
        document.getElementById('openModal').onclick = () => {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            renderCities(locations);
        };

        const closeFunc = () => {
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        };
        document.getElementById('closeModal').onclick = closeFunc;
        overlay.onclick = (e) => { if(e.target === overlay) closeFunc(); };

        // 3. SHAHARLARNI CHIQARISH (RENDER)
        function renderCities(data) {
            cityList.innerHTML = '';
            data.forEach(item => {
                const isSel = item.uz === currentSelected ? 'selected' : '';
                const li = document.createElement('li');
                li.className = isSel;
                li.innerHTML = `
                    <span>${item.uz}</span>
                    <div style="display:flex; align-items:center;">
                        <span class="region-label">${item.reg}</span>
                        <span class="check-mark">✔</span>
                        <span class="arrow">›</span>
                    </div>
                `;
                li.onclick = () => {
                    currentSelected = item.uz;
                    document.getElementById('headerCityName').innerText = item.uz;
                    localStorage.setItem('userCity', item.uz);
                    renderCities(data);
                    setTimeout(closeFunc, 300);
                };
                cityList.appendChild(li);
            });
        }

        // 4. QIDIRUV (FILTER)
        searchInput.oninput = (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = locations.filter(l => 
                l.uz.toLowerCase().includes(term) || l.reg.toLowerCase().includes(term)
            );
            renderCities(filtered);
        };





// 1. Oldindan berilgan foydalanuvchilar (Baza)
const users = [
    { email: "admin@gmail.com", pass: "1234" },
    { email: "test@mail.ru", pass: "1111" },
    { email: "user@uzum.uz", pass: "7777" }
];

let generatedCode = ""; // Har safar yangi random kod shu yerga tushadi
const authOverlay = document.getElementById('authOverlay');
const loginBtn = document.getElementById('loginBtn'); // HTML dagi kirish tugmasi ID si loginBtn bo'lishi kerak
const btnText = document.getElementById('btnText');   // Tugma ichidagi <p> ID si

// 2. Panelni ochish
if(loginBtn) {
    loginBtn.onclick = (e) => {
        e.preventDefault();
        authOverlay.style.display = 'flex';
        setTimeout(() => {
            authOverlay.classList.add('active');
        }, 10);
    };
}

// 3. Email va Parolni tekshirish (1-qadam)
function handleLogin() {
    const emailEl = document.getElementById('email');
    const passEl = document.getElementById('pass');
    
    // Foydalanuvchini tekshiramiz
    const user = users.find(u => u.email === emailEl.value && u.pass === passEl.value);

    if (user) {
        // TO'G'RI BO'LSA:
        emailEl.classList.remove('error');
        passEl.classList.remove('error');

        // RANDOM 5 XONALI KOD YARATISH
        generatedCode = Math.floor(10000 + Math.random() * 90000).toString();
        alert("Sizning tasdiqlash kodingiz: " + generatedCode);
        
        // Keyingi qadamga o'tish
        document.getElementById('stepLogin').style.display = 'none';
        document.getElementById('stepOTP').style.display = 'block';
    } else {
        // NOTO'G'RI BO'LSA: Qizil berish
        emailEl.classList.add('error');
        passEl.classList.add('error');
        
        // Titrash effekti uchun klassni o'chirib yoqish
        setTimeout(() => {
            emailEl.classList.remove('error');
            passEl.classList.remove('error');
        }, 1000);
    }
}

// 4. SMS Kodni tekshirish (2-qadam)
function handleOTP() {
    const inputs = document.querySelectorAll('.otp-input');
    let enteredValue = "";
    inputs.forEach(i => enteredValue += i.value);

    if (enteredValue === generatedCode) {
        // KOD TO'G'RI: Yashil qilish va Profilga o'zgartirish
        inputs.forEach(i => {
            i.style.borderColor = "#10b981";
            i.style.color = "#10b981";
        });

        setTimeout(() => {
            if(btnText) btnText.innerText = "Profil";
            closeAuthPanel();
        }, 800);
    } else {
        // KOD NOTO'G'RI: Qizil qilish
        inputs.forEach(i => {
            i.classList.add('error');
            i.value = ""; // Tozalab tashlaydi
        });
        
        setTimeout(() => {
            inputs.forEach(i => i.classList.remove('error'));
        }, 1000);
        inputs[0].focus();
    }
}

// 5. Panelni yopish funksiyasi
function closeAuthPanel() {
    authOverlay.classList.remove('active');
    setTimeout(() => {
        authOverlay.style.display = 'none';
        // Qadamlarni boshlang'ich holatga qaytarish
        document.getElementById('stepLogin').style.display = 'block';
        document.getElementById('stepOTP').style.display = 'none';
        // Inputlarni tozalash
        document.getElementById('email').value = "";
        document.getElementById('pass').value = "";
        document.querySelectorAll('.otp-input').forEach(i => i.value = "");
    }, 400);
}

// 6. OTP kiritishda avtomatik keyingi katakka o'tish
const otpInputs = document.querySelectorAll('.otp-input');
otpInputs.forEach((input, index) => {
    input.oninput = () => {
        if (input.value.length === 1 && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }
    };
    // Backspace bosilganda orqaga qaytish
    input.onkeydown = (e) => {
        if (e.key === 'Backspace' && !input.value && index > 0) {
            otpInputs[index - 1].focus();
        }
    };
});


function ekrangaChiqar(ruyxat) {
    grid.innerHTML = ""; 

    ruyxat.forEach((tovar, index) => {
        const rasmId = tovar.photos?.[0]?.key || tovar.mainPhotoKey;
        const rasmUrl = `https://images.uzum.uz/${rasmId}/main_page_banner.jpg`;
        const hozirgiNarx = tovar.minSellPrice;
        const eskiNarx = tovar.minFullPrice || Math.floor(hozirgiNarx * 1.3); 
        
        grid.innerHTML += `
            <div class="product-card" data-index="${index}">
                <img src="${rasmUrl}" class="product-card-image">
                <div class="card-content">
                    <div class="prices">
                        <p class="current-price">${format(hozirgiNarx)} so'm</p>
                        <p class="old-price">${format(eskiNarx)} so'm</p>
                    </div>
                    <div class="monthly-pay">${format(Math.floor(hozirgiNarx/12))} so'm/oyiga</div>
                    <p class="product-title">${tovar.title}</p>
                    <div class="rating"><span class="star">★</span> 5.0 (1200 sharh)</div>
                </div>
                <button class="buy-button">Ertaga</button>
            </div>
        `;
    });

    // 🔥 BARCHA CARDLARGA CLICK QO‘SHISH
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const index = card.dataset.index;
            const tanlanganTovar = ruyxat[index];

            localStorage.setItem(
                'selectedProduct',
                JSON.stringify(tanlanganTovar)
            );

            window.location.href = 'detail.html';
        });
    });
}


