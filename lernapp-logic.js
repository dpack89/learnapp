// Globale Variablen
let currentProfile = null;
let currentLanguage = null;
let currentLevel = 1;
let currentExercise = null;
let currentQuestionIndex = 0;
let currentScore = 0;
let currentQuestions = [];
let learnCardIndex = 0;
let usedQuestionIndices = new Set();

// Profile Management
function loadProfiles() {
    const profiles = JSON.parse(localStorage.getItem('languageProfiles') || '[]');
    return profiles;
}

function saveProfiles(profiles) {
    localStorage.setItem('languageProfiles', JSON.stringify(profiles));
}

function displayProfiles() {
    const profiles = loadProfiles();
    const profileList = document.getElementById('profile-list');
    
    if (profiles.length === 0) {
        profileList.innerHTML = '<p style="text-align: center; color: #7f8c8d;">Noch keine Profile vorhanden</p>';
        return;
    }
    
    profileList.innerHTML = profiles.map(profile => `
        <div class="profile-item" onclick="selectProfile('${profile.name}')">
            <div>
                <div class="profile-name">${profile.name}</div>
                <div class="profile-stats">
                    Sterne: ${getTotalStars(profile)} | 
                    Übungen: ${getTotalExercises(profile)}
                </div>
            </div>
            <button class="delete-profile-btn" onclick="event.stopPropagation(); deleteProfile('${profile.name}')">
                Löschen
            </button>
        </div>
    `).join('');
}

function getTotalStars(profile) {
    let total = 0;
    for (let lang in profile.progress) {
        for (let level in profile.progress[lang]) {
            total += profile.progress[lang][level].stars || 0;
        }
    }
    return total;
}

function getTotalExercises(profile) {
    let total = 0;
    for (let lang in profile.progress) {
        for (let level in profile.progress[lang]) {
            const completed = profile.progress[lang][level].completed || {};
            total += Object.keys(completed).filter(key => completed[key]).length;
        }
    }
    return total;
}

function createProfile() {
    const nameInput = document.getElementById('new-profile-name');
    const name = nameInput.value.trim();
    
    if (!name) {
        alert('Bitte gib einen Namen ein!');
        return;
    }
    
    const profiles = loadProfiles();
    
    if (profiles.find(p => p.name === name)) {
        alert('Ein Profil mit diesem Namen existiert bereits!');
        return;
    }
    
    const newProfile = {
        name: name,
        progress: {},
        createdAt: new Date().toISOString()
    };
    
    profiles.push(newProfile);
    saveProfiles(profiles);
    nameInput.value = '';
    displayProfiles();
}

function selectProfile(name) {
    const profiles = loadProfiles();
    currentProfile = profiles.find(p => p.name === name);
    
    if (!currentProfile) {
        alert('Profil nicht gefunden!');
        return;
    }
    
    showScreen('language-selection');
}

function deleteProfile(name) {
    if (!confirm(`Möchtest du das Profil "${name}" wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden!`)) {
        return;
    }
    
    let profiles = loadProfiles();
    profiles = profiles.filter(p => p.name !== name);
    saveProfiles(profiles);
    displayProfiles();
}

function changeProfile() {
    currentProfile = null;
    currentLanguage = null;
    showScreen('profile-screen');
    displayProfiles();
}

function confirmDeleteProgress() {
    if (!confirm('Möchtest du wirklich deinen gesamten Fortschritt löschen? Diese Aktion kann nicht rückgängig gemacht werden!')) {
        return;
    }
    
    if (!confirm('Bist du dir absolut sicher? Alle Sterne, Level und abgeschlossenen Übungen werden gelöscht!')) {
        return;
    }
    
    currentProfile.progress = {};
    saveCurrentProgress();
    alert('Dein Fortschritt wurde gelöscht.');
    showLanguageSelection();
}

// Progress Management
function getProgress() {
    if (!currentProfile.progress[currentLanguage]) {
        currentProfile.progress[currentLanguage] = {};
    }
    if (!currentProfile.progress[currentLanguage][currentLevel]) {
        currentProfile.progress[currentLanguage][currentLevel] = {
            stars: 0,
            completed: {}
        };
    }
    return currentProfile.progress[currentLanguage][currentLevel];
}

function saveCurrentProgress() {
    const profiles = loadProfiles();
    const index = profiles.findIndex(p => p.name === currentProfile.name);
    if (index !== -1) {
        profiles[index] = currentProfile;
        saveProfiles(profiles);
    }
}

function isExerciseCompleted(exerciseType) {
    const progress = getProgress();
    return progress.completed[exerciseType] === true;
}

function canRetryExercise(exerciseType) {
    // Übungen können IMMER wiederholt werden - für Übungszwecke
    return true;
}

function markExerciseCompleted(exerciseType, score, earnedStars) {
    const progress = getProgress();
    
    // Speichere Score
    progress[exerciseType + '_lastScore'] = score;
    
    // Sterne NUR beim ersten Abschluss
    const wasCompleted = progress.completed[exerciseType];
    
    if (!wasCompleted) {
        progress.stars += earnedStars;
        progress[exerciseType + '_bestScore'] = score;
        progress.completed[exerciseType] = true;
    } else {
        // Bei Wiederholung: Nur Score aktualisieren wenn besser
        const oldScore = progress[exerciseType + '_bestScore'] || 0;
        if (score > oldScore) {
            progress[exerciseType + '_bestScore'] = score;
        }
    }
    
    saveCurrentProgress();
    updateMenuButtons();
}

function calculateStars(percentage) {
    if (percentage >= 90) return 5;
    if (percentage >= 80) return 4;
    if (percentage >= 70) return 3;
    if (percentage >= 60) return 2;
    if (percentage >= 50) return 1;
    return 0;
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function showLanguageSelection() {
    currentLanguage = null;
    showScreen('language-selection');
}

function selectLanguage(language) {
    currentLanguage = language;
    
    // Bestimme aktuelles Level basierend auf Sternen
    calculateCurrentLevel();
    
    showScreen('main-menu');
    updateMainMenu();
}

function calculateCurrentLevel() {
    currentLevel = 1;
    
    if (!currentProfile.progress[currentLanguage]) {
        return;
    }
    
    // Prüfe Level für Level, ob genug Sterne vorhanden sind
    for (let level = 1; level <= 20; level++) {
        const levelProgress = currentProfile.progress[currentLanguage][level];
        if (levelProgress && levelProgress.stars >= 20) {
            currentLevel = Math.min(level + 1, 20);
        } else {
            break;
        }
    }
}

function updateMainMenu() {
    const languageNames = {
        english: 'Englisch 🇬🇧',
        spanish: 'Spanisch 🇪🇸',
        italian: 'Italienisch 🇮🇹'
    };
    
    document.getElementById('menu-title').textContent = languageNames[currentLanguage];
    document.getElementById('current-level-display').textContent = `Level ${currentLevel} / 20`;
    
    const progress = getProgress();
    const stars = progress.stars || 0;
    document.getElementById('stars-display').textContent = `⭐ ${stars} / 20`;
    
    const percentage = Math.min((stars / 20) * 100, 100);
    document.getElementById('progress-fill').style.width = percentage + '%';
    
    updateMenuButtons();
}

function updateMenuButtons() {
    const buttons = ['lesson-btn', 'vocab-learn-btn', 'vocab-test-btn', 'grammar-test-btn'];
    const exercises = ['lesson', 'vocab-learn', 'vocab-test', 'grammar-test'];
    
    buttons.forEach((btnId, index) => {
        const btn = document.getElementById(btnId);
        const exerciseType = exercises[index];
        
        if (isExerciseCompleted(exerciseType)) {
            btn.classList.add('completed');
        } else {
            btn.classList.remove('completed');
        }
        // Alle Buttons immer anklickbar für Wiederholung
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
    });
}

function showMainMenu() {
    showScreen('main-menu');
    updateMainMenu();
}

function showSettings() {
    document.getElementById('current-profile-name').textContent = currentProfile.name;
    
    const totalExercises = getTotalExercises(currentProfile);
    const totalStars = getTotalStars(currentProfile);
    const totalVocab = Object.keys(currentProfile.progress).reduce((sum, lang) => {
        return sum + Object.keys(currentProfile.progress[lang]).reduce((s, level) => {
            const p = currentProfile.progress[lang][level];
            return s + (p['vocab-test_bestScore'] ? 1 : 0) + (p['vocab-learn_bestScore'] ? 1 : 0);
        }, 0);
    }, 0);
    
    document.getElementById('stats-exercises').textContent = totalExercises;
    document.getElementById('stats-stars').textContent = totalStars;
    document.getElementById('stats-vocab').textContent = totalVocab * 25; // ca. 25 Vokabeln pro Übung
    
    displayLessonArchive();
    
    showScreen('settings-screen');
}

function displayLessonArchive() {
    const archiveContainer = document.getElementById('lesson-archive-list');
    
    if (!currentLanguage || !currentProfile.progress[currentLanguage]) {
        archiveContainer.innerHTML = '<p style="color: #7f8c8d;">Wähle zuerst eine Sprache aus</p>';
        return;
    }
    
    const languageNames = {
        english: 'Englisch',
        spanish: 'Spanisch',
        italian: 'Italienisch'
    };
    
    let html = `<h4 style="margin-bottom: 15px;">${languageNames[currentLanguage]} - Alle Lektionen</h4>`;
    
    for (let level = 1; level <= 20; level++) {
        const lesson = lessonContent[currentLanguage] && lessonContent[currentLanguage][level];
        const isCompleted = currentProfile.progress[currentLanguage][level]?.completed?.lesson;
        
        if (lesson) {
            html += `
                <div class="archive-lesson-item ${isCompleted ? 'completed' : ''}" onclick="viewArchivedLesson(${level})">
                    <span class="archive-level">Level ${level}</span>
                    <span class="archive-title">${lesson.title}</span>
                    ${isCompleted ? '<span class="archive-check">✓</span>' : ''}
                </div>
            `;
        } else {
            html += `
                <div class="archive-lesson-item locked">
                    <span class="archive-level">Level ${level}</span>
                    <span class="archive-title" style="color: #bdc3c7;">Noch nicht verfügbar</span>
                    <span class="archive-check">🔒</span>
                </div>
            `;
        }
    }
    
    archiveContainer.innerHTML = html;
}

function viewArchivedLesson(level) {
    const lesson = lessonContent[currentLanguage][level];
    if (!lesson) return;
    
    document.getElementById('lesson-level').textContent = level;
    document.getElementById('lesson-content').innerHTML = `
        <h2>${lesson.title}</h2>
        ${lesson.content}
        <div style="margin-top: 30px; padding: 15px; background: #fff3cd; border-radius: 10px; border-left: 4px solid #ffc107;">
            <strong>ℹ️ Hinweis:</strong> Du befindest dich im Archiv-Modus. Diese Lektion wurde bereits abgeschlossen oder du wiederholst sie zur Übung.
        </div>
    `;
    
    showScreen('lesson-screen');
}

// Lesson
function showLesson() {
    currentExercise = 'lesson';
    const lesson = lessonContent[currentLanguage][currentLevel];
    
    if (!lesson) {
        alert('Diese Lektion ist noch nicht verfügbar. Bleib dran - mehr Inhalte kommen bald!');
        return;
    }
    
    document.getElementById('lesson-level').textContent = currentLevel;
    document.getElementById('lesson-content').innerHTML = `
        <h2>${lesson.title}</h2>
        ${lesson.content}
    `;
    
    showScreen('lesson-screen');
}

function completeLesson() {
    markExerciseCompleted('lesson', 100, 5); // Lektion lesen gibt volle Punkte
    
    document.getElementById('completion-title').textContent = 'Lektion abgeschlossen! 📚';
    document.getElementById('completion-stats').textContent = 'Du hast die Theorie durchgearbeitet!';
    document.getElementById('stars-earned').textContent = '⭐⭐⭐⭐⭐ +5 Sterne';
    
    showScreen('completion-screen');
}

// Vocabulary Learning (Flashcards)
let vocabCardFlipped = false;

function showVocabLearn() {
    currentExercise = 'vocab-learn';
    learnCardIndex = 0;
    vocabCardFlipped = false;
    
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    
    if (!vocabList) {
        alert('Dieses Level ist noch nicht verfügbar. Bleib dran - mehr Inhalte kommen bald!');
        return;
    }
    
    displayLearnCard();
    showScreen('vocab-learn');
}

function displayLearnCard() {
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    const vocab = vocabList[learnCardIndex];
    const flashcard = document.getElementById('vocab-learn-card');
    
    document.getElementById('learn-counter').textContent = `${learnCardIndex + 1} / ${vocabList.length}`;
    
    if (vocabCardFlipped) {
        document.getElementById('learn-vocab-text').textContent = vocab.german;
        flashcard.style.background = 'linear-gradient(135deg, #8e44ad 0%, #9b59b6 100%)';
    } else {
        document.getElementById('learn-vocab-text').textContent = vocab.foreign;
        flashcard.style.background = 'linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)';
    }
    
    // Update progress bar
    const progress = ((learnCardIndex + 1) / vocabList.length) * 100;
    document.getElementById('vocab-learn-progress').style.width = progress + '%';
    
    document.getElementById('prev-card-btn').disabled = learnCardIndex === 0;
    document.getElementById('next-card-btn').disabled = learnCardIndex === vocabList.length - 1;
}

function flipVocabCard() {
    vocabCardFlipped = !vocabCardFlipped;
    displayLearnCard();
}

function prevLearnCard() {
    if (learnCardIndex > 0) {
        learnCardIndex--;
        vocabCardFlipped = false;
        displayLearnCard();
    }
}

function nextLearnCard() {
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    if (learnCardIndex < vocabList.length - 1) {
        learnCardIndex++;
        vocabCardFlipped = false;
        displayLearnCard();
    }
}

function speakLearnWord() {
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    const vocab = vocabList[learnCardIndex];
    const textToSpeak = vocabCardFlipped ? vocab.german : vocab.foreign;
    const lang = vocabCardFlipped ? 'de-DE' : getLanguageCode(currentLanguage);
    speakText(textToSpeak, lang);
}

function completeVocabLearn() {
    markExerciseCompleted('vocab-learn', 100, 5); // Alle Karten durchgehen gibt volle Punkte
    
    document.getElementById('completion-title').textContent = 'Vokabeln gelernt! 🗂️';
    document.getElementById('completion-stats').textContent = `Du hast ${vocabularyData[currentLanguage][currentLevel].length} Vokabeln durchgearbeitet!`;
    document.getElementById('stars-earned').textContent = '⭐⭐⭐⭐⭐ +5 Sterne';
    
    showScreen('completion-screen');
}

// Vocabulary List
function showVocabList() {
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    
    if (!vocabList) {
        alert('Dieses Level ist noch nicht verfügbar. Bleib dran - mehr Inhalte kommen bald!');
        return;
    }
    
    // Update title and header
    const languageNames = {
        english: 'Englisch',
        spanish: 'Spanisch',
        italian: 'Italienisch'
    };
    
    document.getElementById('vocab-list-title').textContent = `Vokabelliste - ${languageNames[currentLanguage]}`;
    document.getElementById('vocab-list-level').textContent = `Level ${currentLevel}`;
    document.getElementById('vocab-count').textContent = `${vocabList.length} Vokabeln`;
    
    // Update table headers
    const foreignLangNames = {
        english: 'Englisch',
        spanish: 'Spanisch',
        italian: 'Italienisch'
    };
    document.getElementById('vocab-th-foreign').textContent = foreignLangNames[currentLanguage];
    document.getElementById('vocab-th-german').textContent = 'Deutsch';
    
    // Clear search box
    document.getElementById('vocab-search').value = '';
    
    // Display all vocabulary
    displayVocabList(vocabList);
    
    showScreen('vocab-list-screen');
}

function displayVocabList(vocabList) {
    const tbody = document.getElementById('vocab-list-body');
    tbody.innerHTML = '';
    
    vocabList.forEach((vocab, index) => {
        const row = document.createElement('tr');
        const word = vocab.foreign.replace(/'/g, "\\'");
        row.innerHTML = `
            <td style="text-align: center;">
                <button class="vocab-speak-btn" onclick="speakVocabWord('${word}')" style="margin: 0;">🔊</button>
            </td>
            <td style="padding-left: 25px; font-weight: 500; color: #2c3e50;">${vocab.foreign}</td>
            <td style="padding-left: 25px; color: #34495e;">${vocab.german}</td>
        `;
        tbody.appendChild(row);
    });
}

function filterVocabList() {
    const searchTerm = document.getElementById('vocab-search').value.toLowerCase();
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    
    if (!searchTerm) {
        displayVocabList(vocabList);
        document.getElementById('vocab-count').textContent = `${vocabList.length} Vokabeln`;
        return;
    }
    
    const filtered = vocabList.filter((vocab, index) => {
        const foreign = vocab.foreign.toLowerCase();
        const german = vocab.german.toLowerCase();
        return foreign.includes(searchTerm) || german.includes(searchTerm);
    });
    
    const tbody = document.getElementById('vocab-list-body');
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; color: #95a5a6; padding: 40px;">Keine Vokabeln gefunden</td></tr>';
        document.getElementById('vocab-count').textContent = `0 / ${vocabList.length} Vokabeln`;
        return;
    }
    
    tbody.innerHTML = '';
    filtered.forEach((vocab, index) => {
        const row = document.createElement('tr');
        const word = vocab.foreign.replace(/'/g, "\\'");
        row.innerHTML = `
            <td style="text-align: center;">
                <button class="vocab-speak-btn" onclick="speakVocabWord('${word}')" style="margin: 0;">🔊</button>
            </td>
            <td style="padding-left: 25px; font-weight: 500; color: #2c3e50;">${vocab.foreign}</td>
            <td style="padding-left: 25px; color: #34495e;">${vocab.german}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Update count
    document.getElementById('vocab-count').textContent = `${filtered.length} / ${vocabList.length} Vokabeln`;
}

function speakVocabWord(word) {
    speakText(word, currentLanguage);
}

// Vocabulary Test
function startVocabulary() {
    currentExercise = 'vocab-test';
    currentQuestionIndex = 0;
    currentScore = 0;
    usedQuestionIndices.clear();
    
    const vocabList = vocabularyData[currentLanguage][currentLevel];
    
    if (!vocabList) {
        alert('Dieses Level ist noch nicht verfügbar. Bleib dran - mehr Inhalte kommen bald!');
        return;
    }
    const numQuestions = Math.min(20, vocabList.length);
    
    // Erstelle Fragen: 50% foreign->german, 50% german->foreign
    currentQuestions = [];
    const halfQuestions = Math.floor(numQuestions / 2);
    
    // Wähle zufällige Vokabeln
    const shuffled = [...vocabList].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < numQuestions && i < shuffled.length; i++) {
        const vocab = shuffled[i];
        const isReverse = i >= halfQuestions;
        
        currentQuestions.push({
            word: isReverse ? vocab.german : vocab.foreign,
            answer: isReverse ? vocab.foreign : vocab.german,
            isReverse: isReverse
        });
    }
    
    // Mische die Fragen
    currentQuestions.sort(() => Math.random() - 0.5);
    
    document.getElementById('vocab-total-questions').textContent = currentQuestions.length;
    
    showScreen('vocabulary-trainer');
    displayVocabQuestion();
}

function displayVocabQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    document.getElementById('vocab-question-num').textContent = currentQuestionIndex + 1;
    document.getElementById('vocab-score').textContent = currentScore;
    document.getElementById('vocab-word').textContent = question.word;
    document.getElementById('vocab-hint').textContent = question.isReverse ? 
        'Übersetze ins ' + (currentLanguage === 'english' ? 'Englische' : currentLanguage === 'spanish' ? 'Spanische' : 'Italienische') :
        'Übersetze ins Deutsche';
    document.getElementById('vocab-answer-input').value = '';
    document.getElementById('vocab-feedback').style.display = 'none';
    document.getElementById('vocab-answer-input').focus();
}

function speakWord() {
    const question = currentQuestions[currentQuestionIndex];
    if (!question.isReverse) {
        speakText(question.word, currentLanguage);
    }
}

function checkVocabAnswer() {
    const userAnswer = document.getElementById('vocab-answer-input').value.trim().toLowerCase();
    const question = currentQuestions[currentQuestionIndex];
    const correctAnswer = question.answer.toLowerCase();
    
    const feedback = document.getElementById('vocab-feedback');
    
    // Einfacher Vergleich (könnte toleranter sein)
    const isCorrect = userAnswer === correctAnswer || 
                     correctAnswer.includes(userAnswer) && userAnswer.length > 2 ||
                     userAnswer.includes(correctAnswer) && correctAnswer.length > 2;
    
    if (isCorrect) {
        currentScore++;
        feedback.className = 'feedback correct';
        feedback.innerHTML = `✓ Richtig! <div class="explanation">Die korrekte Antwort ist: ${question.answer}</div>`;
    } else {
        feedback.className = 'feedback incorrect';
        feedback.innerHTML = `✗ Leider falsch. <div class="explanation">Die richtige Antwort wäre: ${question.answer}</div>`;
    }
    
    feedback.style.display = 'block';
    
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            displayVocabQuestion();
        } else {
            finishVocabulary();
        }
    }, 2000);
}

function finishVocabulary() {
    const percentage = Math.round((currentScore / currentQuestions.length) * 100);
    const stars = calculateStars(percentage);
    
    markExerciseCompleted('vocab-test', percentage, stars);
    
    document.getElementById('completion-title').textContent = 'Vokabeltest abgeschlossen! 📖';
    document.getElementById('completion-stats').textContent = 
        `${currentScore} von ${currentQuestions.length} richtig (${percentage}%)`;
    document.getElementById('stars-earned').textContent = '⭐'.repeat(stars) + ` +${stars} Stern${stars !== 1 ? 'e' : ''}`;
    
    showScreen('completion-screen');
}

// Grammar Test
function startGrammar() {
    currentExercise = 'grammar-test';
    currentQuestionIndex = 0;
    currentScore = 0;
    usedQuestionIndices.clear();
    
    const grammarList = grammarData[currentLanguage][currentLevel];
    
    if (!grammarList) {
        alert('Dieses Level ist noch nicht verfügbar. Bleib dran - mehr Inhalte kommen bald!');
        return;
    }
    const numQuestions = Math.min(15, grammarList.length);
    
    // Wähle zufällige Fragen (ohne Wiederholung bei Retry)
    const availableIndices = grammarList.map((_, i) => i);
    currentQuestions = [];
    
    for (let i = 0; i < numQuestions && availableIndices.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * availableIndices.length);
        const questionIndex = availableIndices[randomIndex];
        availableIndices.splice(randomIndex, 1);
        currentQuestions.push(grammarList[questionIndex]);
    }
    
    document.getElementById('grammar-total-questions').textContent = currentQuestions.length;
    
    showScreen('grammar-trainer');
    displayGrammarQuestion();
}

function displayGrammarQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    document.getElementById('grammar-question-num').textContent = currentQuestionIndex + 1;
    document.getElementById('grammar-score').textContent = currentScore;
    document.getElementById('grammar-question').textContent = question.question;
    document.getElementById('grammar-feedback').style.display = 'none';
    
    const optionsContainer = document.getElementById('grammar-options');
    optionsContainer.innerHTML = question.options.map((option, index) => `
        <button class="option-btn" onclick="checkGrammarAnswer(${index})">${option}</button>
    `).join('');
}

function checkGrammarAnswer(selectedIndex) {
    const question = currentQuestions[currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('grammar-feedback');
    
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        currentScore++;
        feedback.className = 'feedback correct';
        feedback.innerHTML = `✓ Richtig! <div class="explanation">${question.explanation}</div>`;
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
        feedback.className = 'feedback incorrect';
        feedback.innerHTML = `✗ Leider falsch. <div class="explanation">${question.explanation}</div>`;
    }
    
    feedback.style.display = 'block';
    
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            displayGrammarQuestion();
        } else {
            finishGrammar();
        }
    }, 3000);
}

function finishGrammar() {
    const percentage = Math.round((currentScore / currentQuestions.length) * 100);
    const stars = calculateStars(percentage);
    
    markExerciseCompleted('grammar-test', percentage, stars);
    
    document.getElementById('completion-title').textContent = 'Grammatiktest abgeschlossen! 📝';
    document.getElementById('completion-stats').textContent = 
        `${currentScore} von ${currentQuestions.length} richtig (${percentage}%)`;
    document.getElementById('stars-earned').textContent = '⭐'.repeat(stars) + ` +${stars} Stern${stars !== 1 ? 'e' : ''}`;
    
    showScreen('completion-screen');
}

// Text-to-Speech
function speakText(text, language) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        
        const langCodes = {
            'english': 'en-US',
            'spanish': 'es-ES',
            'italian': 'it-IT',
            'german': 'de-DE'
        };
        
        // If language is already a lang code (contains '-'), use it directly
        if (language && language.includes('-')) {
            utterance.lang = language;
        } else {
            utterance.lang = langCodes[language] || 'en-US';
        }
        
        utterance.rate = 0.8;
        
        window.speechSynthesis.speak(utterance);
    }
}

function getLanguageCode(language) {
    const langCodes = {
        'english': 'en-US',
        'spanish': 'es-ES',
        'italian': 'it-IT',
        'german': 'de-DE'
    };
    return langCodes[language] || 'en-US';
}

// ==================== PHRASES FUNCTIONALITY ====================

let currentPhrasesList = [];
let currentPhraseIndex = 0;
let phraseCardFlipped = false;
let phrasesTestQuestions = [];
let currentPhraseTestIndex = 0;
let phraseTestScore = 0;

// Show Phrases Menu
function showPhrasesMenu() {
    const phrasesData = getPhrasesForLevel(currentLevel, currentLanguage);
    const phraseCount = phrasesData ? phrasesData.length : 0;
    
    document.getElementById('phrases-menu-level').textContent = `Level ${currentLevel}`;
    document.getElementById('phrases-count').textContent = `${phraseCount} Phrasen`;
    
    showScreen('phrases-menu-screen');
}

// Get phrases for current level and language
function getPhrasesForLevel(level, language) {
    if (language === 'english' && phrasesData.english && phrasesData.english[level]) {
        return phrasesData.english[level];
    }
    return [];
}

// ==================== PHRASES FLASHCARDS ====================

function startPhrasesFlashcards() {
    currentPhrasesList = getPhrasesForLevel(currentLevel, currentLanguage);
    
    if (!currentPhrasesList || currentPhrasesList.length === 0) {
        alert('Keine Phrasen für dieses Level verfügbar.');
        return;
    }
    
    currentPhraseIndex = 0;
    phraseCardFlipped = false;
    
    showScreen('phrases-flashcards-screen');
    displayPhraseCard();
}

function displayPhraseCard() {
    const phrase = currentPhrasesList[currentPhraseIndex];
    const cardText = document.getElementById('phrase-card-text');
    const counter = document.getElementById('phrase-card-counter');
    const flashcard = document.getElementById('phrase-flashcard');
    
    counter.textContent = `${currentPhraseIndex + 1} / ${currentPhrasesList.length}`;
    
    if (phraseCardFlipped) {
        cardText.textContent = phrase.german;
        flashcard.style.background = 'linear-gradient(135deg, #16a085 0%, #1abc9c 100%)';
    } else {
        cardText.textContent = phrase.foreign;
        flashcard.style.background = 'linear-gradient(135deg, #1abc9c 0%, #16a085 100%)';
    }
    
    // Update progress bar
    const progress = ((currentPhraseIndex + 1) / currentPhrasesList.length) * 100;
    document.getElementById('phrase-progress-bar').style.width = progress + '%';
    
    // Update navigation buttons
    document.getElementById('phrase-prev-btn').disabled = currentPhraseIndex === 0;
    document.getElementById('phrase-next-btn').disabled = currentPhraseIndex === currentPhrasesList.length - 1;
}

function flipPhraseCard() {
    phraseCardFlipped = !phraseCardFlipped;
    displayPhraseCard();
}

function nextPhraseCard() {
    if (currentPhraseIndex < currentPhrasesList.length - 1) {
        currentPhraseIndex++;
        phraseCardFlipped = false;
        displayPhraseCard();
    }
}

function previousPhraseCard() {
    if (currentPhraseIndex > 0) {
        currentPhraseIndex--;
        phraseCardFlipped = false;
        displayPhraseCard();
    }
}

function speakPhraseCard() {
    const phrase = currentPhrasesList[currentPhraseIndex];
    const textToSpeak = phraseCardFlipped ? phrase.german : phrase.foreign;
    const lang = phraseCardFlipped ? 'de-DE' : getLanguageCode(currentLanguage);
    speakText(textToSpeak, lang);
}

// ==================== PHRASES TEST ====================

function startPhrasesTest() {
    const allPhrases = getPhrasesForLevel(currentLevel, currentLanguage);
    
    if (!allPhrases || allPhrases.length === 0) {
        alert('Keine Phrasen für dieses Level verfügbar.');
        return;
    }
    
    // Select 10 random phrases for the test
    phrasesTestQuestions = [];
    const numQuestions = Math.min(10, allPhrases.length);
    const usedIndices = [];
    
    while (phrasesTestQuestions.length < numQuestions) {
        const randomIndex = Math.floor(Math.random() * allPhrases.length);
        if (!usedIndices.includes(randomIndex)) {
            usedIndices.push(randomIndex);
            phrasesTestQuestions.push(allPhrases[randomIndex]);
        }
    }
    
    currentPhraseTestIndex = 0;
    phraseTestScore = 0;
    
    showScreen('phrases-test-screen');
    displayPhraseTestQuestion();
}

function displayPhraseTestQuestion() {
    if (currentPhraseTestIndex >= phrasesTestQuestions.length) {
        showPhraseTestResult();
        return;
    }
    
    const question = phrasesTestQuestions[currentPhraseTestIndex];
    const allPhrases = getPhrasesForLevel(currentLevel, currentLanguage);
    
    document.getElementById('phrase-test-question').textContent = question.foreign;
    document.getElementById('phrase-test-counter').textContent = 
        `Frage ${currentPhraseTestIndex + 1} / ${phrasesTestQuestions.length}`;
    
    // Generate answer options
    const options = [question.german];
    while (options.length < 4 && allPhrases.length >= 4) {
        const randomPhrase = allPhrases[Math.floor(Math.random() * allPhrases.length)];
        if (!options.includes(randomPhrase.german)) {
            options.push(randomPhrase.german);
        }
    }
    
    // Shuffle options
    options.sort(() => Math.random() - 0.5);
    
    // Display options
    const optionsContainer = document.getElementById('phrase-test-options');
    optionsContainer.innerHTML = '';
    
    options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.style.cssText = 'width: 100%; padding: 20px; margin: 10px 0; background: white; border: 3px solid #ecf0f1; border-radius: 10px; font-size: 16px; cursor: pointer; transition: all 0.3s;';
        button.onclick = () => checkPhraseAnswer(option, question.german, button);
        
        button.onmouseover = function() {
            this.style.borderColor = '#1abc9c';
            this.style.transform = 'translateX(10px)';
        };
        button.onmouseout = function() {
            this.style.borderColor = '#ecf0f1';
            this.style.transform = 'translateX(0)';
        };
        
        optionsContainer.appendChild(button);
    });
    
    document.getElementById('phrase-test-result').style.display = 'none';
    
    // Update progress
    const progress = ((currentPhraseTestIndex + 1) / phrasesTestQuestions.length) * 100;
    document.getElementById('phrase-test-progress').style.width = progress + '%';
}

function checkPhraseAnswer(selected, correct, button) {
    const resultDiv = document.getElementById('phrase-test-result');
    const allButtons = document.querySelectorAll('#phrase-test-options .option-btn');
    
    // Disable all buttons
    allButtons.forEach(btn => btn.disabled = true);
    
    if (selected === correct) {
        button.style.background = '#2ecc71';
        button.style.borderColor = '#27ae60';
        button.style.color = 'white';
        resultDiv.textContent = '✅ Richtig!';
        resultDiv.style.background = '#2ecc71';
        resultDiv.style.color = 'white';
        phraseTestScore++;
    } else {
        button.style.background = '#e74c3c';
        button.style.borderColor = '#c0392b';
        button.style.color = 'white';
        
        // Highlight correct answer
        allButtons.forEach(btn => {
            if (btn.textContent === correct) {
                btn.style.background = '#2ecc71';
                btn.style.borderColor = '#27ae60';
                btn.style.color = 'white';
            }
        });
        
        resultDiv.textContent = '❌ Falsch! Die richtige Antwort: ' + correct;
        resultDiv.style.background = '#e74c3c';
        resultDiv.style.color = 'white';
    }
    
    resultDiv.style.display = 'block';
    
    // Auto-advance to next question
    setTimeout(() => {
        currentPhraseTestIndex++;
        displayPhraseTestQuestion();
    }, 2500);
}

function showPhraseTestResult() {
    const percentage = Math.round((phraseTestScore / phrasesTestQuestions.length) * 100);
    const passed = percentage >= 70;
    
    const resultDiv = document.getElementById('phrase-test-result');
    resultDiv.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 72px; margin-bottom: 20px;">${passed ? '🎉' : '📚'}</div>
            <h2 style="margin-bottom: 20px; color: #2c3e50;">Test abgeschlossen!</h2>
            <div style="font-size: 48px; font-weight: bold; color: ${passed ? '#2ecc71' : '#e74c3c'}; margin-bottom: 20px;">
                ${phraseTestScore} / ${phrasesTestQuestions.length}
            </div>
            <div style="font-size: 24px; color: #7f8c8d; margin-bottom: 30px;">${percentage}%</div>
            <div style="font-size: 18px; color: #7f8c8d; margin-bottom: 30px;">
                ${passed ? 'Super! Du hast den Test bestanden!' : 'Weiter üben! Du schaffst das!'}
            </div>
            <button onclick="showPhrasesMenu()" style="padding: 15px 40px; background: #1abc9c; color: white; border: none; border-radius: 10px; font-size: 18px; cursor: pointer; margin: 10px;">
                Zurück zum Menü
            </button>
            <button onclick="startPhrasesTest()" style="padding: 15px 40px; background: #3498db; color: white; border: none; border-radius: 10px; font-size: 18px; cursor: pointer; margin: 10px;">
                Nochmal versuchen
            </button>
        </div>
    `;
    resultDiv.style.display = 'block';
    resultDiv.style.background = 'white';
    
    document.getElementById('phrase-test-question').parentElement.style.display = 'none';
    document.getElementById('phrase-test-options').style.display = 'none';
}

function speakPhraseQuestion() {
    const questionText = document.getElementById('phrase-test-question').textContent;
    const lang = getLanguageCode(currentLanguage);
    speakText(questionText, lang);
}

// ==================== PHRASES LIST ====================

function showPhrasesList() {
    const phrasesList = getPhrasesForLevel(currentLevel, currentLanguage);
    
    if (!phrasesList || phrasesList.length === 0) {
        alert('Keine Phrasen für dieses Level verfügbar.');
        return;
    }
    
    document.getElementById('phrases-list-level').textContent = `Level ${currentLevel}`;
    document.getElementById('phrases-list-count').textContent = `${phrasesList.length} Phrasen`;
    
    displayPhrasesList(phrasesList);
    showScreen('phrases-list-screen');
}

function displayPhrasesList(phrasesList) {
    const tbody = document.getElementById('phrases-list-body');
    tbody.innerHTML = '';
    
    phrasesList.forEach((phrase, index) => {
        const row = document.createElement('tr');
        const escaped = phrase.foreign.replace(/'/g, "\\'");
        row.innerHTML = `
            <td style="text-align: center;">
                <button class="vocab-speak-btn" onclick="speakPhraseWord('${escaped}')" style="margin: 0;">🔊</button>
            </td>
            <td style="padding-left: 25px; font-weight: 500; color: #2c3e50;">${phrase.foreign}</td>
            <td style="padding-left: 25px; color: #34495e;">${phrase.german}</td>
        `;
        tbody.appendChild(row);
    });
}

function filterPhrasesList() {
    const searchTerm = document.getElementById('phrases-search').value.toLowerCase();
    const phrasesList = getPhrasesForLevel(currentLevel, currentLanguage);
    
    if (!searchTerm) {
        displayPhrasesList(phrasesList);
        document.getElementById('phrases-list-count').textContent = `${phrasesList.length} Phrasen`;
        return;
    }
    
    const filtered = phrasesList.filter(phrase => 
        phrase.foreign.toLowerCase().includes(searchTerm) ||
        phrase.german.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        document.getElementById('phrases-list-body').innerHTML = 
            '<tr><td colspan="3" style="text-align: center; padding: 40px; color: #95a5a6;">Keine Phrasen gefunden</td></tr>';
        document.getElementById('phrases-list-count').textContent = 
            `0 / ${phrasesList.length} Phrasen`;
    } else {
        displayPhrasesList(filtered);
        document.getElementById('phrases-list-count').textContent = 
            `${filtered.length} / ${phrasesList.length} Phrasen`;
    }
}

function speakPhraseWord(phrase) {
    const lang = getLanguageCode(currentLanguage);
    speakText(phrase, lang);
}

// Initialize App
window.onload = function() {
    displayProfiles();
    
    // Wenn nur ein Profil existiert, automatisch auswählen
    const profiles = loadProfiles();
    if (profiles.length === 1) {
        selectProfile(profiles[0].name);
    }
};
