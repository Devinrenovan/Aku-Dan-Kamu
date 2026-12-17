
// ========================================
// OUR LITTLE STORY
// Main JavaScript
// ========================================

const app = document.getElementById("app");
const music = document.getElementById("backgroundMusic");

const currentPage = document.body.dataset.page;

// ========================================
// DATA PERJALANAN
// ========================================

const memories = {
    2023: {
        year: "2023",
        title: "Pertama",
        subtitle: "Perayaan pertama di dataran tinggi",
        image: "assets/images/birthday-2023.jpeg",
        caption: "Perayaan Pertama Kala Itu",
        story: "Tahun pertama perayaan ulang tahun kamu yang ada aku nya hihi, awalan yang menurut aku baik karena kamu senang sekali sama hadiah yang aku berikan (karena itu barang yang memang di butuhkan) mungkin itu adalah hadiah terbanyak yang aku berikan ke kamu.",
        note: "Saat itu pas banget lagi pergi jadi kamu dapat hadiah plus jalan-jalan dan juga di rayain temen temen kamu."
    },

    2024: {
        year: "2024",
        title: "Kedua Kalinya..",
        subtitle: "Perayaan di resto yang bisa duduk lama itu..",
        image: "assets/images/birthday-2024.jpeg",
        caption: "Masih merayakan bersama aku",
        story: "Tahun kedua aku masih bisa rayain ulang tahun kamu dengan hadiah aku yang di kala itu aku kebingungan mau kasih kamu apa. Tapi menurut aku, aku lebih suka kado pada saat tahun kedua entah kenapa yaa.., aku juga melihat kamu sepertinya juga senang dengan hadiah itu.",
        note: "Bahkan jika apapun itu hadiah nya kamu akan tetap menerima nya."
    },

    2025: {
        year: "2025",
        title: "Masih Bersama Lagi..",
        subtitle: "Merayakan bersama lagi di tempat yang tidak diperkirakan",
        image: "assets/images/birthday-2025.JPG",
        caption: "Batu dan air yang menyaksikan kita",
        story: "Ga kerasa ya beb udah 3 kali aku ngerayain ulang tahun kamu, di tahun ketiga kemarin aku ga bisa kasih apa apa. Lagi dan lagi kamu bisa ngertiin posisi aku. Sebagai ganti dari hadiah kamu, kamu ngajak aku jalan jalan ke curug yang dimana cuaca kala itu lagi ekstrim hahaha, kaki celana semua kena lumpur, rasa lelah semua terbayarkan ketika kita udah sampai curug nya. Ya walaupun ga bisa berenang sih wkwkwk.",
        note: "Kado yang tergantikan dengan jalan jalan."
    }
};

// ========================================
// NAVIGASI
// ========================================

function navigateTo(url) {
    // Simpan posisi musik sebelum pindah halaman.
    if (music && ["2023", "2024", "2025"].includes(currentPage)) {
        sessionStorage.setItem(
            "journeyMusicTime",
            music.currentTime.toString()
        );
    }

    const page = document.querySelector(".page");

    if (page) {
        page.classList.add("leaving");
    }

    setTimeout(() => {
        window.location.href = url;
    }, 450);
}

function createNavigationButton(text, url, className = "nav-btn") {
    return `
        <button class="${className}" onclick="navigateTo('${url}')">
            ${text}
        </button>
    `;
}

// ========================================
// MUSIK BERDASARKAN HALAMAN
// ========================================

function setupMusic() {
    if (!music) return;

    const isBirthdayPage = currentPage === "2026";
    const isJourneyPage = ["2023", "2024", "2025"].includes(currentPage);

    // Halaman pembuka tidak memutar musik.
    if (currentPage === "home") {
        music.pause();
        music.currentTime = 0;

        sessionStorage.removeItem("journeyMusicTime");
        sessionStorage.removeItem("journeyMusicStarted");

        return;
    }

    // ====================================
    // MUSIK BIRTHDAY 2026
    // Hanya berjalan di birthday-2026.html
    // ====================================

    if (isBirthdayPage) {
        music.pause();
        music.currentTime = 0;

        music.src = "assets/music/birthday.mp3";
        music.loop = true;
        music.volume = 0.35;
        music.load();

        // Musik dimulai saat masuk halaman Birthday 2026.
        music.play().catch(() => {
            console.log("Autoplay musik ulang tahun diblokir browser.");
        });

        return;
    }

    // ====================================
    // MUSIK PERJALANAN 2023-2025
    // ====================================

    if (isJourneyPage) {
        const savedTime = parseFloat(
            sessionStorage.getItem("journeyMusicTime") || "0"
        );

        const musicStarted =
            sessionStorage.getItem("journeyMusicStarted") === "true";

        music.pause();

        music.src = "assets/music/background.mp3";
        music.loop = true;
        music.volume = 0.35;

        // Tunggu musik selesai dimuat sebelum mengatur posisi.
        music.addEventListener("loadedmetadata", async function resumeMusic() {
            music.removeEventListener("loadedmetadata", resumeMusic);

            if (
                Number.isFinite(music.duration) &&
                savedTime >= 0 &&
                savedTime < music.duration
            ) {
                music.currentTime = savedTime;
            } else {
                music.currentTime = 0;
            }

            // Putar kembali jika sebelumnya musik sudah dimulai.
            if (musicStarted) {
                try {
                    await music.play();
                } catch (error) {
                    console.log("Autoplay musik perjalanan diblokir browser.");
                }
            }
        });

        music.load();
    }
}

// Simpan posisi musik secara berkala.
if (music) {
    music.addEventListener("timeupdate", () => {
        if (["2023", "2024", "2025"].includes(currentPage)) {
            sessionStorage.setItem(
                "journeyMusicTime",
                music.currentTime.toString()
            );
        }
    });
}

// Simpan juga posisi musik ketika halaman akan ditinggalkan.
window.addEventListener("pagehide", () => {
    if (music && ["2023", "2024", "2025"].includes(currentPage)) {
        sessionStorage.setItem(
            "journeyMusicTime",
            music.currentTime.toString()
        );
    }
});

// ========================================
// DEKORASI HATI
// ========================================

function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (12 + Math.random() * 17) + "px";
        heart.style.animationDuration = (7 + Math.random() * 6) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 14000);

    }, 1800);
}

// ========================================
// DEKORASI HALAMAN
// ========================================

function addDecoration() {
    const one = document.createElement("div");
    one.className = "decor decor-one";
    one.textContent = "✿";

    const two = document.createElement("div");
    two.className = "decor decor-two";
    two.textContent = "♡";

    document.body.appendChild(one);
    document.body.appendChild(two);
}

// ========================================
// HALAMAN PEMBUKA
// ========================================

function renderHome() {
    app.innerHTML = `
        <main class="page home-page">

            <div class="home-content">

                <div class="flower-icon">💜</div>

                <p class="small-label">
                    KEJUTAN KECIL UNTUK KAMU
                </p>

                <h1 class="home-title">
                    Aku Dan <span>Kamu</span>
                </h1>

                <p class="home-description">
                    Buat seseorang yang selalu punya tempat
                    istimewa di hatiku.

                    Sebuah cerita kecil yang menyimpan
                    begitu banyak kenangan indah.
                </p>

                <button class="primary-btn" id="enterButton">
                    Masuk Ke Cerita ♡
                </button>

                <p class="bottom-note">
                    DIBUAT DENGAN SEPENUH HATI. HANYA UNTUK KAMU.
                </p>

            </div>

        </main>
    `;

    document.getElementById("enterButton").addEventListener("click", async () => {
        if (music) {
            try {
                music.src = "assets/music/background.mp3";
                music.loop = true;
                music.volume = 0.35;
                music.currentTime = 0;

                sessionStorage.setItem("journeyMusicStarted", "true");
                sessionStorage.setItem("journeyMusicTime", "0");

                await music.play();

            } catch (error) {
                console.log("Musik perjalanan belum dapat diputar.");
            }
        }

        navigateTo("journey-2023.html");
    });
}

// ========================================
// HALAMAN PERJALANAN
// ========================================

function renderJourney(year) {
    const data = memories[year];

    if (!data) return;

    let previousButton = "";
    let nextButton = "";

    if (year === "2023") {
        previousButton = createNavigationButton(
            "← Kembali Ke Awal",
            "index.html"
        );

        nextButton = createNavigationButton(
            "Cerita Selanjutnya →",
            "journey-2024.html",
            "nav-btn next"
        );
    }

    if (year === "2024") {
        previousButton = createNavigationButton(
            "← Kembali",
            "journey-2023.html"
        );

        nextButton = createNavigationButton(
            "Cerita Selanjutnya →",
            "journey-2025.html",
            "nav-btn next"
        );
    }

    if (year === "2025") {
        previousButton = createNavigationButton(
            "← Kembali",
            "journey-2024.html"
        );

        nextButton = createNavigationButton(
            "Selanjutnya ♡",
            "birthday-countdown.html",
            "nav-btn next"
        );
    }

    app.innerHTML = `
        <main class="page journey-page">

            <div class="journey-container">

                <header class="journey-header">

                    <p class="journey-label">
                        CERITA-CERITA KECIL KITA
                    </p>

                    <h1 class="journey-title">
                        ${data.title}
                    </h1>

                    <p class="journey-subtitle">
                        ${data.subtitle}
                    </p>

                </header>

                <section class="memory-card">

                    <div class="photo-frame">

                        <img
                            class="memory-photo"
                            src="${data.image}"
                            alt="Birthday memory ${year}"
                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                        >

                        <div class="photo-placeholder"
                            style="
                                display:none;
                                aspect-ratio:4/3;
                                background:linear-gradient(135deg,#eadcf4,#f7e8f0);
                                color:#76558e;
                                align-items:center;
                                justify-content:center;
                                flex-direction:column;
                                gap:10px;
                                border-radius:3px;
                                font-size:13px;
                                text-align:center;
                            ">

                            <span style="font-size:35px">📷</span>
                            <span>Foto kenangan ${year}</span>

                        </div>

                        <p class="photo-caption">
                            ${data.caption}
                        </p>

                    </div>

                    <div class="memory-content">

                        <p class="memory-year">
                            ${data.year}
                        </p>

                        <h2 class="memory-heading">
                            Pacarku Shalfa,
                        </h2>

                        <p class="memory-story">
                            ${data.story}
                        </p>

                        <div class="love-note">
                            ${data.note}
                        </div>

                    </div>

                </section>

                <footer class="journey-footer">

                    ${previousButton}

                    <span class="journey-indicator">
                        ${year === "2023" ? "01 / 03" :
                          year === "2024" ? "02 / 03" : "03 / 03"}
                    </span>

                    ${nextButton}

                </footer>

            </div>

        </main>
    `;
}

// ========================================
// HALAMAN ULANG TAHUN 2026
// ========================================

function renderBirthday() {
    renderUnlockedBirthday();
}

// ========================================
// HALAMAN ULANG TAHUN TERBUKA
// ========================================

function renderUnlockedBirthday() {
    app.innerHTML = `
        <main class="page birthday-page">

            <div class="birthday-content">

                <div class="flower-icon">💜</div>

                <p class="journey-label">
                    DECEMBER 18, 2026
                </p>

                <h1 class="birthday-title">
                    Happy Birthday, Sayangg!
                </h1>

                <p class="birthday-description">
                   Akhirnya kamu bisa membuka halaman ini yaa..
                </p>

                <p>
                  Ada surat kecil yang ingin aku
                    sampaikan khusus buat kamu.
                </p>

                <div class="envelope" id="envelope">

                    <div class="envelope-text">
                        UNTUK KAMU ♡
                    </div>

                </div>

                <p class="open-hint" id="openHint">
                    Klik amplop nya sayangg
                </p>

                <article class="letter" id="letter">

                    <p class="letter-date">
                        December 18, 2026
                    </p>

                    <h2>Untuk Pacarku Shalfa Sabrina, ♡</h2>

                    <p class="letter-body">
Happy Birthday Ya Sayang! 💜

Hari ini adalah hari yang spesial buat kamu, untuk seorang wanita seperti kamu, wanita yang kuat, wanita yang aku sering tinggal, wanita yang sekarang sudah bisa apa apa sendiri, wanita yang tidak takut apa apa lagi. Itu bisa terjadi karena seiring tambah nya usia kamu dan juga seiring berajalan nya waktu. Wanita hebat, wanita kuat.

Sudah 5 tahun kamu rayain ulang tahun kamu bersama aku, tapi rasanya selalu kurang atau bisa di bilang kurang sesuai dengan ekspetasi aku, maaf untuk ulang tahun tahun ini sedikit berbeda dengan yang sebelum - sebelumnya.

Tapi Aku mau ucapkan Terima kasih buat kamu yang udah ngertiin aku di kondisi apapun. Mungkin kalo ga sama kamu aku ga bisa kaya sekarang, atau jika aku sendiri aku jadi gatau takoyaki yang murah dan enak ada dimana wkwk. Jangan sungkan untuk suruh cowo kamu melakukan sesuatu yaa kalau kamu kesulitan.

udah ah orang ini ucapan masa isinya jadi curhatan wakaka, Happy birthday ya sayangg sehat selalu panjang umur, semoga apa yang kamu mau capai bisa tercapai di tahun ini. Semoga urusan yang nanti engkau hadapi semua nya gampang teratasi aamiin...

Aku berharap di usia barumu ini, kamu bisa nurut sama ayah & mamah hihi, kurang kurangin marah sama kakak & adik kamu semakin besar semakin harus di hindari marah sama keluar sendiri. Ya pokoknya baik baik terus sama semua orang

Dan semoga aku masih selalu di samping kamu ya beb, semoga bakalan ada terus di ulang tahun yang beriku berikut nya, akuu seneng kok ngerayain kaya gini walaupun tidak terlalu spesial sepertinya.

Maaf jika aku belum bisa kasih sesuatu yang kamu selalu inginkan yaa sayang. Tapi walaupun aku belum bisa ngasih apa yang kamu mau aku akan selalu berusaha memberikan yang terbaik untukmu.

Sekali lagi, selamat ulang tahun, Sayangg.

I love you sayang, hari ini, besok, dan selamanya. ♡
                    </p>

                    <p class="letter-signature">
                        Ketikan Dari Hati<br>
                        Pasangan Yang Kamu Sayang ♡
                    </p>

                    <img
                        src="assets/images/birthday-2026.jpg"
                        alt="Our special memory"
                        class="final-photo"
                        onerror="this.style.display='none'"
                    >

                </article>

                <!-- TOMBOL MENUJU HALAMAN VIDEO -->

                <div class="after-letter" id="afterLetter">

                    <p>
                        Ada satu lagi beb jangan pergi dulu, Kamu boleh klik tombol di bawah ini ya sayangg. ♡
                    </p>

                    <button
                        class="continue-video-button"
                        onclick="navigateTo('video-message.html')"
                    >
                        Lanjutkan Ceritanya ♡
                        <span>→</span>
                    </button>

                </div>

                <button
                    class="nav-btn"
                    onclick="navigateTo('journey-2025.html')"
                    style="margin-top:25px"
                >
                    ← Back to Our Journey
                </button>

            </div>

        </main>
    `;

    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");
    const hint = document.getElementById("openHint");
    const afterLetter = document.getElementById("afterLetter");

    // Sembunyikan tombol video sebelum amplop dibuka.
    afterLetter.style.display = "none";

    envelope.addEventListener("click", () => {
        if (envelope.classList.contains("open")) return;

        envelope.classList.add("open");

        setTimeout(() => {
            letter.classList.add("show");

            hint.textContent = "Pelan - pelan aja yaa sayang bacanya, jangan sedih, ini sama kok kaya tahun tahun lalu ♡";

            letter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            // Tampilkan tombol setelah surat dibuka.
            setTimeout(() => {
                afterLetter.style.display = "block";

                afterLetter.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 1500);

        }, 600);
    });
}

// ========================================
// JALANKAN WEBSITE
// ========================================

function initializeWebsite() {
    setupMusic();
    addDecoration();
    createHearts();

    switch (currentPage) {
        case "home":
            renderHome();
            break;

        case "2023":
        case "2024":
        case "2025":
            renderJourney(currentPage);
            break;

        case "2026":
            renderBirthday();
            break;

        default:
            renderHome();
    }
}

initializeWebsite();
