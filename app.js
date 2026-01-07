// ============ SUBJECTS & CONFIG ============
const SUBJECTS = [
    { id: 'maths', name: 'Maths', icon: '📐', color: '#3498db' },
    { id: 'english', name: 'English', icon: '📖', color: '#e74c3c' },
    { id: 'science', name: 'Science', icon: '🔬', color: '#27ae60' },
    { id: 'geography', name: 'Geography', icon: '🌍', color: '#9b59b6' },
    { id: 'history', name: 'History', icon: '🏛️', color: '#f39c12' },
    { id: 'art', name: 'Art', icon: '🎨', color: '#e91e63' },
    { id: 'music', name: 'Music', icon: '🎵', color: '#00bcd4' },
    { id: 'pe', name: 'PE', icon: '⚽', color: '#ff5722' },
    { id: 'coding', name: 'Coding', icon: '💻', color: '#607d8b' }
];

const STICKERS = ['🌟','⭐','🏆','🎯','🌈','🦋','🐬','🦄','🌺','🎪','🎨','🎭','🎸','🚀','🌙','💎','🍀','🦊','🐨','🦘'];

// Combine all lessons (loaded from separate files)
const ALL_LESSONS = {
    maths: MATHS_LESSONS,
    english: ENGLISH_LESSONS,
    science: SCIENCE_LESSONS,
    geography: GEOGRAPHY_LESSONS,
    history: HISTORY_LESSONS,
    art: ART_LESSONS,
    music: MUSIC_LESSONS,
    pe: PE_LESSONS,
    coding: CODING_LESSONS
};

// ============ STATE ============
let state = {
    day: 1,
    totalStars: 0,
    stickers: [],
    todaySubjects: [],
    todayComplete: [],
    selectedSubjects: [],
    currentLesson: null,
    currentStep: 0,
    quizIndex: 0,
    quizQuestions: [],
    correctAnswers: 0,
    totalQuestions: 0,
    timerInterval: null,
    timeRemaining: 300
};

// ============ INITIALIZATION ============
function init() {
    loadState();
    renderSubjects();
    updateStats();
}

function loadState() {
    const saved = localStorage.getItem('estherStudioV2');
    if (saved) {
        const s = JSON.parse(saved);
        state.day = s.day || 1;
        state.totalStars = s.totalStars || 0;
        state.stickers = s.stickers || [];
        state.todayComplete = s.todayComplete || [];
        
        // Check if it's a new day
        const lastDate = s.lastDate;
        const today = new Date().toDateString();
        if (lastDate !== today) {
            state.day++;
            state.todayComplete = [];
        }
    }
}

function saveState() {
    localStorage.setItem('estherStudioV2', JSON.stringify({
        day: state.day,
        totalStars: state.totalStars,
        stickers: state.stickers,
        todayComplete: state.todayComplete,
        lastDate: new Date().toDateString()
    }));
}

function updateStats() {
    document.getElementById('dayNum').textContent = state.day;
    document.getElementById('totalStars').textContent = state.totalStars;
    document.getElementById('stickersCount').textContent = state.stickers.length;
}

// ============ SUBJECT SELECTION ============
function renderSubjects() {
    const grid = document.getElementById('subjectsGrid');
    grid.innerHTML = SUBJECTS.map(s => {
        const doneToday = state.todayComplete.includes(s.id);
        const selected = state.selectedSubjects.includes(s.id);
        return `
            <div class="subject-card ${doneToday ? 'done-today' : ''} ${selected ? 'selected' : ''}" 
                 data-id="${s.id}" onclick="toggleSubject('${s.id}')">
                <div class="icon">${s.icon}</div>
                <div class="name">${s.name}</div>
                ${doneToday ? '<div class="check">✓ Done</div>' : ''}
            </div>
        `;
    }).join('');
    updatePicksInfo();
}

function toggleSubject(id) {
    if (state.todayComplete.includes(id)) return;
    
    const idx = state.selectedSubjects.indexOf(id);
    if (idx > -1) {
        state.selectedSubjects.splice(idx, 1);
    } else if (state.selectedSubjects.length < 2) {
        state.selectedSubjects.push(id);
    }
    
    renderSubjects();
}

function updatePicksInfo() {
    const count = state.selectedSubjects.length;
    const remaining = 2 - state.todayComplete.length;
    document.getElementById('picksInfo').textContent = 
        remaining <= 0 ? "🎉 You've completed today's lessons!" :
        `Choose ${remaining} subject${remaining > 1 ? 's' : ''} (${count}/${remaining} selected)`;
    document.getElementById('startBtn').disabled = count !== Math.min(remaining, 2) || remaining <= 0;
}

// ============ LESSON MANAGEMENT ============
function startLessons() {
    if (state.selectedSubjects.length === 0) return;
    
    state.todaySubjects = [...state.selectedSubjects];
    state.currentLesson = getNextLesson(state.todaySubjects[0]);
    state.currentStep = 0;
    state.correctAnswers = 0;
    state.totalQuestions = 0;
    
    showScreen('lessonScreen');
    loadStep();
    startTimer();
}

function getNextLesson(subjectId) {
    const lessons = ALL_LESSONS[subjectId] || [];
    return lessons[0] || null;
}

function loadStep() {
    if (!state.currentLesson) return;
    
    // Stop any current reading
    stopReading();
    
    const step = state.currentLesson.steps[state.currentStep];
    const totalSteps = state.currentLesson.steps.length;
    
    const subject = SUBJECTS.find(s => s.id === state.todaySubjects[0]);
    document.getElementById('lessonTitle').textContent = `${subject.icon} ${subject.name}: ${state.currentLesson.title}`;
    document.getElementById('lessonStep').textContent = `Step ${state.currentStep + 1}/${totalSteps}`;
    document.getElementById('progressFill').style.width = `${((state.currentStep + 1) / totalSteps) * 100}%`;
    
    if (step.type === 'teach' || step.type === 'practice' || step.type === 'activity') {
        document.getElementById('lessonContent').innerHTML = step.content;
        document.getElementById('nextBtn').textContent = 'Next →';
        if (step.setup) step.setup();
        
        // Auto-read if enabled
        autoReadIfEnabled();
    } else if (step.type === 'quiz') {
        loadQuiz(step.questions);
    }
}

function nextStep() {
    state.currentStep++;
    
    if (state.currentStep >= state.currentLesson.steps.length) {
        // Lesson complete
        completeSubject();
    } else {
        loadStep();
    }
}

function prevStep() {
    if (state.currentStep > 0) {
        state.currentStep--;
        loadStep();
    }
}

function completeSubject() {
    const completed = state.todaySubjects.shift();
    state.todayComplete.push(completed);
    state.selectedSubjects = state.selectedSubjects.filter(s => s !== completed);
    
    if (state.todaySubjects.length > 0) {
        // More subjects to do
        state.currentLesson = getNextLesson(state.todaySubjects[0]);
        state.currentStep = 0;
        loadStep();
        startTimer();
    } else {
        // All done!
        finishDay();
    }
}

function finishDay() {
    stopTimer();
    stopReading();
    
    // Award stars and sticker
    const stars = state.correctAnswers;
    state.totalStars += stars;
    
    const newSticker = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    state.stickers.push(newSticker);
    
    saveState();
    
    document.getElementById('finalScore').textContent = `${state.correctAnswers}/${state.totalQuestions}`;
    document.getElementById('stickerEarned').textContent = newSticker;
    
    showScreen('completeScreen');
    
    // Announce completion
    setTimeout(() => {
        const u = new SpeechSynthesisUtterance(`Amazing work Esther! You got ${state.correctAnswers} out of ${state.totalQuestions} correct and earned a sticker!`);
        u.rate = 0.9;
        u.pitch = 1.1;
        speechSynthesis.speak(u);
    }, 500);
}

// ============ QUIZ SYSTEM ============
function loadQuiz(questions) {
    state.quizIndex = 0;
    state.quizQuestions = questions;
    showQuizQuestion();
}

function showQuizQuestion() {
    if (state.quizIndex >= state.quizQuestions.length) {
        nextStep();
        return;
    }
    
    // Stop any current reading
    stopReading();
    
    const q = state.quizQuestions[state.quizIndex];
    document.getElementById('lessonContent').innerHTML = `
        <div class="quiz-section">
            <h3>📝 Quiz Time! (${state.quizIndex + 1}/${state.quizQuestions.length})</h3>
            <div class="quiz-q">${q.q}</div>
            <div class="quiz-options">
                ${q.opts.map((opt, i) => `
                    <div class="quiz-opt" onclick="checkQuizAnswer(${i}, ${q.ans})">${opt}</div>
                `).join('')}
            </div>
            <div id="quiz-fb" class="quiz-feedback" style="display:none"></div>
        </div>
    `;
    document.getElementById('nextBtn').textContent = 'Skip →';
    
    // Read the question aloud
    autoReadIfEnabled();
}

function checkQuizAnswer(selected, correct) {
    state.totalQuestions++;
    const opts = document.querySelectorAll('.quiz-opt');
    opts.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === correct) opt.classList.add('correct');
        if (i === selected && i !== correct) opt.classList.add('wrong');
    });
    
    const fb = document.getElementById('quiz-fb');
    fb.style.display = 'block';
    
    // Stop current reading before announcing result
    stopReading();
    
    if (selected === correct) {
        state.correctAnswers++;
        fb.textContent = '🎉 Correct! Well done!';
        fb.className = 'quiz-feedback correct';
        
        // Speak the result
        const u = new SpeechSynthesisUtterance('Correct! Well done!');
        u.rate = parseFloat(document.getElementById('readSpeed').value);
        u.pitch = 1.2;
        speechSynthesis.speak(u);
    } else {
        fb.textContent = '❌ Not quite - the green one was right!';
        fb.className = 'quiz-feedback wrong';
        
        // Speak the result
        const u = new SpeechSynthesisUtterance('Not quite. The green answer was correct.');
        u.rate = parseFloat(document.getElementById('readSpeed').value);
        u.pitch = 1.0;
        speechSynthesis.speak(u);
    }
    
    setTimeout(() => {
        state.quizIndex++;
        showQuizQuestion();
    }, 2000);
}

// ============ PRACTICE CHECKING ============
function checkPractice(id) {
    const input = document.getElementById(id);
    const answer = parseInt(input.dataset.answer);
    const value = parseInt(input.value);
    const fb = document.getElementById(id + '-fb');
    
    state.totalQuestions++;
    
    if (value === answer) {
        state.correctAnswers++;
        input.style.borderColor = '#27ae60';
        input.style.background = '#b8f5e0';
        fb.innerHTML = ' ✓ Correct!';
        fb.style.color = '#27ae60';
        
        // Speak result
        const u = new SpeechSynthesisUtterance('Correct!');
        u.rate = parseFloat(document.getElementById('readSpeed').value);
        speechSynthesis.speak(u);
    } else {
        input.style.borderColor = '#e74c3c';
        input.style.background = '#ff8a80';
        fb.innerHTML = ` ✗ The answer is ${answer}`;
        fb.style.color = '#e74c3c';
        
        // Speak result
        const u = new SpeechSynthesisUtterance(`Not quite. The answer is ${answer}`);
        u.rate = parseFloat(document.getElementById('readSpeed').value);
        speechSynthesis.speak(u);
    }
}

function checkSelect(id) {
    const sel = document.getElementById(id);
    const fb = document.getElementById(id + '-fb');
    state.totalQuestions++;
    
    if (sel.value === 'correct') {
        state.correctAnswers++;
        sel.style.borderColor = '#27ae60';
        sel.style.background = '#b8f5e0';
        fb.innerHTML = ' ✓ Correct!';
        fb.style.color = '#27ae60';
        
        // Speak result
        const u = new SpeechSynthesisUtterance('Correct!');
        u.rate = parseFloat(document.getElementById('readSpeed').value);
        speechSynthesis.speak(u);
    } else if (sel.value === 'wrong') {
        sel.style.borderColor = '#e74c3c';
        sel.style.background = '#ff8a80';
        fb.innerHTML = ' ✗ Try again!';
        fb.style.color = '#e74c3c';
        
        // Speak result
        const u = new SpeechSynthesisUtterance('Not quite, try again!');
        u.rate = parseFloat(document.getElementById('readSpeed').value);
        speechSynthesis.speak(u);
    }
}

// ============ TIMER ============
function startTimer() {
    stopTimer();
    state.timeRemaining = 300; // 5 minutes
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
        state.timeRemaining--;
        updateTimerDisplay();
        if (state.timeRemaining <= 0) stopTimer();
    }, 1000);
}

function stopTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
}

function updateTimerDisplay() {
    const mins = Math.floor(state.timeRemaining / 60);
    const secs = state.timeRemaining % 60;
    document.getElementById('timer').textContent = `⏱️ ${mins}:${secs.toString().padStart(2, '0')}`;
}

// ============ NAVIGATION ============
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function backToHome() {
    stopReading();
    state.selectedSubjects = [];
    showScreen('selectScreen');
    renderSubjects();
    updateStats();
}

// ============ SPEECH SYNTHESIS ============
function speak(text) {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.9;
        u.pitch = 1.1;
        speechSynthesis.speak(u);
    }
}

// ============ READ ALOUD SYSTEM ============
let isReading = false;
let currentUtterance = null;

function getReadableText() {
    const content = document.getElementById('lessonContent');
    if (!content) return '';
    
    // Get text content, cleaning up extra whitespace
    let text = content.innerText || content.textContent;
    
    // Clean up the text
    text = text.replace(/\s+/g, ' ').trim();
    
    // Replace some symbols with words for better reading
    text = text.replace(/→/g, '');
    text = text.replace(/✓/g, 'correct');
    text = text.replace(/✗/g, 'incorrect');
    text = text.replace(/💡/g, '');
    text = text.replace(/📝/g, '');
    text = text.replace(/🎯/g, '');
    text = text.replace(/−/g, 'minus');
    text = text.replace(/\+/g, 'plus');
    text = text.replace(/=/g, 'equals');
    
    return text;
}

function toggleReading() {
    if (isReading) {
        stopReading();
    } else {
        startReading();
    }
}

function startReading() {
    if (!('speechSynthesis' in window)) {
        alert('Sorry, your browser does not support text-to-speech.');
        return;
    }
    
    const text = getReadableText();
    if (!text) return;
    
    speechSynthesis.cancel();
    
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.rate = parseFloat(document.getElementById('readSpeed').value);
    currentUtterance.pitch = 1.1;
    
    // Try to get a nice voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.name.includes('Samantha') || v.name.includes('Karen') || v.name.includes('Female') || v.lang.startsWith('en'));
    if (preferredVoice) currentUtterance.voice = preferredVoice;
    
    currentUtterance.onstart = () => {
        isReading = true;
        updateReadButton();
    };
    
    currentUtterance.onend = () => {
        isReading = false;
        updateReadButton();
    };
    
    currentUtterance.onerror = () => {
        isReading = false;
        updateReadButton();
    };
    
    speechSynthesis.speak(currentUtterance);
}

function stopReading() {
    speechSynthesis.cancel();
    isReading = false;
    updateReadButton();
}

function updateReadButton() {
    const btn = document.getElementById('readBtn');
    const icon = document.getElementById('readIcon');
    const text = document.getElementById('readText');
    
    if (isReading) {
        btn.classList.add('playing');
        icon.textContent = '⏹️';
        text.textContent = 'Stop';
    } else {
        btn.classList.remove('playing');
        icon.textContent = '🔊';
        text.textContent = 'Read to Me';
    }
}

function saveAutoRead() {
    const checked = document.getElementById('autoRead').checked;
    localStorage.setItem('estherAutoRead', checked);
}

function loadAutoRead() {
    const saved = localStorage.getItem('estherAutoRead');
    if (saved === 'true') {
        document.getElementById('autoRead').checked = true;
    }
}

function saveSpeed() {
    const speed = document.getElementById('readSpeed').value;
    localStorage.setItem('estherReadSpeed', speed);
}

function loadSpeed() {
    const saved = localStorage.getItem('estherReadSpeed');
    if (saved) {
        document.getElementById('readSpeed').value = saved;
    }
}

function autoReadIfEnabled() {
    // Small delay to let content render
    setTimeout(() => {
        if (document.getElementById('autoRead').checked) {
            startReading();
        }
    }, 500);
}

// Load voices (needed for some browsers)
if ('speechSynthesis' in window) {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}

// ============ INITIALIZE ============
init();
loadAutoRead();
loadSpeed();
