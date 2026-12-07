$(document).ready(function () {
    const ARABIC_DICTIONARY = [
        { arabic: "مَرْحَبًا", transcription: "[мархабан]", translations: ["привіт", "вітаю"] },
        { arabic: "شُكْرًا", transcription: "[шукран]", translations: ["дякую", "спасибі"] },
        { arabic: "نَعَمْ", transcription: "[наам]", translations: ["так"] },
        { arabic: "لَا", transcription: "[ля]", translations: ["ні"] },
        { arabic: "كِتَابٌ", transcription: "[кітаб]", translations: ["книга", "книжка"] },
        { arabic: "مَاءٌ", transcription: "[ма]", translations: ["вода"] },
        { arabic: "شَمْسٌ", transcription: "[шамс]", translations: ["сонце"] },
        { arabic: "قَمَرٌ", transcription: "[камар]", translations: ["місяць"] },
        { arabic: "بَيْتٌ", transcription: "[байт]", translations: ["дім", "будинок"] },
        { arabic: "صَدِيقٌ", transcription: "[садік]", translations: ["друг"] },
        { arabic: "سَلَامٌ", transcription: "[салям]", translations: ["мир"] },
        { arabic: "حُبٌّ", transcription: "[хубб]", translations: ["любов", "кохання"] },
		{ arabic: "نَجْمٌ", transcription: "[наджм]", translations: ["зірка", "зоря"] },
        { arabic: "بَحْرٌ", transcription: "[бахр]", translations: ["море"] },
        { arabic: "نَارٌ", transcription: "[нар]", translations: ["вогонь", "полум'я"] },
        { arabic: "سَيْفٌ", transcription: "[сайф]", translations: ["меч", "шабля"] },
        { arabic: "صَقْرٌ", transcription: "[сакр]", translations: ["сокіл"] },
        { arabic: "أَسَدٌ", transcription: "[асад]", translations: ["лев"] },
        { arabic: "ذِئْبٌ", transcription: "[зіб]", translations: ["вовк"] },
        { arabic: "صَحْرَاءُ", transcription: "[сахра]", translations: ["пустеля"] },
        { arabic: "قَلْبٌ", transcription: "[кальб]", translations: ["серце"] },
        { arabic: "حُرِّيَّةٌ", transcription: "[хуррійя]", translations: ["свобода", "воля"] },
        { arabic: "قُوَّةٌ", transcription: "[кувва]", translations: ["сила", "міць"] },
        { arabic: "حِكْمَةٌ", transcription: "[хікма]", translations: ["мудрість"] },
        { arabic: "مَلِكٌ", transcription: "[малік]", translations: ["король", "цар"] },
        { arabic: "فَارِسٌ", transcription: "[фаріс]", translations: ["лицар", "вершник"] },
        { arabic: "كَنْزٌ", transcription: "[канз]", translations: ["скарб"] },
        { arabic: "سِرٌّ", transcription: "[сірр]", translations: ["таємниця", "секрет"] },
        { arabic: "لَيْلٌ", transcription: "[ляйль]", translations: ["ніч"] },
        { arabic: "نُورٌ", transcription: "[нур]", translations: ["світло", "сяйво"] },
        { arabic: "مُسْتَقْبَلٌ", transcription: "[мустакбаль]", translations: ["майбутнє"] },
        { arabic: "أُسْطُورَةٌ", transcription: "[устура]", translations: ["легенда", "міф"] }
    ];
    const TOTAL_STEPS = 10;
    let sessionWords = [];
    let currentIndex = 0;
    let correctAnswers = 0;
    let wrongAnswers = 0;
    let isStepLocked = false;
    function shuffleWords(array) {
        let copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            let temp = copy[i];
            copy[i] = copy[j];
            copy[j] = temp;
        }
        return copy;
    }
    function initGame() {
        sessionWords = shuffleWords(ARABIC_DICTIONARY).slice(0, TOTAL_STEPS);
        currentIndex = 0;
        correctAnswers = 0;
        wrongAnswers = 0;
        isStepLocked = false;
        $("#correctCount").text(correctAnswers);
        $("#wrongCount").text(wrongAnswers);
        $("#resultModal").fadeOut(200);
        renderCurrentWord();
    }
    function renderCurrentWord() {
        let currentWord = sessionWords[currentIndex];
        $("#wordCard").removeClass("correct-card wrong-card");
        $("#arabicWord").text(currentWord.arabic);
        $("#wordTranscription").text(currentWord.transcription);
        $("#cardFeedback").text("").css("color", "inherit");

        $("#stepCounter").text(`${currentIndex + 1}/${TOTAL_STEPS}`);
        $("#prevBtn").prop("disabled", currentIndex === 0);

        $("#translationInput")
            .val("")
            .removeClass("input-error")
            .prop("disabled", false)
            .focus();

        $("#validationMsg").text("");
    }
    function verifyTranslation() {
        if (isStepLocked) return;
        let rawInput = $("#translationInput").val();
        let userAnswer = rawInput.trim().toLowerCase();
        if (userAnswer === "") {
            $("#translationInput").addClass("input-error").focus();
            $("#validationMsg").text("Будь ласка, впишіть переклад перед перевіркою!");
            return;
        }
        if (!/^[а-яіїєґ'\-\s]+$/i.test(userAnswer)) {
            $("#translationInput").addClass("input-error").focus();
            $("#validationMsg").text("Введіть переклад українськими літерами!");
            return;
        }
        $("#translationInput").removeClass("input-error").prop("disabled", true);
        $("#validationMsg").text("");
        isStepLocked = true;
        let currentWord = sessionWords[currentIndex];
        let isCorrect = currentWord.translations.includes(userAnswer);
        if (isCorrect) {
            correctAnswers++;
            $("#correctCount").text(correctAnswers);
            $("#wordCard").addClass("correct-card");
            $("#cardFeedback")
                .text(`✔ Вірно! (${currentWord.translations.join(" / ")})`)
                .css("color", "#15803d");
        } else {
            wrongAnswers++;
            $("#wrongCount").text(wrongAnswers);
            $("#wordCard").addClass("wrong-card");
            $("#cardFeedback")
                .text(`✘ Невірно! Правильно: ${currentWord.translations[0]}`)
                .css("color", "#dc2626");
        }
        setTimeout(function () {
            isStepLocked = false;
            if (currentIndex + 1 < TOTAL_STEPS) {
                currentIndex++;
                renderCurrentWord();
            } else {
                showProficiencyModal();
            }
        }, 1250);
    }
    function showProficiencyModal() {
        let percent = Math.round((correctAnswers / TOTAL_STEPS) * 100);
        let arabicRank = "";
        let levelTitle = "";
        let levelDesc = "";
        if (percent >= 90) {
            arabicRank = "مُمْتَاز! (Відмінно)";
            levelTitle = "Рівень: Майстер арабської лексики (C1)";
            levelDesc = "Блискучий результат! Ви впевнено володієте базовим словниковим запасом.";
        } else if (percent >= 70) {
            arabicRank = "جَيِّد جِدًّا! (Дуже добре)";
            levelTitle = "Рівень: Впевнений користувач (B1–B2)";
            levelDesc = "Чудова робота! Ви добре знаєте більшість слів, але варто закріпити кілька нюансів.";
        } else if (percent >= 40) {
            arabicRank = "جَيِّد! (Добре)";
            levelTitle = "Рівень: Базовий (A2)";
            levelDesc = "Непоганий старт! Продовжуйте тренування, щоб запам'ятати всі слова.";
        } else {
            arabicRank = "حَاوِل مَرَّة أُخْرَى!";
            levelTitle = "Рівень: Початківець (A1)";
            levelDesc = "Спробуйте пройти картки ще раз — повторення допоможе швидко вивчити нові слова.";
        }
        $("#modalArabicRank").text(arabicRank);
        $("#levelTitle").text(levelTitle);
        $("#levelDescription").text(levelDesc);
        $("#finalCorrect").text(correctAnswers);
        $("#finalWrong").text(wrongAnswers);
        $("#finalPercent").text(`${percent}%`);
        $("#resultModal").css("display", "flex").hide().fadeIn(250);
    }
    $("#wordCard").on("click", function () {
        verifyTranslation();
    });
    $("#checkBtn").on("click", function () {
        verifyTranslation();
    });
    $("#translationInput").on("keypress", function (e) {
        if (e.which === 13) {
            verifyTranslation();
        }
    });
    $("#translationInput").on("input", function () {
        $(this).removeClass("input-error");
        $("#validationMsg").text("");
    });
    $("#nextBtn").on("click", function () {
        verifyTranslation();
    });
    $("#prevBtn").on("click", function () {
        if (!isStepLocked && currentIndex > 0) {
            currentIndex--;
            renderCurrentWord();
        }
    });
    $("#restartBtn, #closeModalX").on("click", function () {
        initGame();
    });
    initGame();
});