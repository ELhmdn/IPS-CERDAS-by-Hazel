// =======================================================
// START: DATA MATERI & KUIS
// =======================================================
const dataMateri = {
    geografi: {
        judul: "Geografi: Peta dan Bumi",
        penjelasan: "Geografi adalah ilmu tentang lokasi, variasi spasial di permukaan Bumi, dan bagaimana manusia berinteraksi dengan lingkungannya. Konsep penting: Litosfer, Hidrosfer, Atmosfer, Biosfer.",
        quiz: [
            { question: "Lapisan Bumi tempat terjadinya fenomena cuaca disebut?", answer: "atmosfer" },
            { question: "Garis khayal yang membelah Bumi menjadi utara dan selatan disebut?", answer: "ekuator" }
        ]
    },
    ekonomi: {
        judul: "Ekonomi: Prinsip Kebutuhan",
        penjelasan: "Ekonomi mempelajari perilaku manusia dalam mengelola sumber daya yang langka untuk memenuhi kebutuhan tak terbatas. Konsep penting: Kelangkaan, Biaya Peluang, Permintaan & Penawaran.",
        quiz: [
            { question: "Masalah inti dalam ilmu ekonomi adalah?", answer: "kelangkaan" },
            { question: "Pilihan terbaik yang dikorbankan karena memilih pilihan lain disebut?", answer: "biaya peluang" }
        ]
    },
    sejarah: {
        judul: "Sejarah: Jejak Masa Lalu",
        penjelasan: "Sejarah adalah kajian tentang masa lalu, terutama yang berkaitan dengan kegiatan, peristiwa, dan perkembangan manusia. Konsep penting: Kronologi, Periodisasi, Interpretasi.",
        quiz: [
            { question: "Sumber sejarah yang berbentuk benda atau bangunan disebut sumber?", answer: "primer" },
            { question: "Ilmu yang mempelajari peninggalan purbakala berbentuk tulisan di batu disebut?", answer: "epigrafi" }
        ]
    },
    sosiologi: {
        judul: "Sosiologi: Masyarakat & Interaksi",
        penjelasan: "Sosiologi mengamati perilaku sosial, masyarakat, dan interaksi kelompok. Ia melihat hubungan antar individu dan struktur sosial. Konsep penting: Norma, Nilai, Status, Peran.",
        quiz: [
            { question: "Proses penyesuaian diri individu terhadap norma dan nilai baru disebut?", answer: "sosialisasi" },
            { question: "Perubahan yang direncanakan oleh pihak yang berwenang disebut perubahan?", answer: "terencana" }
        ]
    }
};

const gameData = [
    { q: "Suatu keadaan di mana alat pemuas kebutuhan terbatas, sedangkan kebutuhan manusia tidak terbatas.", a: "kelangkaan" },
    { q: "Perpindahan penduduk dari desa ke kota.", a: "urbanisasi" },
    { q: "Kesatuan hidup manusia yang berinteraksi menurut suatu sistem adat istiadat tertentu.", a: "masyarakat" },
    { q: "Ilmu yang mempelajari peninggalan purbakala berbentuk tulisan di batu.", a: "epigrafi" },
    { q: "Garis khayal yang membatasi wilayah dengan pembagian waktu yang berbeda.", a: "garis bujur" },
    { q: "Kesempatan mendapatkan laba yang hilang karena memilih alternatif lain.", a: "biaya peluang" },
    { q: "Pengaruh negatif yang timbul akibat masuknya budaya asing secara mendadak.", a: "gegar budaya" },
    { q: "Peristiwa penting yang terjadi di masa lalu, tidak terulang, dan memiliki pengaruh besar.", a: "sejarah" },
    { q: "Bentuk pasar di mana hanya ada satu penjual yang menguasai seluruh penawaran.", a: "monopoli" },
    { q: "Gerakan lempeng tektonik yang saling menjauh, menyebabkan pembentukan patahan atau pegunungan.", a: "divergen" },
    { q: "Pembedaan atau penggolongan anggota masyarakat secara vertikal berdasarkan status sosial.", a: "stratifikasi sosial" },
    { q: "Masa di mana manusia purba sudah mengenal bercocok tanam dan beternak.", a: "neolitikum" },
    { q: "Kegiatan menyalurkan barang atau jasa dari produsen ke konsumen.", a: "distribusi" }
];
// =======================================================
// END: DATA MATERI & KUIS
// =======================================================


document.addEventListener('DOMContentLoaded', () => {

    // =======================================================
    // 0. LOGIKA GLOBAL DAN NAVIGASI
    // =======================================================
    
    // Fungsi Scroll (dipanggil dari HTML)
    window.scrollToSection = (id) => {
        document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    }

    // Navigasi Mobile
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.navbar nav');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active'); 
        });
        document.querySelectorAll('.navbar nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            });
        });
    }

    // =======================================================
    // 1. LOGIKA MATERI INTERAKTIF (MODAL)
    // =======================================================
    const materiCards = document.querySelectorAll('.materi-card');
    const modal = document.getElementById('materi-modal');
    const closeBtn = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modal-title');
    const modalExplanation = document.getElementById('modal-explanation');
    const modalQuiz = document.getElementById('modal-quiz');
    const checkAnswerBtn = document.getElementById('check-answer');
    const quizResult = document.getElementById('quiz-result');

    let currentQuizAnswer = ""; 

    materiCards.forEach(card => {
        card.addEventListener('click', (e) => { 
            
            // Pengecekan: Jika target klik adalah link eksternal, JANGAN BUKA MODAL
            if (e.target.closest('.external-link')) {
                return; 
            }
            
            const key = card.getAttribute('data-materi');
            const data = dataMateri[key];

            if (data) {
                // Reset quiz result
                quizResult.textContent = ''; 
                checkAnswerBtn.disabled = false;

                // Isi Modal
                modalTitle.textContent = data.judul;
                modalExplanation.innerHTML = `<p>${data.penjelasan}</p>`;
                
                // Isi Kuis (pilih 1 soal acak)
                const quizIndex = Math.floor(Math.random() * data.quiz.length);
                const quiz = data.quiz[quizIndex];
                
                modalQuiz.innerHTML = `
                    <p><strong>Soal:</strong> ${quiz.question}</p>
                    <input type="text" id="quiz-input" placeholder="Jawab di sini..." required>
                `;
                
                const quizInput = document.getElementById('quiz-input');
                quizInput.disabled = false;
                
                currentQuizAnswer = quiz.answer.toLowerCase().trim();

                modal.style.display = "block";
            }
        });
    });

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
        }
    }
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    if (checkAnswerBtn) {
        checkAnswerBtn.onclick = () => {
            const quizInput = document.getElementById('quiz-input');
            const userInput = quizInput.value.toLowerCase().trim();
            
            if (!quizInput.value) {
                quizResult.textContent = "Mohon isi jawaban Anda.";
                quizResult.style.color = 'orange';
                return;
            }
            
            if (userInput === currentQuizAnswer) {
                quizResult.textContent = "🥳 BENAR! Pemahamanmu luar biasa!";
                quizResult.style.color = 'green';
                quizInput.disabled = true; 
                checkAnswerBtn.disabled = true;
            } else {
                quizResult.textContent = `😭 SALAH. Jawaban yang benar adalah: ${currentQuizAnswer.toUpperCase()}.`;
                quizResult.style.color = 'red';
                quizInput.disabled = true; 
                checkAnswerBtn.disabled = true; 
                // Opsional: berikan kesempatan 1x lagi
            }
        }
    }
    // =======================================================
    // END: 1. LOGIKA MATERI INTERAKTIF (MODAL)
    // =======================================================


    // =======================================================
    // 2. LOGIKA MINI GAME (TEBAK KATA KUNCI)
    // =======================================================
    let score = 0;
    let currentQIndex = -1;

    const gameQuestion = document.getElementById('game-question');
    const gameInput = document.getElementById('game-input');
    const gameSubmit = document.getElementById('game-submit');
    const gameFeedback = document.getElementById('game-feedback');
    const gameScore = document.getElementById('game-score');

    function loadNewQuestion() {
        if (!gameQuestion || !gameInput) return; // Error handling jika elemen game tidak ditemukan
        
        let nextIndex;
        // Pilih indeks acak yang berbeda dari yang terakhir
        do {
            nextIndex = Math.floor(Math.random() * gameData.length);
        } while (nextIndex === currentQIndex);
        currentQIndex = nextIndex;

        gameQuestion.textContent = gameData[currentQIndex].q;
        gameInput.value = '';
        gameInput.disabled = false;
        gameSubmit.disabled = false;
        gameFeedback.textContent = 'Ayo, cepat jawab!';
    }
    
    // Pastikan semua elemen game ada sebelum menambahkan event listener
    if (gameSubmit && gameInput) {
        gameSubmit.addEventListener('click', () => {
            const answer = gameInput.value.toLowerCase().trim();
            const correctAnswer = gameData[currentQIndex].a;

            if (!answer) {
                gameFeedback.textContent = "Tolong isi jawaban Anda!";
                return;
            }

            if (answer === correctAnswer) {
                score += 10;
                gameFeedback.textContent = "🏆 BENAR! +10 poin!";
            } else {
                gameFeedback.textContent = `❌ SALAH. Jawaban seharusnya: ${correctAnswer.toUpperCase()}.`;
            }
            gameScore.textContent = `Skor: ${score}`;
            
            gameInput.disabled = true;
            gameSubmit.disabled = true;

            // Pindah ke soal berikutnya setelah jeda
            setTimeout(loadNewQuestion, 2000); 
        });

        // Mulai game saat halaman dimuat
        loadNewQuestion();
    }
    // =======================================================
    // END: 2. LOGIKA MINI GAME (TEBAK KATA KUNCI)
    // =======================================================


    // =======================================================
    // 5. LOGIKA TANYA JAWAB (ACCORDION)
    // =======================================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            
            // Tutup semua accordion yang sedang aktif
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = null;
                }
            });
            
            // Buka/Tutup accordion yang di-klik
            header.classList.toggle('active');

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                // Menggunakan scrollHeight untuk mendapatkan tinggi konten aktual
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
    // =======================================================
    // END: 5. LOGIKA TANYA JAWAB (ACCORDION)
    // =======================================================

});

// Catatan: Pastikan Anda telah menempatkan semua elemen HTML (dengan ID dan Class yang benar) 
// sebelum menggunakan skrip ini, atau beberapa bagian akan mengalami 'null' error.