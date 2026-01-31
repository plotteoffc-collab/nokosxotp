// ==========================================
// 1. KONFIGURASI SUPABASE & API
// ==========================================
//
const SUPABASE_URL = 'https://xorcesudrehjsjxrmakz.supabase.co'; 
const SUPABASE_KEY = 'sb_publishable_9ojLa84xhdqy_JJpk7LMkg_pWj5wXPn';
const API_KEY_OTP  = 'otp_bQpYiyoyQAjUHotw'; // RumahOTP API Key

// Inisialisasi Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Variabel Global
let currentUser = null;
let isSignUpMode = false;
let currentOrderId = null;

// ==========================================
// 2. YETI ANIMATION LOGIC (Full Code)
// ==========================================
gsap.registerPlugin(MorphSVGPlugin);

var emailLabel = document.querySelector('#loginEmailLabel'),
    email = document.querySelector('#loginEmail'),
    password = document.querySelector('#loginPassword'),
    showPasswordCheck = document.querySelector('#showPasswordCheck'),
    showPasswordToggle = document.querySelector('#showPasswordToggle'),
    mySVG = document.querySelector('.svgContainer'),
    twoFingers = document.querySelector('.twoFingers'),
    armL = document.querySelector('.armL'),
    armR = document.querySelector('.armR'),
    eyeL = document.querySelector('.eyeL'),
    eyeR = document.querySelector('.eyeR'),
    nose = document.querySelector('.nose'),
    mouth = document.querySelector('.mouth'),
    mouthBG = document.querySelector('.mouthBG'),
    mouthSmallBG = document.querySelector('.mouthSmallBG'),
    mouthMediumBG = document.querySelector('.mouthMediumBG'),
    mouthLargeBG = document.querySelector('.mouthLargeBG'),
    mouthMaskPath = document.querySelector('#mouthMaskPath'),
    mouthOutline = document.querySelector('.mouthOutline'),
    tooth = document.querySelector('.tooth'),
    tongue = document.querySelector('.tongue'),
    chin = document.querySelector('.chin'),
    face = document.querySelector('.face'),
    eyebrow = document.querySelector('.eyebrow'),
    outerEarL = document.querySelector('.earL .outerEar'),
    outerEarR = document.querySelector('.earR .outerEar'),
    earHairL = document.querySelector('.earL .earHair'),
    earHairR = document.querySelector('.earR .earHair'),
    hair = document.querySelector('.hair'),
    bodyBG = document.querySelector('.bodyBGnormal'),
    bodyBGchanged = document.querySelector('.bodyBGchanged');

var activeElement, curEmailIndex, screenCenter, svgCoords, emailCoords, emailScrollMax, chinMin = .5, dFromC, mouthStatus = "small", blinking, eyeScale = 1, eyesCovered = false, showPasswordClicked = false;
var eyeLCoords, eyeRCoords, noseCoords, mouthCoords, eyeLAngle, eyeLX, eyeLY, eyeRAngle, eyeRX, eyeRY, noseAngle, noseX, noseY, mouthAngle, mouthX, mouthY, mouthR, chinX, chinY, chinS, faceX, faceY, faceSkew, eyebrowSkew, outerEarX, outerEarY, hairX, hairS;

function initLoginForm() {
    svgCoords = getPosition(mySVG);
    emailCoords = getPosition(email);
    screenCenter = svgCoords.x + (mySVG.offsetWidth / 2);
    eyeLCoords = { x: svgCoords.x + 84, y: svgCoords.y + 76 };
    eyeRCoords = { x: svgCoords.x + 113, y: svgCoords.y + 76 };
    noseCoords = { x: svgCoords.x + 97, y: svgCoords.y + 81 };
    mouthCoords = { x: svgCoords.x + 100, y: svgCoords.y + 100 };

    email.addEventListener('focus', onEmailFocus);
    email.addEventListener('blur', onEmailBlur);
    email.addEventListener('input', onEmailInput);
    emailLabel.addEventListener('click', onEmailLabelClick);

    password.addEventListener('focus', onPasswordFocus);
    password.addEventListener('blur', onPasswordBlur);
    showPasswordCheck.addEventListener('change', onPasswordToggleChange);
    showPasswordCheck.addEventListener('focus', onPasswordToggleFocus);
    showPasswordCheck.addEventListener('blur', onPasswordToggleBlur);
    showPasswordCheck.addEventListener('click', onPasswordToggleClick);
    showPasswordToggle.addEventListener('mouseup', onPasswordToggleMouseUp);
    showPasswordToggle.addEventListener('mousedown', onPasswordToggleMouseDown);

    gsap.set(armL, { x: -93, y: 220, rotation: 105, transformOrigin: "top left" });
    gsap.set(armR, { x: -93, y: 220, rotation: -105, transformOrigin: "top right" });
    gsap.set(mouth, { transformOrigin: "center center" });
    startBlinking(5);
    emailScrollMax = email.scrollWidth;
}

function calculateFaceMove(e) {
    var carPos = email.selectionEnd || email.value.length;
    var div = document.createElement('div'), span = document.createElement('span'), copyStyle = getComputedStyle(email);
    [].forEach.call(copyStyle, function (prop) { div.style[prop] = copyStyle[prop]; });
    div.style.position = 'absolute'; document.body.appendChild(div);
    div.textContent = email.value.substr(0, carPos); span.textContent = email.value.substr(carPos) || '.'; div.appendChild(span);
    var caretCoords = getPosition(span);
    dFromC = screenCenter - (caretCoords.x + emailCoords.x);
    eyeLAngle = getAngle(eyeLCoords.x, eyeLCoords.y, emailCoords.x + caretCoords.x, emailCoords.y + 25);
    eyeRAngle = getAngle(eyeRCoords.x, eyeRCoords.y, emailCoords.x + caretCoords.x, emailCoords.y + 25);
    noseAngle = getAngle(noseCoords.x, noseCoords.y, emailCoords.x + caretCoords.x, emailCoords.y + 25);
    mouthAngle = getAngle(mouthCoords.x, mouthCoords.y, emailCoords.x + caretCoords.x, emailCoords.y + 25);
    
    eyeLX = Math.cos(eyeLAngle) * 20; eyeLY = Math.sin(eyeLAngle) * 10;
    eyeRX = Math.cos(eyeRAngle) * 20; eyeRY = Math.sin(eyeRAngle) * 10;
    noseX = Math.cos(noseAngle) * 23; noseY = Math.sin(noseAngle) * 10;
    mouthX = Math.cos(mouthAngle) * 23; mouthY = Math.sin(mouthAngle) * 10;
    mouthR = Math.cos(mouthAngle) * 6;
    chinX = mouthX * .8; chinY = mouthY * .5; chinS = 1 - ((dFromC * .15) / 100);
    if (chinS > 1) { chinS = 1 - (chinS - 1); if (chinS < chinMin) { chinS = chinMin; } }
    faceX = mouthX * .3; faceY = mouthY * .4; faceSkew = Math.cos(mouthAngle) * 5; eyebrowSkew = Math.cos(mouthAngle) * 25;
    outerEarX = Math.cos(mouthAngle) * 4; outerEarY = Math.cos(mouthAngle) * 5; hairX = Math.cos(mouthAngle) * 6; hairS = 1.2;

    gsap.to(eyeL, 1, { x: -eyeLX, y: -eyeLY, ease: "expo.out" });
    gsap.to(eyeR, 1, { x: -eyeRX, y: -eyeRY, ease: "expo.out" });
    gsap.to(nose, 1, { x: -noseX, y: -noseY, rotation: mouthR, transformOrigin: "center center", ease: "expo.out" });
    gsap.to(mouth, 1, { x: -mouthX, y: -mouthY, rotation: mouthR, transformOrigin: "center center", ease: "expo.out" });
    gsap.to(chin, 1, { x: -chinX, y: -chinY, scaleY: chinS, ease: "expo.out" });
    gsap.to(face, 1, { x: -faceX, y: -faceY, skewX: -faceSkew, transformOrigin: "center top", ease: "expo.out" });
    gsap.to(eyebrow, 1, { x: -faceX, y: -faceY, skewX: -eyebrowSkew, transformOrigin: "center top", ease: "expo.out" });
    gsap.to(outerEarL, 1, { x: outerEarX, y: -outerEarY, ease: "expo.out" });
    gsap.to(outerEarR, 1, { x: outerEarX, y: outerEarY, ease: "expo.out" });
    gsap.to(earHairL, 1, { x: -outerEarX, y: -outerEarY, ease: "expo.out" });
    gsap.to(earHairR, 1, { x: -outerEarX, y: outerEarY, ease: "expo.out" });
    gsap.to(hair, 1, { x: hairX, scaleY: hairS, transformOrigin: "center bottom", ease: "expo.out" });
    document.body.removeChild(div);
}

function onEmailInput(e) {
    calculateFaceMove(e);
    var value = email.value; curEmailIndex = value.length;
    if (curEmailIndex > 0) {
        if (mouthStatus == "small") { mouthStatus = "medium"; gsap.to([mouthBG, mouthOutline, mouthMaskPath], 1, { morphSVG: mouthMediumBG, shapeIndex: 8, ease: "expo.out" }); gsap.to(tooth, 1, { x: 0, y: 0, ease: "expo.out" }); gsap.to(tongue, 1, { x: 0, y: 1, ease: "expo.out" }); gsap.to([eyeL, eyeR], 1, { scaleX: .85, scaleY: .85, ease: "expo.out" }); eyeScale = .85; }
        if (value.includes("@")) { mouthStatus = "large"; gsap.to([mouthBG, mouthOutline, mouthMaskPath], 1, { morphSVG: mouthLargeBG, ease: "expo.out" }); gsap.to(tooth, 1, { x: 3, y: -2, ease: "expo.out" }); gsap.to(tongue, 1, { y: 2, ease: "expo.out" }); gsap.to([eyeL, eyeR], 1, { scaleX: .65, scaleY: .65, ease: "expo.out", transformOrigin: "center center" }); eyeScale = .65; } else { mouthStatus = "medium"; gsap.to([mouthBG, mouthOutline, mouthMaskPath], 1, { morphSVG: mouthMediumBG, ease: "expo.out" }); gsap.to(tooth, 1, { x: 0, y: 0, ease: "expo.out" }); gsap.to(tongue, 1, { x: 0, y: 1, ease: "expo.out" }); gsap.to([eyeL, eyeR], 1, { scaleX: .85, scaleY: .85, ease: "expo.out" }); eyeScale = .85; }
    } else { mouthStatus = "small"; gsap.to([mouthBG, mouthOutline, mouthMaskPath], 1, { morphSVG: mouthSmallBG, shapeIndex: 9, ease: "expo.out" }); gsap.to(tooth, 1, { x: 0, y: 0, ease: "expo.out" }); gsap.to(tongue, 1, { y: 0, ease: "expo.out" }); gsap.to([eyeL, eyeR], 1, { scaleX: 1, scaleY: 1, ease: "expo.out" }); eyeScale = 1; }
}

function onEmailFocus(e) { activeElement = "email"; e.target.parentElement.classList.add("focusWithText"); onEmailInput(); }
function onEmailBlur(e) { activeElement = null; setTimeout(function () { if (activeElement != "email") { if (e.target.value == "") { e.target.parentElement.classList.remove("focusWithText"); } resetFace(); } }, 100); }
function onEmailLabelClick(e) { activeElement = "email"; }
function onPasswordFocus(e) { activeElement = "password"; if (!eyesCovered) { coverEyes(); } }
function onPasswordBlur(e) { activeElement = null; setTimeout(function () { if (activeElement != "toggle" && activeElement != "password") { uncoverEyes(); } }, 100); }
function onPasswordToggleFocus(e) { activeElement = "toggle"; if (!eyesCovered) { coverEyes(); } }
function onPasswordToggleBlur(e) { activeElement = null; if (!showPasswordClicked) { setTimeout(function () { if (activeElement != "password" && activeElement != "toggle") { uncoverEyes(); } }, 100); } }
function onPasswordToggleMouseDown(e) { showPasswordClicked = true; }
function onPasswordToggleMouseUp(e) { showPasswordClicked = false; }
function onPasswordToggleChange(e) { setTimeout(function () { if (e.target.checked) { password.type = "text"; spreadFingers(); } else { password.type = "password"; closeFingers(); } }, 100); }
function onPasswordToggleClick(e) { e.target.focus(); }
function spreadFingers() { gsap.to(twoFingers, .35, { transformOrigin: "bottom left", rotation: 30, x: -9, y: -2, ease: "power2.inOut" }); }
function closeFingers() { gsap.to(twoFingers, .35, { transformOrigin: "bottom left", rotation: 0, x: 0, y: 0, ease: "power2.inOut" }); }
function coverEyes() { gsap.killTweensOf([armL, armR]); gsap.set([armL, armR], { visibility: "visible" }); gsap.to(armL, .45, { x: -93, y: 10, rotation: 0, ease: "quad.out" }); gsap.to(armR, .45, { x: -93, y: 10, rotation: 0, ease: "quad.out", delay: .1 }); gsap.to(bodyBG, .45, { morphSVG: bodyBGchanged, ease: "quad.out" }); eyesCovered = true; }
function uncoverEyes() { gsap.killTweensOf([armL, armR]); gsap.to(armL, 1.35, { y: 220, ease: "quad.out" }); gsap.to(armL, 1.35, { rotation: 105, ease: "quad.out", delay: .1 }); gsap.to(armR, 1.35, { y: 220, ease: "quad.out" }); gsap.to(armR, 1.35, { rotation: -105, ease: "quad.out", delay: .1, onComplete: function () { gsap.set([armL, armR], { visibility: "hidden" }); } }); gsap.to(bodyBG, .45, { morphSVG: bodyBG, ease: "quad.out" }); eyesCovered = false; }
function resetFace() { gsap.to([eyeL, eyeR], 1, { x: 0, y: 0, ease: "expo.out" }); gsap.to(nose, 1, { x: 0, y: 0, scaleX: 1, scaleY: 1, ease: "expo.out" }); gsap.to(mouth, 1, { x: 0, y: 0, rotation: 0, ease: "expo.out" }); gsap.to(chin, 1, { x: 0, y: 0, scaleY: 1, ease: "expo.out" }); gsap.to([face, eyebrow], 1, { x: 0, y: 0, skewX: 0, ease: "expo.out" }); gsap.to([outerEarL, outerEarR, earHairL, earHairR, hair], 1, { x: 0, y: 0, scaleY: 1, ease: "expo.out" }); }
function startBlinking(delay) { if (delay) { delay = getRandomInt(delay); } else { delay = 1; } blinking = gsap.to([eyeL, eyeR], .1, { delay: delay, scaleY: 0, yoyo: true, repeat: 1, transformOrigin: "center center", onComplete: function () { startBlinking(12); } }); }
function getRandomInt(max) { return Math.floor(Math.random() * Math.floor(max)); }
function getAngle(x1, y1, x2, y2) { return Math.atan2(y1 - y2, x1 - x2); }
function getPosition(el) { var xPos = 0; var yPos = 0; while (el) { if (el.tagName == "BODY") { var xScroll = el.scrollLeft || document.documentElement.scrollLeft; var yScroll = el.scrollTop || document.documentElement.scrollTop; xPos += (el.offsetLeft - xScroll + el.clientLeft); yPos += (el.offsetTop - yScroll + el.clientTop); } else { xPos += (el.offsetLeft - el.scrollLeft + el.clientLeft); yPos += (el.offsetTop - el.scrollTop + el.clientTop); } el = el.offsetParent; } return { x: xPos, y: yPos }; }

// Start Animation
initLoginForm();


// ==========================================
// 3. LOGIKA SUPABASE & NOKOS (THE BRAIN)
// ==========================================

// A. AUTH SYSTEM
const btnLoginYeti = document.getElementById('btnLoginYeti');
const toggleText = document.getElementById('toggleText');

function toggleAuthMode() {
    isSignUpMode = !isSignUpMode;
    if(isSignUpMode) {
        btnLoginYeti.innerText = "Daftar Akun";
        toggleText.innerText = "Sudah punya akun? Login";
    } else {
        btnLoginYeti.innerText = "Log In";
        toggleText.innerText = "Belum punya akun? Daftar";
    }
}

btnLoginYeti.addEventListener('click', async () => {
    const emailVal = email.value;
    const passVal = password.value;
    
    if(!emailVal || !passVal) return alert("Email & Password wajib diisi!");
    
    // Animasi Loading Tombol
    const originalText = btnLoginYeti.innerText;
    btnLoginYeti.innerText = "Processing...";
    btnLoginYeti.disabled = true;

    try {
        let error;
        if(isSignUpMode) {
            // REGISTER
            const { error: err } = await supabase.auth.signUp({ email: emailVal, password: passVal });
            error = err;
            if(!error) alert("Sukses! Cek email (Inbox/Spam) untuk konfirmasi, lalu login.");
        } else {
            // LOGIN
            const { error: err } = await supabase.auth.signInWithPassword({ email: emailVal, password: passVal });
            error = err;
        }

        if (error) throw error;
        
        // Cek sesi ulang (ini akan redirect ke dashboard jika sukses)
        await checkSession();

    } catch (err) {
        alert("Error: " + err.message);
    } finally {
        btnLoginYeti.innerText = originalText;
        btnLoginYeti.disabled = false;
    }
});

// B. SESSION CHECKER (Gatekeeper)
async function checkSession() {
    const { data: { session } } = await supabase.auth.getSession();
    
    const loginPage = document.getElementById('login-container');
    const dashboardPage = document.getElementById('dashboard-container');

    if(session) {
        // SUKSES LOGIN -> TAMPILKAN DASHBOARD
        currentUser = session.user;
        loginPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
        
        // Load Data Dashboard
        fetchBalance();
        initServices();
    } else {
        // BELUM LOGIN -> TAMPILKAN YETI
        currentUser = null;
        loginPage.classList.remove('hidden');
        dashboardPage.classList.add('hidden');
    }
}

async function logout() {
    await supabase.auth.signOut();
    window.location.reload(); // Refresh halaman
}

async function fetchBalance() {
    if(!currentUser) return;
    const { data } = await supabase.from('profiles').select('balance').eq('id', currentUser.id).single();
    if(data) document.getElementById('balance-display').innerText = `Rp ${data.balance.toLocaleString('id-ID')}`;
}

// C. ORDER SYSTEM
// List Harga Spesifik yang kamu minta
const services = [
    { id: '4827', name: 'Server 3.0 (ID: 4827)', basePrice: 2750 },
    { id: '4812', name: 'Server 3.0 (ID: 4812)', basePrice: 2750 },
    { id: '4922', name: 'Server 3.0 (ID: 4922)', basePrice: 2900 },
    { id: '4952', name: 'Server 3.0 (ID: 4952)', basePrice: 2950 },
    { id: '5006', name: 'Server 3.0 (ID: 5006)', basePrice: 3050 },
    { id: '5045', name: 'Server 3.0 (ID: 5045)', basePrice: 3100 },
    { id: '5029', name: 'Server 3.0 (ID: 5029)', basePrice: 3100 },
    { id: '5147', name: 'Server 3.0 (ID: 5147)', basePrice: 3300 },
    { id: '5178', name: 'Server 3.0 (ID: 5178)', basePrice: 3350 },
    { id: '5250', name: 'Server 3.0 (ID: 5250)', basePrice: 3450 },
    { id: '5321', name: 'Server 3.0 (ID: 5321)', basePrice: 3600 },
    { id: '3109', name: 'Server 2.0 (ID: 3109)', basePrice: 3650 },
    { id: '5378', name: 'Server 3.0 (ID: 5378)', basePrice: 3650 },
    { id: '3208', name: 'Server 2.0 (ID: 3208)', basePrice: 3850 },
    { id: '2994', name: 'Server 2.0 (ID: 2994)', basePrice: 3900 },
    { id: '5676', name: 'Server 3.0 (ID: 5676)', basePrice: 4150 },
    { id: '2242', name: 'Server 2.0 (ID: 2242)', basePrice: 4200 }
];

function initServices() {
    const select = document.getElementById('server-select');
    select.innerHTML = "";
    services.forEach(svc => {
        const price = svc.basePrice + 850; // Margin 850
        const opt = document.createElement('option');
        opt.value = svc.id;
        opt.text = `${svc.name} - Rp${price.toLocaleString('id-ID')}`;
        opt.dataset.price = price;
        select.appendChild(opt);
    });
    updatePrice();
}

function updatePrice() {
    const select = document.getElementById('server-select');
    if(select.selectedIndex === -1) return;
    const price = select.options[select.selectedIndex].dataset.price;
    document.getElementById('price-display').innerText = `Rp ${parseInt(price).toLocaleString('id-ID')}`;
}

async function orderNumber() {
    const select = document.getElementById('server-select');
    const price = parseInt(select.options[select.selectedIndex].dataset.price);
    const id = select.value;
    const btn = document.getElementById('btn-order');
    
    btn.innerText = "Memproses...";
    btn.disabled = true;
    
    try {
        // 1. Potong Saldo (Supabase Secure RPC)
        const { data: trx, error: errTrx } = await supabase.rpc('deduct_balance', {
            user_id: currentUser.id, amount: price
        });
        
        if(errTrx) throw new Error("Gagal akses database");
        if(!trx.success) throw new Error("Saldo tidak cukup! Silahkan deposit dulu.");

        // 2. Order API (V2 RumahOTP)
        const res = await axios.get(`https://www.rumahotp.com/api/v2/orders?number_id=${id}&country=indonesia`, {
            headers: { 'x-apikey': API_KEY_OTP }
        });

        if(!res.data.success) {
            // Todo: Refund logic here if needed
            throw new Error("Stok kosong / Gagal dari pusat.");
        }

        // 3. Tampilkan Hasil
        document.getElementById('order-result').classList.remove('hidden');
        document.getElementById('res-phone').innerText = res.data.data.phone_number;
        currentOrderId = res.data.data.order_id;
        
        // Update Saldo UI
        document.getElementById('balance-display').innerText = `Rp ${trx.new_balance.toLocaleString('id-ID')}`;
        
    } catch(e) {
        alert(e.message);
    } finally {
        btn.innerText = "Beli Nomor Sekarang";
        btn.disabled = false;
    }
}

async function checkOTP() {
    if(!currentOrderId) return;
    const input = document.getElementById('res-otp');
    input.value = "Checking...";
    
    try {
        const res = await axios.get(`https://www.rumahotp.com/api/v1/orders/get_status?order_id=${currentOrderId}`, {
            headers: { 'x-apikey': API_KEY_OTP }
        });
        
        if(res.data.success && res.data.data.status === 'success') {
            const sms = res.data.data.sms_content;
            // Ambil angka saja (4-8 digit)
            const otp = sms.match(/\d{4,8}/);
            input.value = otp ? otp[0] : sms;
            input.classList.add('text-green-400', 'font-bold');
        } else {
            input.value = "Belum masuk... (Coba lagi)";
        }
    } catch(e) {
        input.value = "Error Check";
    }
}

async function createDeposit() {
    const amt = document.getElementById('deposit-amount').value;
    if(amt < 10000) return alert("Minimal deposit Rp 10.000"); // Sesuai Vercel screenshot kamu 10.000
    
    const btn = document.querySelector('button[onclick="createDeposit()"]');
    btn.innerText = "Loading...";
    
    try {
        // Fee 350
        const total = parseInt(amt) + 350;
        const res = await axios.get(`https://www.rumahotp.com/api/v2/deposit/create?amount=${total}&payment_id=qris`, {
            headers: { 'x-apikey': API_KEY_OTP }
        });

        if(res.data.success) {
            document.getElementById('qris-area').classList.remove('hidden');
            document.getElementById('qris-img').src = res.data.data.qr_image;
        } else {
            alert("Gagal membuat QRIS.");
        }
    } catch(e) {
        alert("Koneksi Error");
    } finally {
        btn.innerText = "Buat Tagihan";
    }
}

// Cek sesi saat website dibuka
checkSession();