// =====================================
// TIAN DISCIPLINE MANAGER
// APP.JS - BAGIAN 1
// =====================================

// ===== DATA DEFAULT =====

let data = JSON.parse(localStorage.getItem("tianData")) || {

    exp: 0,
    streak: 0,
    rank: "Pemula",

    belajar: 0,
    ngaji: 0,
    game: 0,
    hp: 0,

    subuh: false,
    dzuhur: false,
    ashar: false,
    maghrib: false,
    isya: false,

    tanggal: new Date().toDateString(),

    hukuman: "",

    logs: []

};

// ===== ELEMENT =====

const expEl = document.getElementById("exp");
const streakEl = document.getElementById("streak");
const rankEl = document.getElementById("rank");

const belajarWaktu = document.getElementById("belajarWaktu");
const ngajiWaktu = document.getElementById("ngajiWaktu");
const gameWaktu = document.getElementById("gameWaktu");
const hpWaktu = document.getElementById("hpWaktu");

const belajarTimer = document.getElementById("belajarTimer");
const ngajiTimer = document.getElementById("ngajiTimer");
const gameTimer = document.getElementById("gameTimer");
const hpTimer = document.getElementById("hpTimer");

const hukumanBox = document.getElementById("hukumanBox");

const logTable = document.getElementById("logTable");

// ===== SIMPAN =====

function simpanData() {

    localStorage.setItem(
        "tianData",
        JSON.stringify(data)
    );

}

// ===== FORMAT DETIK =====

function formatWaktu(totalDetik) {

    let jam = Math.floor(totalDetik / 3600);

    let menit = Math.floor(
        (totalDetik % 3600) / 60
    );

    let detik = totalDetik % 60;

    return (
        String(jam).padStart(2, "0") +
        ":" +
        String(menit).padStart(2, "0") +
        ":" +
        String(detik).padStart(2, "0")
    );

}

// ===== CEK RANK =====

function cekRank() {

    if (data.streak >= 365) {

        data.rank = "Ultra Disiplin";

    } else if (data.streak >= 100) {

        data.rank = "Super Disiplin";

    } else if (data.streak >= 30) {

        data.rank = "Disiplin";

    } else {

        data.rank = "Pemula";

    }

}

// ===== UPDATE DASHBOARD =====

function updateDashboard() {

    cekRank();

    expEl.textContent = data.exp;

    streakEl.textContent = data.streak;

    rankEl.textContent = data.rank;

    belajarWaktu.textContent =
        formatWaktu(data.belajar);

    ngajiWaktu.textContent =
        formatWaktu(data.ngaji);

    gameWaktu.textContent =
        formatWaktu(data.game);

    hpWaktu.textContent =
        formatWaktu(data.hp);

    belajarTimer.textContent =
        formatWaktu(data.belajar);

    ngajiTimer.textContent =
        formatWaktu(data.ngaji);

    gameTimer.textContent =
        formatWaktu(data.game);

    hpTimer.textContent =
        formatWaktu(data.hp);

    if (data.hukuman) {

        hukumanBox.textContent =
            data.hukuman;

    }

}

// ===== TAMBAH LOG =====

function tambahLog(
    aktivitas,
    status
) {

    const sekarang =
        new Date().toLocaleTimeString(
            "id-ID"
        );

    data.logs.unshift({
        waktu: sekarang,
        aktivitas: aktivitas,
        status: status
    });

    if (data.logs.length > 100) {

        data.logs.pop();

    }

    renderLog();

    simpanData();

}

// ===== RENDER LOG =====

function renderLog() {

    logTable.innerHTML = "";

    data.logs.forEach(item => {

        let row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${item.waktu}</td>
            <td>${item.aktivitas}</td>
            <td>${item.status}</td>
        `;

        logTable.appendChild(row);

    });

}

// ===== RESET HARI BARU =====

function cekHariBaru() {

    const hariIni =
        new Date().toDateString();

    if (
        data.tanggal !== hariIni
    ) {

        data.tanggal = hariIni;

        data.belajar = 0;
        data.ngaji = 0;
        data.game = 0;
        data.hp = 0;

        data.subuh = false;
        data.dzuhur = false;
        data.ashar = false;
        data.maghrib = false;
        data.isya = false;

        data.hukuman = "";

        simpanData();

    }

}

// ===== LOAD AWAL =====

cekHariBaru();

renderLog();

updateDashboard();

simpanData();

// =====================================
// APP.JS - BAGIAN 2
// TIMER AKTIVITAS
// =====================================

// ===== TIMER VARIABLE =====

let belajarInterval = null;
let ngajiInterval = null;
let gameInterval = null;
let hpInterval = null;

// ===== BUTTON BELAJAR =====

const mulaiBelajarBtn =
document.getElementById("mulaiBelajar");

const pauseBelajarBtn =
document.getElementById("pauseBelajar");

const resetBelajarBtn =
document.getElementById("resetBelajar");

// ===== BUTTON NGAJI =====

const mulaiNgajiBtn =
document.getElementById("mulaiNgaji");

const pauseNgajiBtn =
document.getElementById("pauseNgaji");

const resetNgajiBtn =
document.getElementById("resetNgaji");

// ===== BUTTON GAME =====

const mulaiGameBtn =
document.getElementById("mulaiGame");

const pauseGameBtn =
document.getElementById("pauseGame");

const resetGameBtn =
document.getElementById("resetGame");

// ===== BUTTON HP =====

const mulaiHPBtn =
document.getElementById("mulaiHP");

const pauseHPBtn =
document.getElementById("pauseHP");

const resetHPBtn =
document.getElementById("resetHP");

// =====================================
// BELAJAR
// =====================================

mulaiBelajarBtn.onclick = () => {

    if (belajarInterval) return;

    tambahLog(
        "Belajar",
        "Mulai"
    );

    belajarInterval =
    setInterval(() => {

        data.belajar++;

        belajarTimer.textContent =
        formatWaktu(data.belajar);

        belajarWaktu.textContent =
        formatWaktu(data.belajar);

        simpanData();

    }, 1000);

};

pauseBelajarBtn.onclick = () => {

    clearInterval(
        belajarInterval
    );

    belajarInterval = null;

    tambahLog(
        "Belajar",
        "Pause"
    );

};

resetBelajarBtn.onclick = () => {

    clearInterval(
        belajarInterval
    );

    belajarInterval = null;

    data.belajar = 0;

    updateDashboard();

    simpanData();

    tambahLog(
        "Belajar",
        "Reset"
    );

};

// =====================================
// NGAJI
// =====================================

mulaiNgajiBtn.onclick = () => {

    if (ngajiInterval) return;

    tambahLog(
        "Ngaji",
        "Mulai"
    );

    ngajiInterval =
    setInterval(() => {

        data.ngaji++;

        ngajiTimer.textContent =
        formatWaktu(data.ngaji);

        ngajiWaktu.textContent =
        formatWaktu(data.ngaji);

        simpanData();

    }, 1000);

};

pauseNgajiBtn.onclick = () => {

    clearInterval(
        ngajiInterval
    );

    ngajiInterval = null;

    tambahLog(
        "Ngaji",
        "Pause"
    );

};

resetNgajiBtn.onclick = () => {

    clearInterval(
        ngajiInterval
    );

    ngajiInterval = null;

    data.ngaji = 0;

    updateDashboard();

    simpanData();

    tambahLog(
        "Ngaji",
        "Reset"
    );

};

// =====================================
// GAME
// =====================================

mulaiGameBtn.onclick = () => {

    if (gameInterval) return;

    tambahLog(
        "Game",
        "Mulai"
    );

    gameInterval =
    setInterval(() => {

        data.game++;

        gameTimer.textContent =
        formatWaktu(data.game);

        gameWaktu.textContent =
        formatWaktu(data.game);

        simpanData();

    }, 1000);

};

pauseGameBtn.onclick = () => {

    clearInterval(
        gameInterval
    );

    gameInterval = null;

    tambahLog(
        "Game",
        "Pause"
    );

};

resetGameBtn.onclick = () => {

    clearInterval(
        gameInterval
    );

    gameInterval = null;

    data.game = 0;

    updateDashboard();

    simpanData();

    tambahLog(
        "Game",
        "Reset"
    );

};

// =====================================
// HP
// =====================================

mulaiHPBtn.onclick = () => {

    if (hpInterval) return;

    tambahLog(
        "HP",
        "Mulai"
    );

    hpInterval =
    setInterval(() => {

        data.hp++;

        hpTimer.textContent =
        formatWaktu(data.hp);

        hpWaktu.textContent =
        formatWaktu(data.hp);

        simpanData();

    }, 1000);

};

pauseHPBtn.onclick = () => {

    clearInterval(
        hpInterval
    );

    hpInterval = null;

    tambahLog(
        "HP",
        "Pause"
    );

};

resetHPBtn.onclick = () => {

    clearInterval(
        hpInterval
    );

    hpInterval = null;

    data.hp = 0;

    updateDashboard();

    simpanData();

    tambahLog(
        "HP",
        "Reset"
    );

};

// =====================================
// AUTO UPDATE DASHBOARD
// =====================================

setInterval(() => {

    updateDashboard();

}, 1000);

// =====================================
// BATAS GAME 3 JAM
// =====================================

setInterval(() => {

    if (data.game >= 10800) {

        alert(
        "⚠ Main Game sudah lebih dari 3 Jam!"
        );

    }

}, 60000);

// =====================================
// APP.JS - BAGIAN 3
// SHOLAT & NOTIFIKASI
// =====================================

// ===== ELEMENT SHOLAT =====

const subuhBtn =
document.getElementById("subuhBtn");

const dzuhurBtn =
document.getElementById("dzuhurBtn");

const asharBtn =
document.getElementById("asharBtn");

const maghribBtn =
document.getElementById("maghribBtn");

const isyaBtn =
document.getElementById("isyaBtn");

const subuhStatus =
document.getElementById("subuhStatus");

const dzuhurStatus =
document.getElementById("dzuhurStatus");

const asharStatus =
document.getElementById("asharStatus");

const maghribStatus =
document.getElementById("maghribStatus");

const isyaStatus =
document.getElementById("isyaStatus");

// =====================================
// IZIN NOTIFIKASI
// =====================================

const izinNotifBtn =
document.getElementById("izinNotif");

if (izinNotifBtn) {

    izinNotifBtn.onclick = () => {

        Notification
        .requestPermission()
        .then(permission => {

            if (
                permission === "granted"
            ) {

                alert(
                    "Notifikasi berhasil diaktifkan"
                );

            }

        });

    };

}

// =====================================
// KIRIM NOTIFIKASI
// =====================================

function kirimNotif(
    judul,
    isi
) {

    if (
        Notification.permission ===
        "granted"
    ) {

        new Notification(
            judul,
            {
                body: isi
            }
        );

    }

}

// =====================================
// UPDATE STATUS SHOLAT
// =====================================

function updateSholatUI() {

    subuhStatus.textContent =
    data.subuh ?
    "✔ Selesai" :
    "Belum";

    dzuhurStatus.textContent =
    data.dzuhur ?
    "✔ Selesai" :
    "Belum";

    asharStatus.textContent =
    data.ashar ?
    "✔ Selesai" :
    "Belum";

    maghribStatus.textContent =
    data.maghrib ?
    "✔ Selesai" :
    "Belum";

    isyaStatus.textContent =
    data.isya ?
    "✔ Selesai" :
    "Belum";

}

updateSholatUI();

// =====================================
// TOMBOL SHOLAT
// =====================================

subuhBtn.onclick = () => {

    data.subuh = true;

    data.exp += 20;

    tambahLog(
        "Subuh",
        "Selesai"
    );

    updateSholatUI();

    updateDashboard();

    simpanData();

};

dzuhurBtn.onclick = () => {

    data.dzuhur = true;

    data.exp += 20;

    tambahLog(
        "Dzuhur",
        "Selesai"
    );

    updateSholatUI();

    updateDashboard();

    simpanData();

};

asharBtn.onclick = () => {

    data.ashar = true;

    data.exp += 20;

    tambahLog(
        "Ashar",
        "Selesai"
    );

    updateSholatUI();

    updateDashboard();

    simpanData();

};

maghribBtn.onclick = () => {

    data.maghrib = true;

    data.exp += 20;

    tambahLog(
        "Maghrib",
        "Selesai"
    );

    updateSholatUI();

    updateDashboard();

    simpanData();

};

isyaBtn.onclick = () => {

    data.isya = true;

    data.exp += 20;

    tambahLog(
        "Isya",
        "Selesai"
    );

    updateSholatUI();

    updateDashboard();

    simpanData();

};

// =====================================
// ALARM SHOLAT
// =====================================

let notifTerkirim = {};

setInterval(() => {

    const now = new Date();

    const jam =
    String(
        now.getHours()
    ).padStart(2, "0");

    const menit =
    String(
        now.getMinutes()
    ).padStart(2, "0");

    const waktu =
    jam + ":" + menit;

    // SUBUH

    if (
        waktu === "05:00" &&
        !notifTerkirim.subuh
    ) {

        kirimNotif(
            "🕌 Sholat Subuh",
            "Waktunya Sholat Subuh"
        );

        notifTerkirim.subuh = true;

    }

    // DZUHUR

    if (
        waktu === "12:00" &&
        !notifTerkirim.dzuhur
    ) {

        kirimNotif(
            "🕌 Sholat Dzuhur",
            "Waktunya Sholat Dzuhur"
        );

        notifTerkirim.dzuhur = true;

    }

    // ASHAR

    if (
        waktu === "15:00" &&
        !notifTerkirim.ashar
    ) {

        kirimNotif(
            "🕌 Sholat Ashar",
            "Waktunya Sholat Ashar"
        );

        notifTerkirim.ashar = true;

    }

    // MAGHRIB

    if (
        waktu === "18:00" &&
        !notifTerkirim.maghrib
    ) {

        kirimNotif(
            "🕌 Sholat Maghrib",
            "Waktunya Sholat Maghrib"
        );

        notifTerkirim.maghrib = true;

    }

    // ISYA

    if (
        waktu === "19:15" &&
        !notifTerkirim.isya
    ) {

        kirimNotif(
            "🕌 Sholat Isya",
            "Waktunya Sholat Isya"
        );

        notifTerkirim.isya = true;

    }

}, 30000);

// =====================================
// ALARM TIDUR
// =====================================

setInterval(() => {

    const now = new Date();

    const jam =
    String(
        now.getHours()
    ).padStart(2, "0");

    const menit =
    String(
        now.getMinutes()
    ).padStart(2, "0");

    const waktu =
    jam + ":" + menit;

    if (
        waktu === "22:30"
    ) {

        kirimNotif(
            "😴 Waktu Tidur",
            "Persiapkan tidur sekarang"
        );

    }

    if (
        waktu === "23:00"
    ) {

        kirimNotif(
            "⚠ Masih Belum Tidur",
            "Target tidur hampir gagal"
        );

    }

}, 30000);

// =====================================
// RESET NOTIFIKASI HARIAN
// =====================================

setInterval(() => {

    const now =
    new Date();

    if (
        now.getHours() === 0 &&
        now.getMinutes() === 0
    ) {

        notifTerkirim = {};

    }

}, 60000);

// =====================================
// AKHIR BAGIAN 3
// TEMPEL BAGIAN 4 DI BAWAH INI
// =====================================
// =====================================
// APP.JS - BAGIAN 4
// EXP - STREAK - HUKUMAN
// =====================================

// ===== DAFTAR HUKUMAN =====

const daftarHukuman = [

    "📖 Baca Quran 10 Menit",
    "📖 Baca Quran 15 Menit",
    "💪 Push Up 20x",
    "💪 Push Up 30x",
    "📚 Tambah Belajar 30 Menit",
    "📚 Tambah Belajar 1 Jam",
    "📵 Kurangi Main HP 30 Menit Besok",
    "🎮 Kurangi Main Game 30 Menit Besok",
    "🕌 Sholat Sunnah 2 Rakaat",
    "📝 Hafalkan 1 Surah Pendek"

];

// =====================================
// RANDOM HUKUMAN
// =====================================

function ambilHukumanAcak() {

    const index = Math.floor(
        Math.random() *
        daftarHukuman.length
    );

    return daftarHukuman[index];

}

// =====================================
// BONUS BELAJAR
// =====================================

function cekBonusBelajar() {

    if (
        data.belajar >= 7200
    ) {

        data.exp += 50;

    }

    if (
        data.belajar >= 14400
    ) {

        data.exp += 50;

    }

}

// =====================================
// BONUS NGAJI
// =====================================

function cekBonusNgaji() {

    if (
        data.ngaji >= 900
    ) {

        data.exp += 20;

    }

    if (
        data.ngaji >= 3600
    ) {

        data.exp += 30;

    }

}

// =====================================
// CEK TARGET HARIAN
// =====================================

function cekTargetHarian() {

    let gagal = [];

    // BELAJAR

    if (
        data.belajar < 7200
    ) {

        gagal.push(
            "Belajar kurang dari 2 jam"
        );

    }

    // NGAJI

    if (
        data.ngaji < 900
    ) {

        gagal.push(
            "Ngaji kurang dari 15 menit"
        );

    }

    // GAME

    if (
        data.game > 10800
    ) {

        gagal.push(
            "Main game lebih dari 3 jam"
        );

    }

    // SHOLAT

    if (!data.subuh)
        gagal.push("Subuh");

    if (!data.dzuhur)
        gagal.push("Dzuhur");

    if (!data.ashar)
        gagal.push("Ashar");

    if (!data.maghrib)
        gagal.push("Maghrib");

    if (!data.isya)
        gagal.push("Isya");

    return gagal;

}

// =====================================
// EVALUASI HARIAN
// =====================================

function evaluasiHarian() {

    const gagal =
        cekTargetHarian();

    // BERHASIL

    if (
        gagal.length === 0
    ) {

        data.streak++;

        data.exp += 100;

        cekBonusBelajar();

        cekBonusNgaji();

        tambahLog(
            "Evaluasi Harian",
            "Berhasil"
        );

        kirimNotif(
            "🎉 Target Tercapai",
            "Semua target hari ini selesai"
        );

    }

    // GAGAL

    else {

        data.exp -= 50;

        if (
            data.exp < 0
        ) {

            data.exp = 0;

        }

        const hukuman =
        ambilHukumanAcak();

        data.hukuman =
        hukuman;

        hukumanBox.textContent =
        hukuman;

        tambahLog(
            "Evaluasi Harian",
            "Gagal"
        );

        tambahLog(
            "Hukuman",
            hukuman
        );

        kirimNotif(
            "⚠ Target Belum Tercapai",
            gagal.join(", ")
        );

    }

    cekRank();

    updateDashboard();

    simpanData();

}

// =====================================
// CEK RANK MANUAL
// =====================================

function refreshRank() {

    if (
        data.streak >= 365
    ) {

        data.rank =
        "Ultra Disiplin";

    }

    else if (
        data.streak >= 100
    ) {

        data.rank =
        "Super Disiplin";

    }

    else if (
        data.streak >= 30
    ) {

        data.rank =
        "Disiplin";

    }

    else {

        data.rank =
        "Pemula";

    }

}

// =====================================
// EVALUASI JAM 23:59
// =====================================

let evaluasiSudahJalan =
false;

setInterval(() => {

    const sekarang =
    new Date();

    const jam =
    sekarang.getHours();

    const menit =
    sekarang.getMinutes();

    if (
        jam === 23 &&
        menit === 59 &&
        !evaluasiSudahJalan
    ) {

        evaluasiSudahJalan =
        true;

        evaluasiHarian();

    }

}, 30000);

// =====================================
// RESET FLAG HARI BARU
// =====================================

setInterval(() => {

    const sekarang =
    new Date();

    if (
        sekarang.getHours() === 0 &&
        sekarang.getMinutes() === 1
    ) {

        evaluasiSudahJalan =
        false;

    }

}, 60000);

// =====================================
// TAMPILKAN HUKUMAN
// =====================================

if (
    data.hukuman
) {

    hukumanBox.textContent =
    data.hukuman;

}

// =====================================
// AUTO REFRESH RANK
// =====================================

setInterval(() => {

    refreshRank();

}, 5000);

// =====================================
// AKHIR BAGIAN 4
// TEMPEL BAGIAN 5 DI BAWAH INI
// =====================================
// =====================================
// APP.JS - BAGIAN 5
// CLOUD SHEETDB
// =====================================

// =====================================
// GANTI DENGAN API SHEETDB KAMU
// =====================================

const SHEET_API =
"https://api.apispreadsheets.com/data/3dyEmAqxKtE4yOQq/";

// =====================================
// STATUS CLOUD
// =====================================

const cloudStatus =
document.getElementById(
    "cloudStatus"
);

const sinkronBtn =
document.getElementById(
    "sinkronSheet"
);

// =====================================
// KIRIM DATA KE CLOUD
// =====================================

async function kirimKeCloud() {

    try {

        const payload = {

            tanggal:
            new Date()
            .toLocaleDateString(
                "id-ID"
            ),

            exp:
            data.exp,

            streak:
            data.streak,

            rank:
            data.rank,

            belajar:
            formatWaktu(
                data.belajar
            ),

            ngaji:
            formatWaktu(
                data.ngaji
            ),

            game:
            formatWaktu(
                data.game
            ),

            hp:
            formatWaktu(
                data.hp
            ),

            subuh:
            data.subuh,

            dzuhur:
            data.dzuhur,

            ashar:
            data.ashar,

            maghrib:
            data.maghrib,

            isya:
            data.isya,

            hukuman:
            data.hukuman

        };

        const response =
        await fetch(
            SHEET_API,
            {

                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify({
                    data: payload
                })

            }
        );

        if (
            response.ok
        ) {

            cloudStatus.textContent =
            "🟢 Terhubung";

            tambahLog(
                "Cloud",
                "Sinkron Berhasil"
            );

        }

        else {

            cloudStatus.textContent =
            "🔴 Gagal Sinkron";

        }

    }

    catch(error) {

        console.error(error);

        cloudStatus.textContent =
        "🔴 Tidak Terhubung";

    }

}

// =====================================
// KIRIM LOG AKTIVITAS
// =====================================

async function kirimLogCloud() {

    try {

        for (
            let item of data.logs
        ) {

            await fetch(
                SHEET_API,
                {

                    method:
                    "POST",

                    headers: {
                        "Content-Type":
                        "application/json"
                    },

                    body:
                    JSON.stringify({

                        data: {

                            waktu:
                            item.waktu,

                            aktivitas:
                            item.aktivitas,

                            status:
                            item.status

                        }

                    })

                }
            );

        }

    }

    catch(error) {

        console.log(
            error
        );

    }

}

// =====================================
// TOMBOL SINKRON
// =====================================

if (
    sinkronBtn
) {

    sinkronBtn.onclick =
    async () => {

        cloudStatus.textContent =
        "🟡 Sinkronisasi...";

        await kirimKeCloud();

        await kirimLogCloud();

    };

}

// =====================================
// AUTO SINKRON SETIAP 5 MENIT
// =====================================

setInterval(() => {

    kirimKeCloud();

}, 300000);

// =====================================
// AUTO SINKRON SETIAP
// EVALUASI HARIAN
// =====================================

const oldEvaluasi =
evaluasiHarian;

evaluasiHarian =
function() {

    oldEvaluasi();

    kirimKeCloud();

};

// =====================================
// CEK KONEKSI
// =====================================

async function cekCloud() {

    try {

        const response =
        await fetch(
            SHEET_API
        );

        if (
            response.ok
        ) {

            cloudStatus.textContent =
            "🟢 Terhubung";

        }

        else {

            cloudStatus.textContent =
            "🔴 Offline";

        }

    }

    catch {

        cloudStatus.textContent =
        "🔴 Offline";

    }

}

cekCloud();

// =====================================
// EXPORT DATA JSON
// =====================================

function exportData() {

    const isi =
    JSON.stringify(
        data,
        null,
        2
    );

    const blob =
    new Blob(
        [isi],
        {
            type:
            "application/json"
        }
    );

    const url =
    URL.createObjectURL(
        blob
    );

    const a =
    document.createElement(
        "a"
    );

    a.href = url;

    a.download =
    "tian-data.json";

    a.click();

}

// =====================================
// IMPORT DATA JSON
// =====================================

function importData(
    json
) {

    data =
    JSON.parse(
        json
    );

    simpanData();

    updateDashboard();

    renderLog();

}

// =====================================
// LOAD AWAL
// =====================================

updateDashboard();

renderLog();

cekCloud();

console.log(
    "Tian Discipline Manager Ready"
);

// =====================================
// AKHIR BAGIAN 5
// APP.JS SELESAI
// =====================================
// =====================================
// APP.JS - BAGIAN 6
// PATCH FINAL
// =====================================

// =====================================
// CEK SUDAH DIEVALUASI HARI INI
// =====================================

if (!data.lastEvaluasi) {

    data.lastEvaluasi = "";

}

// =====================================
// FORMAT TANGGAL
// =====================================

function getTanggalHariIni() {

    const now =
    new Date();

    return (
        now.getFullYear() +
        "-" +
        String(
            now.getMonth() + 1
        ).padStart(2, "0") +
        "-" +
        String(
            now.getDate()
        ).padStart(2, "0")
    );

}

// =====================================
// RIWAYAT HARIAN
// =====================================

if (!data.riwayat) {

    data.riwayat = [];

}

// =====================================
// SIMPAN RIWAYAT
// =====================================

function simpanRiwayatHarian() {

    const tanggal =
    getTanggalHariIni();

    const sudahAda =
    data.riwayat.find(
        item =>
        item.tanggal === tanggal
    );

    if (sudahAda) return;

    data.riwayat.push({

        tanggal: tanggal,

        exp: data.exp,

        streak: data.streak,

        rank: data.rank,

        belajar:
        data.belajar,

        ngaji:
        data.ngaji,

        game:
        data.game,

        hp:
        data.hp,

        subuh:
        data.subuh,

        dzuhur:
        data.dzuhur,

        ashar:
        data.ashar,

        maghrib:
        data.maghrib,

        isya:
        data.isya,

        hukuman:
        data.hukuman

    });

    simpanData();

}

// =====================================
// HUKUMAN BELUM SELESAI
// =====================================

if (!data.hukumanSelesai) {

    data.hukumanSelesai = false;

}

// =====================================
// CEK HUKUMAN
// =====================================

function cekHukumanAktif() {

    if (
        data.hukuman &&
        !data.hukumanSelesai
    ) {

        hukumanBox.innerHTML =
        `
        <b>${data.hukuman}</b>
        <br><br>
        Belum Diselesaikan
        `;

    }

}

cekHukumanAktif();

// =====================================
// TOMBOL SELESAIKAN HUKUMAN
// =====================================

const tombolHukuman =
document.createElement(
    "button"
);

tombolHukuman.textContent =
"✔ Hukuman Selesai";

tombolHukuman.style.marginTop =
"10px";

hukumanBox.appendChild(
    tombolHukuman
);

tombolHukuman.onclick =
() => {

    data.hukumanSelesai =
    true;

    data.exp += 10;

    hukumanBox.innerHTML =
    "✅ Hukuman Selesai";

    tambahLog(
        "Hukuman",
        "Diselesaikan"
    );

    simpanData();

};

// =====================================
// PATCH EVALUASI HARIAN
// =====================================

function evaluasiHarianFinal() {

    const hariIni =
    getTanggalHariIni();

    if (
        data.lastEvaluasi ===
        hariIni
    ) {

        return;

    }

    const gagal =
    cekTargetHarian();

    if (
        gagal.length === 0
    ) {

        data.streak++;

        data.exp += 100;

        tambahLog(
            "Target Harian",
            "Berhasil"
        );

        kirimNotif(
            "🎉 Berhasil",
            "Semua target selesai"
        );

    }

    else {

        const hukuman =
        ambilHukumanAcak();

        data.hukuman =
        hukuman;

        data.hukumanSelesai =
        false;

        data.exp -= 50;

        if (
            data.exp < 0
        ) {

            data.exp = 0;

        }

        tambahLog(
            "Target Harian",
            "Gagal"
        );

        tambahLog(
            "Hukuman",
            hukuman
        );

    }

    data.lastEvaluasi =
    hariIni;

    simpanRiwayatHarian();

    refreshRank();

    updateDashboard();

    simpanData();

    kirimKeCloud();

}

// =====================================
// EVALUASI JAM 23:59
// =====================================

setInterval(() => {

    const now =
    new Date();

    const jam =
    now.getHours();

    const menit =
    now.getMinutes();

    if (
        jam === 23 &&
        menit >= 59
    ) {

        evaluasiHarianFinal();

    }

}, 30000);

// =====================================
// RESET HARI BARU
// =====================================

function resetHariBaru() {

    data.belajar = 0;
    data.ngaji = 0;
    data.game = 0;
    data.hp = 0;

    data.subuh = false;
    data.dzuhur = false;
    data.ashar = false;
    data.maghrib = false;
    data.isya = false;

    data.logs = [];

    simpanData();

}

setInterval(() => {

    const now =
    new Date();

    if (
        now.getHours() === 0 &&
        now.getMinutes() === 5
    ) {

        resetHariBaru();

    }

}, 60000);

// =====================================
// PERINGATAN GAME
// =====================================

setInterval(() => {

    if (
        data.game >= 9000 &&
        data.game < 10800
    ) {

        kirimNotif(
            "🎮 Hampir Batas",
            "Main game mendekati 3 jam"
        );

    }

}, 300000);

// =====================================
// PERINGATAN BELAJAR
// =====================================

setInterval(() => {

    const sekarang =
    new Date();

    if (
        sekarang.getHours() >= 20 &&
        data.belajar < 7200
    ) {

        kirimNotif(
            "📚 Belajar Kurang",
            "Target belajar 2 jam belum tercapai"
        );

    }

}, 1800000);

// =====================================
// PERINGATAN NGAJI
// =====================================

setInterval(() => {

    const sekarang =
    new Date();

    if (
        sekarang.getHours() >= 18 &&
        data.ngaji < 900
    ) {

        kirimNotif(
            "📖 Ngaji Kurang",
            "Target ngaji belum tercapai"
        );

    }

}, 1800000);

// =====================================
// START
// =====================================

cekHukumanAktif();

updateDashboard();

renderLog();

console.log(
"Tian Discipline Manager Final Ready"
);

// =====================================
// AKHIR BAGIAN 6
// =====================================