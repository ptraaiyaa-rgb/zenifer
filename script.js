// ═══ STATE ═══
const S = {
    name: '', age: '', color: '', favs: [], food: '', songPlaying: false,
    memIdx: 0, noScale: 1, noClicks: 0, noTimer: null
};

// ═══ CURSOR ═══
const cur = document.getElementById('cursor');
const curRing = document.getElementById('cursor-ring');
document.addEventListener('mousemove', e => {
    cur.style.left = e.clientX + 'px';
    cur.style.top = e.clientY + 'px';
});
document.querySelectorAll('button,.choice-card,.mem-arrow,.song-play').forEach(el => {
    el.addEventListener('mouseenter', () => curRing.style.cssText = 'width:44px;height:44px;border-color:var(--mp);');
    el.addEventListener('mouseleave', () => curRing.style.cssText = 'width:28px;height:28px;border-color:var(--lp);');
});

// ═══ PETALS ═══
const PETALS = ['🌸', '🌷', '🌺', '💮', '🏵️', '🌼'];
function spawnPetal() {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (.6 + Math.random()) + 'rem';
    p.style.animationDuration = (7 + Math.random() * 9) + 's';
    p.style.animationDelay = Math.random() * 4 + 's';
    document.getElementById('petals').appendChild(p);
    setTimeout(() => p.remove(), 18000);
}
setInterval(spawnPetal, 500);
for (let i = 0; i < 10; i++) spawnPetal();

// ═══ SPARKLE ═══
const SPS = ['✨', '💖', '🌸', '💫', '⭐', '🎀', '💕'];
document.addEventListener('mousemove', e => {
    if (Math.random() > .4) return;
    const s = document.createElement('div');
    s.className = 'sp';
    s.textContent = SPS[Math.floor(Math.random() * SPS.length)];
    s.style.left = (e.clientX - 12) + 'px';
    s.style.top = (e.clientY - 12) + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
});
document.addEventListener('touchmove', e => {
    const t = e.touches[0];
    if (Math.random() > .5) return;
    const s = document.createElement('div');
    s.className = 'sp'; s.textContent = SPS[Math.floor(Math.random() * SPS.length)];
    s.style.left = (t.clientX - 12) + 'px'; s.style.top = (t.clientY - 12) + 'px';
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
}, { passive: true });

// ═══ SCENE SWITCH ═══
function go(fromId, toId) {
    document.getElementById(fromId).classList.add('gone');
    const to = document.getElementById(toId);
    to.classList.remove('gone');
    const card = to.querySelector('.glass');
    card.classList.remove('fadein');
    void card.offsetWidth;
    card.classList.add('fadein');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ═══ SHAKE ═══
function shake(el) {
    el.style.animation = 'none'; void el.offsetWidth;
    el.style.animation = 'shake .4s ease';
    el.style.borderColor = '#e91e8c';
    setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 700);
}
const shakeCSS = document.createElement('style');
shakeCSS.textContent = '@keyframes shake{0%,100%{transform:translateX(0);}20%{transform:translateX(-8px);}40%{transform:translateX(8px);}60%{transform:translateX(-6px);}80%{transform:translateX(6px);}}';
document.head.appendChild(shakeCSS);

// ═══ HEART BURST ═══
function heartBurst() {
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    for (let i = 0; i < 20; i++) {
        const h = document.createElement('div');
        h.className = 'hb'; h.textContent = ['💖', '💕', '🌸', '✨', '🎀'][Math.floor(Math.random() * 5)];
        const ang = (Math.PI * 2 / 20) * i, d = 80 + Math.random() * 120;
        h.style.setProperty('--tx', Math.cos(ang) * d + 'px');
        h.style.setProperty('--ty', Math.sin(ang) * d + 'px');
        h.style.left = (cx - 12) + 'px'; h.style.top = (cy - 12) + 'px';
        h.style.fontSize = (1 + Math.random()) + 'rem';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1400);
    }
}

// ═══ SCENE 1 ═══
document.getElementById('btnS1').addEventListener('click', () => {
    const n = document.getElementById('iName').value.trim();
    const a = document.getElementById('iAge').value.trim();
    if (!n) { shake(document.getElementById('iName')); return; }
    if (!a || isNaN(a) || a < 1 || a > 99) { shake(document.getElementById('iAge')); return; }
    S.name = n; S.age = a;
    go('s1', 's2');
});

// ═══ SCENE 2 — COLOR ═══
const colorReacts = {
    pink: `💗 <em>Pink!</em> Kamu manis banget, seperti warna itu sendiri. Dan menurutku itu yang bikin kamu unik — selembut warna yang kamu pilih.`,
    red: `❤️ <em>Merah!</em> Kamu punya jiwa yang kuat dan berani. Nggak heran kamu susah dilupain — kayak warna yang kamu suka, berkesan banget.`,
    purple: `💜 <em>Ungu!</em> Kamu elegan dan berbeda dari yang lain. Ada sisi misterius yang bikin orang penasaran sama kamu terus.`,
    blue: `💙 <em>Biru!</em> Kamu tenang dan dalam, kayak lautan. Tapi aku tau dibalik ketenangan itu ada hati yang hangat banget.`
};
function pickColor(el) {
    document.querySelectorAll('#s2 .choice-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    S.color = el.dataset.val;
    const box = document.getElementById('colorReact');
    box.innerHTML = `<span class="quote">"${colorReacts[S.color]}"</span>`;
    box.classList.add('show');
    const btn = document.getElementById('btnS2');
    btn.style.opacity = '1'; btn.style.pointerEvents = 'auto';
    heartBurst();
}
document.getElementById('btnS2').addEventListener('click', () => go('s2', 's3'));

// ═══ SCENE 3 — FAVS ═══
function toggleFav(el) {
    el.classList.toggle('selected');
    const v = el.dataset.fav;
    if (el.classList.contains('selected')) {
        if (!S.favs.includes(v)) S.favs.push(v);
    } else {
        S.favs = S.favs.filter(x => x !== v);
    }
}
document.getElementById('btnS3').addEventListener('click', () => {
    go('s3', 's4');
});

// ═══ SCENE 4 — FOOD ═══
const foodReacts = {
    'Mie Ayam': `🍜 Aku inget kamu suka banget mie ayam! Kalau kita balik lagi, aku traktir mie ayam favorit kamu deh 😊`,
    'Pizza': `🍕 Pizza ya! Kamu suka sharing pizza bareng. Kalau kita balik, kita pesen pizza lagi — topping pilihan kamu 🍕`,
    'Sushi': `🍱 Wah selera tinggi! Sushi itu emang match sama kamu — elegan dan nggak biasa. Kita dinner sushi lagi yuk~`,
    'Ayam Geprek': `🍗 Ayam geprek! Simple tapi enak, kayak kamu — nggak perlu banyak gaya tapi tetep bikin bahagia 😄`,
    'Es Krim': `🍦 Es krim! Manis kayak kamu. Aku inget kamu suka minta nyicip punya aku dulu 😏 hehe`,
    'Dessert': `🍰 Dessert lover! Kamu emang manis dari ujung kepala sampe pilihan makanan kamu 🎂`
};
function pickFood(el) {
    document.querySelectorAll('#s4 .choice-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    S.food = el.dataset.food;
    const box = document.getElementById('foodReact');
    box.innerHTML = `<span class="quote">${foodReacts[S.food]}</span>`;
    box.classList.add('show');
    const btn = document.getElementById('btnS4');
    btn.style.opacity = '1'; btn.style.pointerEvents = 'auto';
}
document.getElementById('btnS4').addEventListener('click', () => go('s4', 's5'));

// ═══ SCENE 5 — MEMORIES + SONG ═══
const MEM_COUNT = 5;
function renderMemNav() {
    const nav = document.getElementById('memNav');
    nav.innerHTML = '';
    for (let i = 0; i < MEM_COUNT; i++) {
        const d = document.createElement('div');
        d.className = 'mem-dot' + (i === S.memIdx ? ' on' : '');
        d.onclick = (() => { const idx = i; return () => memSet(idx); })();
        nav.appendChild(d);
    }
}
function memSet(idx) {
    S.memIdx = Math.max(0, Math.min(MEM_COUNT - 1, idx));
    document.getElementById('memTrack').style.transform = `translateX(-${S.memIdx * 100}%)`;
    renderMemNav();
}
function memGo(dir) { memSet(S.memIdx + dir); }
renderMemNav();

// touch swipe on mem
let memTouchX = null;
document.getElementById('memTrack').addEventListener('touchstart', e => { memTouchX = e.touches[0].clientX; }, { passive: true });
document.getElementById('memTrack').addEventListener('touchend', e => {
    if (memTouchX === null) return;
    const dx = e.changedTouches[0].clientX - memTouchX;
    if (Math.abs(dx) > 40) memGo(dx < 0 ? 1 : -1);
    memTouchX = null;
});

// song toggle with YouTube embed
let songSpinning = false;
function toggleSong() {
    const btn = document.getElementById('songPlayBtn');
    const vinyl = document.getElementById('songVinyl');
    const wrap = document.getElementById('ytWrap');
    const frame = document.getElementById('ytFrame');
    if (!songSpinning) {
        // load src only once to trigger autoplay
        if (!frame.src || frame.src === 'about:blank' || frame.src === '') {
            frame.src = frame.dataset.src;
        }
        wrap.style.display = 'block';
        btn.textContent = '⏸';
        vinyl.style.animation = 'spin 3s linear infinite';
        btn.classList.add('song-playing');
        songSpinning = true;
    } else {
        // pause: reload blank to stop audio
        frame.src = '';
        wrap.style.display = 'none';
        btn.textContent = '▶';
        vinyl.style.animation = 'none';
        btn.classList.remove('song-playing');
        songSpinning = false;
    }
}
document.getElementById('btnS5').addEventListener('click', () => go('s5', 's6'));

// ═══ SCENE 6 — PHOTO + REASONS ═══
const REASONS = [
    { em: '😂', text: 'Ketawa kamu yang <span class="reason-em">nggak bisa dibohongin</span> — genuine banget, langsung bikin suasana cair.' },
    { em: '💭', text: 'Cara kamu dengerin orang. Kamu <span class="reason-em">beneran dengerin</span>, bukan cuma nunggu giliran ngomong.' },
    { em: '✨', text: 'Semangat kamu. Kamu punya <span class="reason-em">energi yang nular</span> ke orang-orang di sekitar kamu.' },
    { em: '🥺', text: 'Ekspresi kamu waktu <span class="reason-em">excited sama sesuatu</span> — itu salah satu hal paling adorable yang pernah aku liat.' },
    { em: '💖', text: 'Dan satu hal yang paling aku kangenin — kamu tuh bikin aku ngerasa <span class="reason-em">jadi versi terbaik diriku</span>.' },
];
function buildScene6() {
    const rList = document.getElementById('reasonsList');
    rList.innerHTML = '';
    REASONS.forEach((r, i) => {
        const div = document.createElement('div');
        div.className = 'reason-item';
        div.style.opacity = '0'; div.style.transform = 'translateX(-20px)'; div.style.transition = `all .5s ${i * .1}s`;
        div.innerHTML = `<div class="reason-num">${i + 1}</div><div class="reason-text">${r.em} ${r.text}</div>`;
        rList.appendChild(div);
        setTimeout(() => { div.style.opacity = '1'; div.style.transform = 'translateX(0)'; }, 100 + i * 120);
    });
    document.getElementById('photoLabel').textContent = `📸 ${S.name}, di foto favoritku`;
    document.getElementById('photoCaption').textContent = `Yang paling cantik 🌸`;
    document.getElementById('loveLetter').querySelector('p').innerHTML =
        `${S.name}, kamu pernah tau nggak betapa seringnya aku mikirin kamu? Tiap hari. Hal-hal random yang tiba-tiba bikin aku inget kamu. Senyum kamu, cara kamu ngomong, semua kebiasaan kamu... Aku rindu semuanya. Dan ini bukan karena aku nggak ada kerjaan — ini karena kamu beneran <em>berarti</em> buat aku.`;
    document.getElementById('letterSign').textContent = '— Dari seseorang yang kangen banget 🌸';
}
document.getElementById('btnS6').addEventListener('click', () => {
    // build q scene
    document.getElementById('qNameTag').textContent = '🌸 ' + S.name;
    document.getElementById('bigQ').textContent = `${S.name}, mau balikan sama aku gaa? 🥺`;
    document.getElementById('qSub').textContent = `Udah aku ceritain semuanya, udah aku tunjukin semua rasa. Sekarang giliran kamu, ${S.name}~`;
    // fav summary
    const fs = document.getElementById('favSummary');
    fs.innerHTML = '';
    const tags = [
        { e: '🎨', t: S.color }, { e: '🍽️', t: S.food },
        ...S.favs.map(f => ({ e: '✨', t: f }))
    ].filter(x => x.t);
    tags.forEach(tag => {
        const b = document.createElement('div');
        b.className = 'fav-badge';
        b.textContent = tag.e + ' ' + tag.t;
        fs.appendChild(b);
    });
    go('s6', 's7');
});

// make sure scene 6 builds when shown
document.getElementById('btnS5').addEventListener('click', buildScene6);

// ═══ SCENE 7 — NO BUTTON SHRINK ═══
const btnNo = document.getElementById('btnNo');
let noScale = 1, noClicks = 0;

function shrinkNo() {
    noClicks++;
    clearTimeout(S.noTimer);
    noScale = Math.max(0.05, noScale * Math.max(0.55, 0.75 - noClicks * 0.03));
    btnNo.style.transform = `scale(${noScale})`;
    btnNo.style.opacity = Math.max(0.05, noScale).toString();
    btnNo.style.transition = 'transform .4s cubic-bezier(.36,2,.5,.9), opacity .4s';

    // wiggle yes
    const yes = document.getElementById('btnYes');
    yes.style.animation = 'none'; void yes.offsetWidth;
    yes.style.animation = 'yesWiggle .5s ease';

    const tip = document.getElementById('noTip');
    const msgs = ['Yakin? 🥺', 'Beneran ngga mau? 😢', 'Kasian aku loh... 💔', 'Sekali lagi aja? 🥺', 'Tombolnya makin mengecil...', 'Udah hampir ilang tuh...'];
    tip.textContent = msgs[Math.min(noClicks - 1, msgs.length - 1)];

    if (noScale <= 0.05) {
        btnNo.style.display = 'none';
        const yes2 = document.getElementById('btnYes');
        yes2.textContent = 'Iya, mau! 💖 ← Ini aja ya~';
        yes2.style.animation = 'yesGlow 1s ease-in-out infinite alternate, popIn .5s cubic-bezier(.36,2,.5,.9)';
        tip.textContent = 'Ngganya udah ilang, tinggal iya 😏💕';
        return;
    }
    S.noTimer = setTimeout(shrinkNo, 1800);
}

const wigCSS = document.createElement('style');
wigCSS.textContent = '@keyframes yesWiggle{0%,100%{transform:scale(1) rotate(0);}25%{transform:scale(1.08) rotate(-2deg);}75%{transform:scale(1.08) rotate(2deg);}}';
document.head.appendChild(wigCSS);

btnNo.addEventListener('click', shrinkNo);
btnNo.addEventListener('touchstart', e => {
    if (noScale < 0.6) { e.preventDefault(); shrinkNo(); }
}, { passive: false });

// auto start shrink timer after 5s on this scene
function startNoTimer() { S.noTimer = setTimeout(shrinkNo, 5000); }

// YES BUTTON
document.getElementById('btnYes').addEventListener('click', () => {
    clearTimeout(S.noTimer);
    heartBurst();
    buildSuccess();
    sendWA('IYA MAU!! 💖');
    go('s7', 's8');
});

function buildSuccess() {
    document.getElementById('sTitle').textContent = `Yeay ${S.name}!! 🎊`;
    document.getElementById('sMsg').innerHTML = `Makasih udah mau bilang iya, ${S.name}. Aku bakal jaga kamu lebih baik dari sebelumnya — itu janji. Sekarang dan seterusnya, aku ada buat kamu. Nggak kemana-mana lagi. 💖`;
    document.getElementById('sSign').textContent = '— Dari seseorang yang sayang banget sama kamu 🌸';
    const sf = document.getElementById('sFavs');
    sf.innerHTML = '';
    [{ e: '🎨', t: S.color }, { e: '🍽️', t: S.food }, ...S.favs.map(f => ({ e: '✨', t: f }))].filter(x => x.t).forEach(tag => {
        const b = document.createElement('div'); b.className = 'fav-badge'; b.textContent = tag.e + ' ' + tag.t; sf.appendChild(b);
    });
}

// ═══ WHATSAPP ═══
function sendWA(answer) {
    // 🔧 GANTI 628XXXXXXXXXX dengan nomor WA kamu!
    const phone = '62895601955999';
    const favStr = S.favs.length ? S.favs.join(', ') : '(tidak dipilih)';
    const msg =
        `💌 Ada yang buka website balikan kamu!

👤 Nama   : ${S.name}
🎂 Umur   : ${S.age} tahun
🎨 Warna  : ${S.color || '-'}
🍽️ Makanan: ${S.food || '-'}
✨ Suka   : ${favStr}

💬 Jawaban: ${answer}

(dikirim dari website balikan kamu 🌸)`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ═══ SCENE OBSERVER (start no-timer when s7 appears) ═══
const obs = new MutationObserver(() => {
    if (!document.getElementById('s7').classList.contains('gone')) {
        startNoTimer();
        obs.disconnect();
    }
});
obs.observe(document.getElementById('s7'), { attributes: true, attributeFilter: ['class'] });

// spin CSS for vinyl
const spinCSS = document.createElement('style');
spinCSS.textContent = '@keyframes spin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}';
document.head.appendChild(spinCSS);
