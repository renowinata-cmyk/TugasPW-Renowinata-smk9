const chatLauncher = document.getElementById("chatLauncher");
const chatWidget = document.getElementById("chatWidget");
const chatClose = document.getElementById("chatClose");

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// MEMBUKA CHAT
function openChat() {
    chatWidget.classList.add("open");
    chatWidget.setAttribute("aria-hidden", "false");
    chatLauncher.style.display = "none";
    chatInput.focus();
}

// MENUTUP CHAT
function closeChat() {
    chatWidget.classList.remove("open");
    chatWidget.setAttribute("aria-hidden", "true");
    chatLauncher.style.display = "flex";
}

chatLauncher.addEventListener("click", openChat);
chatClose.addEventListener("click", closeChat);

// MENU HAMBURGER
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// MENAMBAHKAN PESAN
function addMessage(text, sender) {
    const message = document.createElement("div");

    message.className = `message ${sender}-message`;
    message.textContent = text;

    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// JAWABAN CHATBOT
function getBotReply(question) {

    const q = question.toLowerCase();

    if (/halo|hai|assalam|selamat pagi|selamat siang|selamat sore/.test(q)) {
        return "Halo! Selamat datang di Portal RPL SMKN 9 Medan. Ada yang ingin kamu ketahui?";
    }

    else if (/kurikulum|mata pelajaran|mapel/.test(q)) {
        return "Kurikulum RPL mempelajari dasar pemrograman, algoritma, basis data, pemrograman web, dan pengembangan aplikasi. Untuk daftar mapel resmi, silakan konfirmasi kepada guru RPL.";
    }

    else if (/modul|html|css|javascript|web responsif|website/.test(q)) {
        return "Modul Pemrograman Web membahas HTML untuk struktur halaman, CSS untuk desain responsif, serta JavaScript untuk membuat halaman menjadi interaktif.";
    }

    else if (/lab|laboratorium|komputer/.test(q)) {
        return "Laboratorium RPL digunakan untuk praktik komputer, pemrograman, pengujian aplikasi, dan pengerjaan proyek siswa.";
    }

    else if (/pkl|praktik kerja|magang/.test(q)) {
        return "PKL adalah kegiatan praktik kerja untuk mengenal lingkungan kerja. Siapkan dokumen dari sekolah, ikuti arahan pembimbing, dan catat kegiatan harian.";
    }

    else if (/lsp|uji kompetensi|asesmen|sertifikasi/.test(q)) {
        return "LSP berkaitan dengan sertifikasi kompetensi. Persiapkan portofolio dan bukti pekerjaan, serta ikuti informasi jadwal dari guru atau asesor.";
    }

    else if (/jadwal|praktikum/.test(q)) {
        return "Jadwal praktikum mengikuti pembagian kelas dan penggunaan laboratorium. Cek pengumuman sekolah atau tanyakan kepada guru pembimbing.";
    }

    else if (/inventaris|qr code|qr/.test(q)) {
        return "Aplikasi Inventaris QR membantu pencatatan dan peminjaman alat. QR Code dapat dipindai untuk mengenali data barang dengan lebih cepat.";
    }

    else if (/cbt|ujian online|ujian/.test(q)) {
        return "Portal CBT Online adalah platform ujian berbasis komputer. Siswa dapat mengerjakan soal melalui perangkat yang disediakan sesuai jadwal.";
    }

    else if (/karya siswa|proyek|portofolio/.test(q)) {
        return "Karya siswa RPL dapat berupa website, aplikasi, sistem inventaris, katalog digital, atau proyek lainnya. Simpan dokumentasi proyek sebagai portofolio.";
    }

    else if (/kontak|alamat|hubungi/.test(q)) {
        return "Untuk informasi resmi, silakan hubungi pihak sekolah atau guru jurusan RPL melalui saluran komunikasi resmi sekolah.";
    }

    else if (/terima kasih|makasih|thanks/.test(q)) {
        return "Sama-sama! Semangat belajar dan terus berkarya di bidang Rekayasa Perangkat Lunak. 😊";
    }

    else if (/siapa kamu|nama kamu|asisten/.test(q)) {
        return "Saya Asisten RPL, bot informasi pada Portal RPL SMKN 9 Medan. Saya bisa membantu menjawab pertanyaan seputar pembelajaran dan kegiatan RPL.";
    }

    else {
        return "Maaf, saya belum menemukan jawaban yang tepat. Coba tanyakan tentang Kurikulum, Modul Web, Daftar Lab, PKL, LSP, Jadwal Praktikum, HTML, CSS, JavaScript, proyek siswa, atau CBT.";
    }
}

// MENGIRIM PESAN
function sendMessage(text) {

    const question = text.trim();

    if (question === "") return;

    addMessage(question, "user");

    chatInput.value = "";

    setTimeout(() => {

        const reply = getBotReply(question);

        addMessage(reply, "bot");

    }, 450);
}

// FORM CHAT
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage(chatInput.value);

});

// TOMBOL PERTANYAAN CEPAT
document.querySelectorAll(".quick-replies button")
.forEach(button => {

    button.addEventListener("click", () => {

        sendMessage(button.dataset.question);

    });

});
