/* ============================================================
 * FlowType — game.js
 * Refactored: eliminato jQuery, fix bug, sicurezza, deduplicazione
 * ============================================================ */

// === DOM References ===
const DOM = {
    contentModeSettings: document.querySelector(".sc-mode-settings span"),
    textContainer: document.querySelector(".text-container"),
    invisibleTyping: document.querySelector(".body-main-container .invisible-text-field"),
    restartButton: document.querySelector(".settings-container button"),
    scTextType: document.querySelector(".settings-container .sc-text-type span"),
    timerTag: document.querySelector(".sc-time-settings"),
    wordsTag: document.querySelector(".sc-words-settings"),
    modalContentAboutUs: document.querySelector("#modal-about-us .modal-content"),
    modalContentAboutTouchTyping: document.querySelector("#modal-about-touch-typing .modal-content"),
    loginContainer: document.getElementById('loginContainer'),
    registerContainer: document.getElementById('registerContainer'),
    personalTableBody: document.querySelector(".personal-table .table-fill tbody"),
    globalTableBody: document.querySelector(".global-table .table-fill tbody"),
    lastTestWPM: document.querySelectorAll(".last-wpm b")[0],
    lastTestAcc: document.querySelectorAll(".last-wpm b")[1],
    bestTestWPM: document.querySelectorAll(".best-wpm b")[0],
    bestTestAcc: document.querySelectorAll(".best-wpm b")[1],
    textTypeRadios: document.querySelectorAll('input[name="text-type"]'),
    timeSetRadios: document.querySelectorAll('input[name="options-time"]'),
    wordsSetRadios: document.querySelectorAll('input[name="options-words"]'),
    languageSetRadios: document.querySelectorAll('input[name="options-quotes"]'),
    modeSelection: document.getElementById("id-mode-selection"),
    timeLabel: document.getElementById("id-l-time"),
    wordsLabel: document.getElementById("id-l-words"),
    secondsSettings: document.getElementById("id-seconds-settings"),
    wordsSettings: document.getElementById("id-words-settings"),
    customTextModal: document.getElementById("mode-custom-modal"),
    timeCustomModal: document.getElementById("options-time-modal"),
    wordsCustomModal: document.getElementById("options-words-modal"),
    customTxt: document.getElementById("custom-txt"),
    textTypeSettings: document.getElementById("id-text-type-settings"),
    paragraphsLanguage: document.getElementById("mode-paragraphs-language"),
    inputTimeCustom: document.getElementById("input-time-custom"),
    inputWordsCustom: document.getElementById("input-words-custom"),
    btnResetTimeCustom: document.getElementById("btn-clear-time-custom"),
    btnResetWordsCustom: document.getElementById("btn-clear-words-custom"),
    btnClearTextType: document.getElementById("btn-clear-word-type"),
    btnLoadTimeCustom: document.getElementById("btn-load-time-custom"),
    btnLoadWordsCustom: document.getElementById("btn-load-words-custom"),
    btnLoadTextType: document.getElementById("btn-load-word-type"),
    openLoginModalBtn: document.getElementById('id-login'),
    loginRegisterModal: document.getElementById("modal-lr"),
    linkAboutUs: document.getElementById("link-about-us"),
    linkAboutTouchTyping: document.getElementById("link-about-touch-typing"),
    modalAboutUs: document.getElementById("modal-about-us"),
    modalAboutTouchTyping: document.getElementById("modal-about-touch-typing"),
    ifLoggedModal: document.getElementById("if-logged-modal"),
    usernameDisplay: document.getElementById("username-display"),
    btnLogout: document.getElementById("logout-btn"),
    btnMenu: document.getElementById("id-menu"),
    btnDeleteAccount: document.getElementById("delete-account-btn"),
    registerMessage: document.getElementById('register-message'),
    registerLink: document.getElementById('link-register'),
    loginMessage: document.getElementById('login-message'),
    loginLink: document.getElementById('link-login'),
    loginForm: document.getElementById('form-login'),
    registerForm: document.getElementById('form-register'),
    notificationBox: document.querySelector(".notification-box")
};

// === Constants ===
const REGEX_PW = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]).{8,}$/;
const STATS_URLS = ['assets/php/get_personal_stats.php', 'assets/php/get_global_stats.php'];
const STATS_TABS = ['personal', 'global'];
const TITLE = "FlowType";
const SUBTITLE = "Find Your Flow with Every Stroke";

const NOTIFICATION_ICONS = {
    info: '<svg class="w-6 h-6 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    warning: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
    success: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
};

// === Game State ===
const gameState = {
    selectedModeSwitch: true,
    selectedWordsType: 'words',
    selectedTime: 60,
    selectedWords: 100,
    selectedLanguage: 'en',
    timer: null,
    timeLeft: 60,
    wordsLeft: 0,
    accuracy: 0,
    mistakes: 0,
    charIndex: 0,
    timeElapsed: 0,
    isTyping: false,
    gameOver: false,
    isLoggedIn: false,
    username: null,
    savedCustomText: ''
};

// === Helpers ===

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function calculateStats(charIndex, mistakes, elapsed) {
    let wpm = Math.round(((charIndex - mistakes) / 5 / elapsed) * 60);
    let acc = Math.round(((charIndex - mistakes) / charIndex) * 100);
    if (isNaN(wpm) || wpm < 0) wpm = 0;
    if (isNaN(acc) || acc < 0) acc = 0;
    return { wpm, acc };
}

function buildCategory() {
    let wordsType = 'words', time = 0, words = 0, lang = 'en';
    if (gameState.selectedModeSwitch) {
        wordsType = gameState.selectedWordsType;
        time = gameState.selectedTime;
        if (wordsType === 'paragraphs') {
            lang = gameState.selectedLanguage;
        }
    } else {
        words = gameState.selectedWords;
    }
    return [gameState.selectedModeSwitch, wordsType, time, words, lang];
}

function getCheckedValue(radioList, label) {
    for (const radio of radioList) {
        if (radio.checked) {
            return radio.value;
        }
    }
    return null;
}

// === AJAX replacement (fetch wrappers) ===

async function fetchJSON(url, options = {}) {
    try {
        const response = await fetch(url, options);
        return await response.json();
    } catch (error) {
        return null;
    }
}

async function postForm(url, data) {
    const formData = new URLSearchParams(data);
    return fetchJSON(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData
    });
}

async function postFormData(url, formData) {
    return fetchJSON(url, {
        method: 'POST',
        body: formData
    });
}

// === Text Loading ===

function resetWords(num = 100) {
    DOM.textContainer.innerHTML = "";
    loadWords(num);
    const spans = DOM.textContainer.querySelectorAll("span");
    if (spans.length > 0) spans[0].classList.add("active");
}

function loadWords(num = 100) {
    let temp = '';
    for (let i = 0; i < num; i++) {
        const randIndex = Math.floor(Math.random() * words10k.length);
        words10k[randIndex].split("").forEach((char) => {
            temp += `<span>${escapeHtml(char)}</span>`;
        });
        if (i < num) {
            temp += '<span class="word-separator"> </span>';
        }
    }
    DOM.textContainer.innerHTML += temp;
}

function resetParagraphs() {
    DOM.textContainer.innerHTML = "";
    if (gameState.selectedLanguage === 'it') {
        loadParagraphs(paragraphsIt);
    } else {
        loadParagraphs(paragraphsEn);
    }
    const spans = DOM.textContainer.querySelectorAll("span");
    if (spans.length > 0) spans[0].classList.add("active");
}

function loadParagraphs(language) {
    if (!language || language.length === 0) return;
    let temp = '';
    const randIndex = Math.floor(Math.random() * language.length);
    language[randIndex].split("").forEach((char) => {
        if (char === " ") {
            temp += '<span class="word-separator"> </span>';
        } else {
            temp += `<span>${escapeHtml(char)}</span>`;
        }
    });
    if (gameState.isTyping) {
        DOM.textContainer.innerHTML += '<span> </span>' + temp;
    } else {
        DOM.textContainer.innerHTML += temp;
    }
}

function checkEmptyTextArea() {
    if (DOM.customTxt.value === "") {
        DOM.textContainer.innerHTML = 'EMPTY';
        sendNotification('warning', 'ATTENZIONE: Devi caricare un testo!');
        return false;
    }
    gameState.savedCustomText = DOM.customTxt.value;
    return true;
}

function resetCustom() {
    DOM.textContainer.innerHTML = "";
    loadCustom();
    const spans = DOM.textContainer.querySelectorAll("span");
    if (spans.length > 0) spans[0].classList.add("active");
}

function loadCustom() {
    let temp = "";
    if (gameState.isTyping) {
        temp += '<span class="word-separator"> </span>';
    }
    gameState.savedCustomText.split("").forEach((char) => {
        if (char === " ") {
            temp += '<span class="word-separator"> </span>';
        } else {
            temp += `<span>${escapeHtml(char)}</span>`;
        }
    });
    DOM.textContainer.innerHTML += temp;
}

function loadText() {
    if (gameState.selectedWordsType === 'words') {
        loadWords();
    } else if (gameState.selectedWordsType === 'paragraphs') {
        const lang = gameState.selectedLanguage === 'it' ? paragraphsIt : paragraphsEn;
        loadParagraphs(lang);
    } else {
        loadCustom();
    }
}

// === Game Logic ===

function initTyping() {
    if (gameState.gameOver) return;

    if (DOM.textContainer.innerHTML === 'EMPTY') {
        return;
    } else if (DOM.modeSelection.checked) {
        activateTimeMode();
    } else {
        activateWordsMode();
    }
}

function activateTimeMode() {
    let characters = DOM.textContainer.querySelectorAll("span");
    let typedChar = DOM.invisibleTyping.value.split("")[gameState.charIndex];

    if (gameState.timeLeft > 0) {
        if (!gameState.isTyping) {
            gameState.timer = setInterval(initTimer, 1000);
            gameState.isTyping = true;
        }
        handleTyping(typedChar, characters);
        scrollIfNeeded(characters);
        if (gameState.charIndex === Math.floor(characters.length * 0.5)) {
            loadText();
        }
    } else {
        endGame();
    }
}

function activateWordsMode() {
    let characters = DOM.textContainer.querySelectorAll("span");
    let typedChar = DOM.invisibleTyping.value.split("")[gameState.charIndex];

    if (gameState.wordsLeft < gameState.selectedWords) {
        if (!gameState.isTyping) {
            gameState.timer = setInterval(initCountUp, 1000);
            gameState.isTyping = true;
        }
        handleTyping(typedChar, characters);
        scrollIfNeeded(characters);
    } else {
        endGame();
    }
}

async function endGame() {
    if (gameState.gameOver) return;

    DOM.invisibleTyping.value = "";
    gameState.isTyping = false;
    gameState.gameOver = true;
    clearInterval(gameState.timer);

    if (gameState.isLoggedIn && gameState.username) {
        await sendGameDataToServer();
        loadAllStats();
    }
}

function initTimer() {
    if (gameState.timeLeft > 0) {
        gameState.timeLeft--;
        DOM.timerTag.innerText = gameState.timeLeft;
        const elapsed = gameState.selectedTime - gameState.timeLeft;
        const stats = calculateStats(gameState.charIndex, gameState.mistakes, elapsed);
        DOM.lastTestWPM.innerText = stats.wpm;
        DOM.lastTestAcc.innerText = stats.acc;
    } else {
        clearInterval(gameState.timer);
    }
}

function initCountUp() {
    gameState.timeElapsed++;
    const stats = calculateStats(gameState.charIndex, gameState.mistakes, gameState.timeElapsed);
    DOM.lastTestWPM.innerText = stats.wpm;
    DOM.lastTestAcc.innerText = stats.acc;
}

function handleTyping(typedChar, characters) {
    if (typedChar == null) {
        if (gameState.charIndex > 0) {
            gameState.charIndex--;
            if (characters[gameState.charIndex].classList.contains("incorrect")) {
                gameState.mistakes--;
            }
            if (characters[gameState.charIndex].classList.contains("word-separator")) {
                gameState.wordsLeft--;
                DOM.wordsTag.textContent = gameState.selectedWords - gameState.wordsLeft;
            }
            characters[gameState.charIndex].classList.remove("correct", "incorrect");
        }
    } else {
        if (characters[gameState.charIndex].innerText === typedChar) {
            characters[gameState.charIndex].classList.add("correct");
            if (typedChar === ' ') {
                gameState.wordsLeft++;
                DOM.wordsTag.textContent = gameState.selectedWords - gameState.wordsLeft;
            }
        } else {
            if (characters[gameState.charIndex].classList.contains("word-separator")) {
                gameState.wordsLeft++;
                DOM.wordsTag.textContent = gameState.selectedWords - gameState.wordsLeft;
            }
            gameState.mistakes++;
            characters[gameState.charIndex].classList.add("incorrect");
        }
        gameState.charIndex++;
    }

    characters.forEach((span) => span.classList.remove("active"));

    // Bounds check — prevent crash if charIndex exceeds characters length
    if (gameState.charIndex < characters.length) {
        characters[gameState.charIndex].classList.add("active");
    } else {
        // End of text reached
        if (DOM.modeSelection.checked) {
            loadText();
            const newChars = DOM.textContainer.querySelectorAll("span");
            if (gameState.charIndex < newChars.length) {
                newChars[gameState.charIndex].classList.add("active");
            }
        } else {
            endGame();
        }
    }
}

function scrollIfNeeded(characters) {
    const activeSpan = characters[gameState.charIndex];
    if (activeSpan) {
        const activeSpanTop = activeSpan.offsetTop;
        const textContainerHeight = DOM.textContainer.offsetHeight;
        if (activeSpanTop >= textContainerHeight * 0.1) {
            DOM.textContainer.scrollTo({
                top: activeSpanTop - textContainerHeight * 0.15,
                behavior: 'smooth'
            });
        }
    }
}

function resetGame() {
    clearInterval(gameState.timer);
    gameState.timeElapsed = 0;
    gameState.isTyping = false;
    gameState.gameOver = false;
    DOM.invisibleTyping.value = "";
    gameState.charIndex = gameState.mistakes = gameState.wordsLeft = 0;
    DOM.textContainer.scrollTop = 0;

    DOM.lastTestWPM.innerText = 0;
    DOM.lastTestAcc.innerText = 0;

    handleModeChange(gameState.selectedModeSwitch);

    if (gameState.isLoggedIn && gameState.username) {
        loadAllStats();
    }
    document.addEventListener("keydown", focusOnInvisibleInput);
}

// === Mode & Settings ===

function handleModeChange(isChecked) {
    if (isChecked) {
        switchChange(true);
        gameState.selectedModeSwitch = true;
        gameState.timeLeft = gameState.selectedTime;
        DOM.timerTag.innerText = gameState.timeLeft;
        clearInterval(gameState.timer);
        handleResetWordsType();
    } else {
        switchChange(false);
        gameState.selectedModeSwitch = false;
        gameState.selectedWordsType = 'words';
        DOM.wordsTag.textContent = gameState.selectedWords;
        resetWords(gameState.selectedWords);
    }
}

function handleResetWordsType() {
    if (gameState.selectedWordsType === 'words') {
        DOM.paragraphsLanguage.hidden = true;
        resetWords();
    } else if (gameState.selectedWordsType === 'paragraphs') {
        DOM.paragraphsLanguage.hidden = false;
        resetParagraphs();
    } else if (gameState.selectedWordsType === 'custom') {
        DOM.paragraphsLanguage.hidden = true;
        if (gameState.savedCustomText !== "") {
            resetCustom();
        }
    }
}

function checkCustomIntValue(inputEl) {
    if (inputEl.value === "" || inputEl.value < 1) {
        sendNotification('warning', 'ATTENZIONE: Valore non valido');
        return false;
    }
    return true;
}

// === Server Communication ===

async function checkSession() {
    const data = await fetchJSON('assets/php/get_username.php');
    if (data && data.username) {
        gameState.isLoggedIn = true;
        gameState.username = data.username;
        loadAllStats();
    } else {
        gameState.isLoggedIn = false;
    }
}

function loadAllStats() {
    for (let i = 0; i < STATS_URLS.length; i++) {
        loadStats(gameState.username, STATS_URLS[i], STATS_TABS[i]);
    }
}

async function sendGameDataToServer() {
    if (!gameState.isLoggedIn || !gameState.username) return;

    const category = buildCategory();
    await postForm('assets/php/stats.php', {
        username_sent: gameState.username,
        last_wpm: DOM.lastTestWPM.textContent,
        last_acc: DOM.lastTestAcc.textContent,
        best_wpm: DOM.bestTestWPM.textContent,
        best_acc: DOM.bestTestAcc.textContent,
        time_category: category[1],
        time_category_value: category[2],
        words_number: category[3],
        language: category[4]
    });
}

async function loadStats(username, file, tab) {
    if (!username) return;

    const category = buildCategory();

    if (gameState.selectedModeSwitch) {
        DOM.usernameDisplay.textContent = "[" + username + "]'s stats on settings: TIME-" + category[1] + " | " + category[2] + " sec. | lang-" + category[4];
    } else {
        DOM.usernameDisplay.textContent = "[" + username + "]'s stats on settings: WORDS | " + category[3] + " words";
    }

    const url = `${file}?username=${encodeURIComponent(username)}&cat=${encodeURIComponent(JSON.stringify(category))}`;
    const response = await fetchJSON(url);

    if (!response) {
        sendNotification("error", "Errore nella richiesta.");
        return;
    }

    if (response.error) {
        sendNotification("error", "Errore nel caricamento delle statistiche.");
    } else if (response.data) {
        updateStatsTable(response.data, tab);
    }
}

function updateStatsTable(stats, table) {
    let tableBody;
    if (table === 'personal') {
        tableBody = document.querySelector('.personal-table tbody');
    } else if (table === 'global') {
        tableBody = document.querySelector('.global-table tbody');
    }

    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (table === 'personal' && stats.length !== 0) {
        DOM.bestTestWPM.textContent = stats[0].wpm;
        DOM.bestTestAcc.textContent = stats[0].accuracy;
    }

    if (stats.length === 0) {
        DOM.bestTestAcc.textContent = 0;
        DOM.bestTestWPM.textContent = 0;
    }

    stats.forEach(stat => {
        const row = document.createElement("tr");

        const usernameCell = document.createElement("td");
        usernameCell.className = "text-left";
        usernameCell.textContent = stat.utente;

        const bestWPMCell = document.createElement("td");
        bestWPMCell.className = "text-center";
        bestWPMCell.textContent = stat.wpm;

        const bestAccCell = document.createElement("td");
        bestAccCell.className = "text-center";
        bestAccCell.textContent = stat.accuracy + "%";

        const dataCell = document.createElement("td");
        dataCell.className = "text-left";
        dataCell.textContent = stat.when_done;

        row.appendChild(usernameCell);
        row.appendChild(bestWPMCell);
        row.appendChild(bestAccCell);
        row.appendChild(dataCell);
        tableBody.appendChild(row);
    });
}

// === Modal Helpers ===

function openModal(modalEl) {
    document.removeEventListener("keydown", focusOnInvisibleInput);
    modalEl.style.display = "block";
}

function closeModal(modalEl) {
    document.addEventListener("keydown", focusOnInvisibleInput);
    modalEl.style.display = "none";
    // Reset scroll for about modals
    const content = modalEl.querySelector('.modal-content');
    if (content) content.scrollTop = 0;
}

// === Events ===

function addEvents() {
    // Close modals by clicking backdrop — uses data-modal-target
    window.addEventListener("click", (event) => {
        if (event.target.classList.contains("modal")) {
            closeModal(event.target);
        }
    });

    // Close buttons with data-modal-target attribute
    document.querySelectorAll('[data-modal-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-modal-target');
            const modal = document.getElementById(targetId);
            if (modal) closeModal(modal);
        });
    });

    window.addEventListener('resize', handleResize);
    window.addEventListener('load', handleResize);

    DOM.btnMenu.addEventListener("click", resetGame);
    DOM.restartButton.addEventListener("click", resetGame);

    // Gestire la digitazione
    DOM.invisibleTyping.addEventListener("input", initTyping);
    DOM.invisibleTyping.addEventListener("keydown", (event) => {
        if (event.ctrlKey && event.key === "Backspace") {
            event.preventDefault();
        }
    });

    document.addEventListener("keydown", focusOnInvisibleInput);
    DOM.textContainer.addEventListener("click", focusOnInvisibleInput);

    DOM.modeSelection.addEventListener("change", () => {
        gameState.selectedModeSwitch = DOM.modeSelection.checked;
        resetGame();
    });

    DOM.textTypeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            gameState.selectedWordsType = radio.value;
            DOM.scTextType.textContent = radio.value.toUpperCase();
            resetGame();
        });
    });

    DOM.timeSetRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            gameState.selectedTime = parseInt(radio.value, 10);
            gameState.timeLeft = gameState.selectedTime;
            DOM.timerTag.textContent = gameState.selectedTime;
            resetGame();
        });
    });

    DOM.inputTimeCustom.addEventListener("click", () => {
        document.removeEventListener("keydown", focusOnInvisibleInput);
        DOM.inputTimeCustom.focus();
    });

    DOM.btnLoadTimeCustom.addEventListener("click", () => {
        if (checkCustomIntValue(DOM.inputTimeCustom)) {
            gameState.selectedTime = parseInt(DOM.inputTimeCustom.value);
            gameState.timeLeft = gameState.selectedTime;
            DOM.timerTag.textContent = gameState.selectedTime;
            document.addEventListener("keydown", focusOnInvisibleInput);
            DOM.timeCustomModal.style.display = 'none';
            sendNotification('success', 'Valore impostato');
            resetGame();
        }
    });

    DOM.btnResetTimeCustom.addEventListener("click", () => {
        DOM.inputTimeCustom.value = "10";
        gameState.selectedTime = 10;
        gameState.timeLeft = 10;
        DOM.timerTag.textContent = 10;
        resetGame();
        sendNotification('success', 'Valore reimpostato');
    });

    DOM.wordsSetRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            gameState.selectedWords = parseInt(radio.value, 10);
            DOM.wordsTag.textContent = gameState.selectedWords;
            resetGame();
        });
    });

    DOM.inputWordsCustom.addEventListener("click", () => {
        document.removeEventListener("keydown", focusOnInvisibleInput);
        DOM.inputWordsCustom.focus();
    });

    DOM.btnLoadWordsCustom.addEventListener("click", () => {
        if (checkCustomIntValue(DOM.inputWordsCustom)) {
            gameState.selectedWords = parseInt(DOM.inputWordsCustom.value);
            DOM.wordsTag.textContent = gameState.selectedWords;
            document.addEventListener("keydown", focusOnInvisibleInput);
            DOM.wordsCustomModal.style.display = 'none';
            sendNotification('success', 'Valore impostato');
            resetGame();
        }
    });

    DOM.btnResetWordsCustom.addEventListener("click", () => {
        DOM.inputWordsCustom.value = "10";
        gameState.selectedWords = 10;
        DOM.wordsTag.textContent = 10;
        resetGame();
        sendNotification('success', 'Valore reimpostato');
    });

    DOM.customTxt.addEventListener("click", () => {
        document.removeEventListener("keydown", focusOnInvisibleInput);
        DOM.customTxt.focus();
    });

    DOM.btnLoadTextType.addEventListener("click", () => {
        if (checkEmptyTextArea()) {
            resetGame();
            resetCustom();
            document.addEventListener("keydown", focusOnInvisibleInput);
            DOM.customTextModal.style.display = "none";
            sendNotification('success', 'Testo caricato');
        }
    });

    DOM.btnClearTextType.addEventListener("click", () => {
        gameState.savedCustomText = "";
        DOM.customTxt.value = "";
        DOM.textContainer.innerHTML = "EMPTY";
        resetGame();
        sendNotification('success', 'TextArea Svuotato');
    });

    DOM.languageSetRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            gameState.selectedLanguage = radio.value;
            resetGame();
        });
    });

    DOM.linkAboutUs.addEventListener("click", () => openModal(DOM.modalAboutUs));
    DOM.linkAboutTouchTyping.addEventListener("click", () => openModal(DOM.modalAboutTouchTyping));
    DOM.openLoginModalBtn.addEventListener("click", showLoginModal);

    DOM.timeSetRadios[3].addEventListener("click", () => openModal(DOM.timeCustomModal));
    DOM.wordsSetRadios[3].addEventListener("click", () => openModal(DOM.wordsCustomModal));
    DOM.textTypeRadios[2].addEventListener("click", () => openModal(DOM.customTextModal));

    DOM.registerLink.addEventListener('click', () => {
        DOM.loginContainer.style.display = 'none';
        DOM.loginMessage.style.display = 'block';
        DOM.registerContainer.style.display = 'block';
        DOM.registerMessage.style.display = 'none';
    });

    DOM.loginLink.addEventListener('click', () => {
        DOM.loginContainer.style.display = 'block';
        DOM.loginMessage.style.display = 'none';
        DOM.registerContainer.style.display = 'none';
        DOM.registerMessage.style.display = 'block';
    });

    DOM.loginForm.addEventListener('submit', handleLogin);
    DOM.registerForm.addEventListener('submit', handleRegister);

    DOM.btnLogout.addEventListener("click", () => {
        functionLogout();
        location.reload();
    });

    DOM.btnDeleteAccount.addEventListener("click", functionDeleteAccount);
}

// === Auth Handlers ===

async function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    // Trim username
    const usernameVal = (formData.get('username-login') || '').trim();
    formData.set('username-login', usernameVal);

    const response = await postFormData('assets/php/login.php', formData);

    if (!response) {
        sendNotification("error", "Login fallito. Riprova.");
        return;
    }

    if (response.status === 'success') {
        gameState.isLoggedIn = true;
        gameState.username = response.username;
        loadAllStats();
        changeLoginButtonFunction();
        closeModal(DOM.loginRegisterModal);
        openModal(DOM.ifLoggedModal);
        sendNotification("success", `Bentornato ${escapeHtml(gameState.username)}! 👋`);
    } else {
        sendNotification("error", response.message || 'Errore login');
    }

    DOM.loginForm.reset();
    DOM.registerForm.reset();
    closeModal(DOM.loginRegisterModal);
    focusOnInvisibleInput();
}

async function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    let formError = false;

    formData.forEach((value, key) => {
        const trimmed = value.trim();
        formData.set(key, trimmed);

        if (key === 'username-register') {
            if (trimmed.split(" ").length > 1) {
                sendNotification("error", "Username must not contain spaces.");
                formError = true;
                return;
            }
        }
        if (key === 'password-register') {
            if (value.split(" ").length > 1) {
                sendNotification("error", "Password must not contain spaces.");
                formError = true;
                return;
            }
            if (value.length < 8) {
                sendNotification("error", "Password must not be less than 8 characters long.");
                formError = true;
                return;
            }
            if (!REGEX_PW.test(value)) {
                sendNotification("error", "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.");
                formError = true;
                return;
            }
        }
    });

    if (formError) return;

    const response = await postFormData('assets/php/register.php', formData);

    if (!response) {
        sendNotification("error", "Registrazione fallita. Riprova");
        return;
    }

    if (response.status === 'success') {
        sendNotification("success", "Registrato! Ora puoi effettuare il login.");
        DOM.loginForm.reset();
        DOM.registerForm.reset();
        closeModal(DOM.loginRegisterModal);
        focusOnInvisibleInput();
    } else {
        sendNotification("error", response.message || 'Errore registrazione');
    }
}

// === Auth Functions ===

function focusOnInvisibleInput() {
    DOM.invisibleTyping.focus();
}

function changeLoginButtonFunction() {
    if (gameState.isLoggedIn) {
        DOM.openLoginModalBtn.removeEventListener("click", showLoginModal);
        DOM.openLoginModalBtn.addEventListener("click", showLoggedInModal);
        const category = buildCategory();
        if (gameState.selectedModeSwitch) {
            DOM.usernameDisplay.textContent = "[" + gameState.username + "]'s stats on settings: TIME-" + category[1] + " | " + category[2] + " sec. | lang-" + category[4];
        } else {
            DOM.usernameDisplay.textContent = "[" + gameState.username + "]'s stats on settings: WORDS | " + category[3] + " words";
        }
    } else {
        DOM.openLoginModalBtn.removeEventListener("click", showLoggedInModal);
        DOM.openLoginModalBtn.addEventListener("click", showLoginModal);
        DOM.usernameDisplay.textContent = "";
    }
}

function showLoginModal() {
    openModal(DOM.loginRegisterModal);
}

function showLoggedInModal() {
    openModal(DOM.ifLoggedModal);
}

async function functionLogout() {
    await postForm('assets/php/logout.php', {});
    gameState.isLoggedIn = false;
    gameState.username = null;
}

async function functionDeleteAccount() {
    if (confirm("BE CAREFUL\nYOU WILL LOSE ALL YOUR PROGRESS AND STATS\n")) {
        const response = await postForm('assets/php/delete_account.php', {
            username_sent: gameState.username
        });
        if (response) {
            gameState.isLoggedIn = false;
            gameState.username = null;
        }
        await functionLogout();
        location.reload();
    } else {
        sendNotification("info", "You saved your account from being deleted!");
    }
}

// === UI Functions ===

function handleResize() {
    if (window.innerWidth <= 600) {
        DOM.loginContainer.style.display = 'block';
        DOM.loginMessage.style.display = 'none';
        DOM.registerContainer.style.display = 'none';
        DOM.registerMessage.style.display = 'block';
    } else {
        DOM.loginContainer.style.display = 'block';
        DOM.loginMessage.style.display = 'none';
        DOM.registerContainer.style.display = 'block';
        DOM.registerMessage.style.display = 'none';
    }
}

function switchChange(timeMode) {
    if (timeMode) {
        DOM.contentModeSettings.textContent = "TIME";
        DOM.timeLabel.style.opacity = "1";
        DOM.timeLabel.style.fontWeight = "1000";
        DOM.wordsLabel.style.opacity = "0.6";
        DOM.wordsLabel.style.fontWeight = "100";
        DOM.secondsSettings.hidden = false;
        DOM.timerTag.hidden = false;
        DOM.wordsSettings.hidden = true;
        DOM.wordsTag.hidden = true;
        DOM.textTypeSettings.hidden = false;
    } else {
        DOM.contentModeSettings.textContent = "WORDS";
        DOM.timeLabel.style.opacity = "0.6";
        DOM.timeLabel.style.fontWeight = "100";
        DOM.wordsLabel.style.opacity = "1";
        DOM.wordsLabel.style.fontWeight = "1000";
        DOM.wordsSettings.hidden = false;
        DOM.wordsTag.hidden = false;
        DOM.secondsSettings.hidden = true;
        DOM.timerTag.hidden = true;
        DOM.textTypeSettings.hidden = true;
        DOM.paragraphsLanguage.hidden = true;
    }
}

function h1AnimationSeq(elementSelector, text, speed) {
    return new Promise((resolve) => {
        const element = document.querySelector(elementSelector);
        let i = 0;
        function animation() {
            if (i < text.length) {
                element.innerHTML += '<span>' + escapeHtml(text.charAt(i)) + '</span>';
                i++;
                setTimeout(animation, speed);
            } else {
                resolve();
            }
        }
        animation();
    });
}

function sendNotification(type, text) {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    // Use textContent for the text span to prevent XSS
    const iconHtml = NOTIFICATION_ICONS[type] || '';
    const textSpan = document.createElement('span');
    textSpan.textContent = text;
    notification.innerHTML = iconHtml;
    notification.appendChild(textSpan);
    DOM.notificationBox.appendChild(notification);

    setTimeout(() => {
        notification.classList.add("show");
    }, 100);

    setTimeout(() => {
        notification.classList.remove("show");
        setTimeout(() => {
            if (notification.parentNode) {
                DOM.notificationBox.removeChild(notification);
            }
        }, 500);
    }, 5000);
}

// === Initialization ===

async function initGame() {
    addEvents();
    h1AnimationSeq('.h1-title', TITLE, 100)
        .then(() => h1AnimationSeq('.subtitle', SUBTITLE, 150));

    // Get default values from checked radio buttons
    gameState.selectedModeSwitch = DOM.modeSelection.checked;

    DOM.textTypeRadios.forEach(radio => {
        if (radio.checked) {
            gameState.selectedWordsType = radio.value;
            DOM.scTextType.textContent = radio.value.toUpperCase();
        }
    });

    DOM.languageSetRadios.forEach(radio => {
        if (radio.checked) {
            gameState.selectedLanguage = radio.value;
        }
    });

    DOM.timeSetRadios.forEach(radio => {
        const val = parseInt(radio.value, 10);
        if (radio.checked && !isNaN(val)) gameState.selectedTime = val;
    });

    DOM.wordsSetRadios.forEach(radio => {
        const val = parseInt(radio.value, 10);
        if (radio.checked && !isNaN(val)) gameState.selectedWords = val;
    });

    // Initialize values
    gameState.timeLeft = gameState.selectedTime;
    gameState.wordsLeft = gameState.accuracy = gameState.mistakes = gameState.charIndex = gameState.timeElapsed = 0;
    gameState.isTyping = gameState.gameOver = gameState.isLoggedIn = false;
    gameState.username = null;
    gameState.savedCustomText = '';

    handleModeChange(gameState.selectedModeSwitch);

    try {
        await checkSession();
        changeLoginButtonFunction();

        if (!gameState.isLoggedIn) {
            sendNotification("info", "Benvenuto nuovo giocatore! 👋");
        } else {
            sendNotification("info", `Bentornato ${escapeHtml(gameState.username)}! 👋`);
        }
    } catch (error) {
        sendNotification("error", "Errore nel recupero della sessione.");
    }
}

// Fixed: pass function reference, not invocation result
document.addEventListener("DOMContentLoaded", initGame);