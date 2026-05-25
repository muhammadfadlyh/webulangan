// ==================== DATA SOAL (20 Soal, 5 Pilihan) ====================
const questions = [
   { text: "Apa fungsi utama tag <section> pada HTML?", options: ["Membuat tabel", "Mengelompokkan konten berdasarkan bagian", "Menampilkan gambar", "Menghapus elemen", "Membuat animasi"], correct: 1 },
{ text: "Tag HTML manakah yang digunakan untuk membuat daftar bernomor?", options: ["ul", "li", "ol", "dl", "table"], correct: 2 },
{ text: "Properti CSS apa yang digunakan untuk memberi jarak di dalam elemen?", options: ["margin", "border", "spacing", "padding", "align"], correct: 3 },
{ text: "Pada CSS, fungsi 'display: flex;' digunakan untuk?", options: ["Menghapus elemen", "Mengatur tata letak fleksibel", "Mengubah warna tulisan", "Menambahkan bayangan", "Membuat database"], correct: 1 },
{ text: "Manakah penulisan warna CSS yang benar?", options: ["color = red;", "font-color: red;", "text: red;", "color: red;", "style-color: red;"], correct: 3 },
{ text: "Fungsi atribut 'placeholder' pada form HTML adalah?", options: ["Mengunci input", "Memberi nilai otomatis", "Menampilkan petunjuk pada input", "Menghapus data", "Mengirim form otomatis"], correct: 2 },
{ text: "Pada PHP, simbol '$' digunakan untuk?", options: ["Membuat tabel", "Menampilkan gambar", "Mendeklarasikan variabel", "Menghapus data", "Membuat fungsi CSS"], correct: 2 },
{ text: "Fungsi 'echo' dalam PHP digunakan untuk?", options: ["Menghubungkan database", "Menampilkan output", "Menghapus variabel", "Membuat array", "Menghentikan program"], correct: 1 },
{ text: "Manakah penulisan komentar satu baris yang benar di PHP?", options: ["!-- komentar --", "// komentar", "** komentar", "## komentar", "== komentar"], correct: 1 },
{ text: "Apa fungsi properti CSS 'z-index'?", options: ["Mengatur ukuran teks", "Mengatur posisi layer elemen", "Mengubah background", "Menambahkan animasi", "Mengatur opacity"], correct: 1 },
{ text: "Tag HTML apa yang digunakan untuk memasukkan video?", options: ["media", "movie", "video", "mp4", "play"], correct: 2 },
{ text: "Pada CSS, properti 'overflow: hidden;' berfungsi untuk?", options: ["Menampilkan scroll otomatis", "Menyembunyikan konten berlebih", "Menghapus border", "Membuat animasi", "Mengubah ukuran div"], correct: 1 },
{ text: "Fungsi 'isset()' pada PHP digunakan untuk?", options: ["Mengecek apakah variabel memiliki nilai", "Menghapus variabel", "Membuat session", "Menampilkan array", "Menghubungkan CSS"], correct: 0 },
{ text: "Apa fungsi tag <label> pada HTML form?", options: ["Menampilkan video", "Membuat tombol", "Memberi keterangan pada input", "Membuat tabel", "Menyimpan data"], correct: 2 },
{ text: "Properti CSS yang digunakan untuk membuat sudut elemen menjadi melengkung adalah?", options: ["curve", "radius", "border-radius", "corner", "round"], correct: 2 },
{ text: "Dalam PHP, fungsi 'date()' digunakan untuk?", options: ["Menghapus waktu", "Menampilkan tanggal atau waktu", "Membuat kalender HTML", "Menghubungkan database", "Membuat session"], correct: 1 },
{ text: "Tag HTML apa yang digunakan untuk membuat hyperlink?", options: ["link", "a", "href", "url", "hyper"], correct: 1 },
{ text: "Apa fungsi properti CSS 'transition'?", options: ["Menghapus elemen", "Membuat perpindahan efek lebih halus", "Mengubah ukuran layar", "Membuat database", "Menyimpan data"], correct: 1 },
{ text: "Dalam PHP, fungsi 'count()' digunakan untuk?", options: ["Menghitung jumlah elemen array", "Menghapus array", "Menggabungkan array", "Menampilkan angka random", "Mengurutkan data"], correct: 0 },
{ text: "Atribut HTML 'required' pada form digunakan untuk?", options: ["Mengubah warna input", "Membuat input tersembunyi", "Menjadikan input wajib diisi", "Menghapus validasi", "Membuat input hanya angka"], correct: 2 }
];

const totalQuestions = questions.length;
let currentIndex = 0;
let userAnswers = new Array(totalQuestions).fill(null);
let quizHistory = [];

// Timer variables
let timeLeft = 1800;
let timerInterval = null;
let quizStarted = false;
let startTime = null;
let endTime = null;

// DOM Elements - Landing Page
const landingPage = document.getElementById("landingPage");
const quizApp = document.getElementById("quizApp");
const startQuizBtn = document.getElementById("startQuizBtn");
const viewHistoryLandingBtn = document.getElementById("viewHistoryLandingBtn");
const historyModalLanding = document.getElementById("historyModalLanding");
const closeHistoryModalBtn = document.getElementById("closeHistoryModalBtn");
const closeHistoryModalFooterBtn = document.getElementById("closeHistoryModalFooterBtn");
const clearHistoryFromLandingBtn = document.getElementById("clearHistoryFromLandingBtn");
const historyListFull = document.getElementById("historyListFull");

// DOM Elements - Quiz
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const currentQNum = document.getElementById("currentQNum");
const totalQSpan = document.getElementById("totalQ");
const progressBar = document.getElementById("progressBar");
const submitArea = document.getElementById("submitArea");
const resultModal = document.getElementById("resultModal");
const timeUpModal = document.getElementById("timeUpModal");
const historySidebar = document.getElementById("historySidebar");
const historyList = document.getElementById("historyList");
const historyToggleBtn = document.getElementById("historyToggleBtn");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const timerDisplay = document.getElementById("timerDisplay");
const timerContainer = document.getElementById("timerContainer");

// Set total soal
totalQSpan.textContent = totalQuestions;

// ==================== FUNGSI HISTORY ====================
function loadHistory() {
    const stored = localStorage.getItem("quizHistory");
    if (stored) {
        quizHistory = JSON.parse(stored);
        renderHistory();
        renderHistoryFull();
    }
}

function saveHistory() {
    localStorage.setItem("quizHistory", JSON.stringify(quizHistory));
    renderHistory();
    renderHistoryFull();
}

function renderHistory() {
    if (!historyList) return;
    if (quizHistory.length === 0) {
        historyList.innerHTML = `<div class="empty-history">
            <i class="fas fa-chart-simple"></i>
            <p>Belum ada riwayat</p>
            <span>Selesaikan kuis untuk melihat skor</span>
        </div>`;
        return;
    }
    historyList.innerHTML = quizHistory.map((item, idx) => `
        <div class="history-item">
            <div class="history-score">🎯 Skor: ${item.score}/100</div>
            <div class="history-stats">
                <span class="history-correct">✅ Benar: ${item.correct}</span>
                <span class="history-wrong">❌ Salah: ${item.wrong}</span>
            </div>
            <div class="history-date">📅 ${item.date}</div>
            <div style="font-size:11px; color:#64748b;">⏱️ Waktu: ${item.timeSpent || '?'}</div>
        </div>
    `).join('');
}

function renderHistoryFull() {
    if (!historyListFull) return;
    if (quizHistory.length === 0) {
        historyListFull.innerHTML = `<div class="empty-history">
            <i class="fas fa-chart-simple"></i>
            <p>Belum ada riwayat</p>
            <span>Selesaikan kuis untuk melihat skor</span>
        </div>`;
        return;
    }
    historyListFull.innerHTML = quizHistory.map((item, idx) => `
        <div class="history-item-full">
            <div class="history-score-full">🎯 Skor: ${item.score}/100</div>
            <div class="history-stats-full">
                <span class="history-correct">✅ Benar: ${item.correct}</span>
                <span class="history-wrong">❌ Salah: ${item.wrong}</span>
            </div>
            <div class="history-date-full">📅 ${item.date}</div>
            <div style="font-size:11px; color:#64748b;">⏱️ Waktu: ${item.timeSpent || '?'}</div>
        </div>
    `).join('');
}

function saveScoreToHistory(score, correctCount, wrongCount, timeSpentStr) {
    const now = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()} - ${now.getHours()}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    quizHistory.unshift({ 
        score: score, 
        date: dateStr, 
        correct: correctCount, 
        wrong: wrongCount,
        timeSpent: timeSpentStr
    });
    if (quizHistory.length > 10) quizHistory.pop();
    saveHistory();
}

// ==================== FUNGSI TIMER ====================
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
    if (timeLeft <= 300) {
        timerContainer.classList.add('warning');
    } else {
        timerContainer.classList.remove('warning');
    }
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    startTime = Date.now();
    
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timeUp();
        } else {
            timeLeft--;
            updateTimerDisplay();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    if (startTime) {
        endTime = Date.now();
    }
}

function getTimeSpent() {
    if (startTime && endTime) {
        const spentSeconds = Math.floor((endTime - startTime) / 1000);
        const remainingSeconds = Math.max(0, 1800 - spentSeconds);
        return {
            spent: formatTime(Math.min(spentSeconds, 1800)),
            remaining: formatTime(remainingSeconds)
        };
    }
    return { spent: "00:00", remaining: "30:00" };
}

function timeUp() {
    stopTimer();
    timeUpModal.style.display = "flex";
}

// ==================== FUNGSI KUIS ====================
function renderQuestion() {
    const q = questions[currentIndex];
    questionText.textContent = `${currentIndex + 1}. ${q.text}`;
    currentQNum.textContent = currentIndex + 1;
    
    const letters = ['A', 'B', 'C', 'D', 'E'];
    optionsContainer.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const isSelected = (userAnswers[currentIndex] === idx);
        const btn = document.createElement('button');
        btn.className = `option-btn ${isSelected ? 'selected' : ''}`;
        btn.innerHTML = `
            <span class="option-prefix">${letters[idx]}</span>
            <span>${opt}</span>
        `;
        btn.onclick = () => selectAnswer(idx);
        optionsContainer.appendChild(btn);
    });
    
    const answeredCount = userAnswers.filter(a => a !== null).length;
    const progressPercent = (answeredCount / totalQuestions) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    if (currentIndex === totalQuestions - 1) {
        submitArea.style.display = 'block';
    } else {
        submitArea.style.display = 'none';
    }
    
    prevBtn.disabled = (currentIndex === 0);
}

function selectAnswer(optionIndex) {
    userAnswers[currentIndex] = optionIndex;
    renderQuestion();
}

function nextQuestion() {
    if (currentIndex < totalQuestions - 1) {
        currentIndex++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
}

function calculateScore() {
    let correct = 0;
    for (let i = 0; i < totalQuestions; i++) {
        if (userAnswers[i] !== null && userAnswers[i] === questions[i].correct) {
            correct++;
        }
    }
    const wrong = totalQuestions - correct;
    const score = Math.round((correct / totalQuestions) * 100);
    return { correct, wrong, score };
}

function showResult(isTimeUp = false) {
    const { correct, wrong, score } = calculateScore();
    const timeData = getTimeSpent();
    
    const finalScoreSpan = document.getElementById("finalScore");
    const correctCountSpan = document.getElementById("correctCount");
    const wrongCountSpan = document.getElementById("wrongCount");
    const percentageSpan = document.getElementById("percentage");
    const feedbackMsg = document.getElementById("feedbackMsg");
    const timeSpentSpan = document.getElementById("timeSpent");
    
    finalScoreSpan.textContent = score;
    correctCountSpan.textContent = correct;
    wrongCountSpan.textContent = wrong;
    percentageSpan.textContent = score;
    timeSpentSpan.textContent = timeData.spent;
    
    if (score >= 85) feedbackMsg.innerHTML = "🌟 Luar biasa! Kamu Expert! 🌟";
    else if (score >= 70) feedbackMsg.innerHTML = "👍 Bagus! Tingkatkan lagi! 👍";
    else if (score >= 50) feedbackMsg.innerHTML = "📚 Belajar lagi yuk, semangat! 📚";
    else feedbackMsg.innerHTML = "💪 Jangan menyerah, coba lagi ya! 💪";
    
    if (isTimeUp) {
        feedbackMsg.innerHTML += "<br>⏰ <strong>Waktu habis!</strong> Kuis dinilai otomatis.";
    }
    
    resultModal.style.display = "flex";
    saveScoreToHistory(score, correct, wrong, timeData.spent);
}

function submitQuiz() {
    stopTimer();
    showResult(false);
}

function resetQuiz() {
    userAnswers.fill(null);
    currentIndex = 0;
    timeLeft = 1800;
    startTime = null;
    endTime = null;
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    updateTimerDisplay();
    timerContainer.classList.remove('warning');
    renderQuestion();
    resultModal.style.display = "none";
    timeUpModal.style.display = "none";
    
    // Jangan start timer dulu, tunggu user mulai dari landing page
    quizStarted = false;
}

function startQuiz() {
    resetQuiz();
    quizStarted = true;
    startTimer();
    landingPage.style.display = "none";
    quizApp.style.display = "flex";
}

function backToLanding() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    quizStarted = false;
    landingPage.style.display = "flex";
    quizApp.style.display = "none";
    resetQuiz();
}

// ==================== EVENT LISTENERS ====================
// Landing Page
startQuizBtn.addEventListener("click", startQuiz);
viewHistoryLandingBtn.addEventListener("click", () => {
    renderHistoryFull();
    historyModalLanding.style.display = "flex";
});
closeHistoryModalBtn.addEventListener("click", () => {
    historyModalLanding.style.display = "none";
});
closeHistoryModalFooterBtn.addEventListener("click", () => {
    historyModalLanding.style.display = "none";
});
clearHistoryFromLandingBtn.addEventListener("click", () => {
    if(confirm("Hapus semua riwayat nilai?")) {
        quizHistory = [];
        saveHistory();
        renderHistoryFull();
    }
});

// Quiz Navigation
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", prevQuestion);
document.getElementById("submitQuizBtn")?.addEventListener("click", submitQuiz);
document.getElementById("restartBtn")?.addEventListener("click", () => {
    resultModal.style.display = "none";
    startQuiz();
});
document.getElementById("backHomeBtn")?.addEventListener("click", () => {
    resultModal.style.display = "none";
    backToLanding();
});
document.getElementById("closeModalBtn")?.addEventListener("click", () => resultModal.style.display = "none");
document.getElementById("timeUpCloseBtn")?.addEventListener("click", () => {
    timeUpModal.style.display = "none";
    stopTimer();
    showResult(true);
});

// History Sidebar Toggle
historyToggleBtn?.addEventListener("click", () => {
    historySidebar.classList.toggle("open");
});
closeHistoryBtn?.addEventListener("click", () => {
    historySidebar.classList.remove("open");
});
clearHistoryBtn?.addEventListener("click", () => {
    if(confirm("Hapus semua riwayat nilai?")) {
        quizHistory = [];
        saveHistory();
        renderHistory();
    }
});

// Close modals when clicking outside
window.addEventListener("click", (e) => {
    if (e.target === resultModal) resultModal.style.display = "none";
    if (e.target === timeUpModal) timeUpModal.style.display = "none";
    if (e.target === historyModalLanding) historyModalLanding.style.display = "none";
});

// Initial load history
loadHistory();