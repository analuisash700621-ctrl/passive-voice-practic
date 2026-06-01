// Base de datos de ejercicios balanceada extraída de las especificaciones curriculares
const exercisesPool = [
    // --- SIMPLE PRESENT ---
    { tense: "Present", type: "Affirmative", active: "The chef prepares the meal.", passive: "The meal is prepared by the chef." },
    { tense: "Present", type: "Affirmative", active: "She writes a daily blog.", passive: "A daily blog is written by her." },
    { tense: "Present", type: "Negative", active: "He does not feed the stray dogs.", passive: "The stray dogs are not fed by him." },
    { tense: "Present", type: "Negative", active: "We do not sort the mail by hand.", passive: "The mail is not sorted by hand by us." },
    { tense: "Present", type: "Interrogative", active: "Does the librarian organize the books?", passive: "Are the books organized by the librarian?" },
    { tense: "Present", type: "Interrogative", active: "Does the government protect natural reserves?", passive: "Are natural reserves protected by the government?" },
    
    // --- SIMPLE PAST ---
    { tense: "Past", type: "Affirmative", active: "The architect designed the building.", passive: "The building was designed by the architect." },
    { tense: "Past", type: "Affirmative", active: "She found the missing keys.", passive: "The missing keys were found by her." },
    { tense: "Past", type: "Negative", active: "The chef did not burn the sauce.", passive: "The sauce was not burnt by the chef." },
    { tense: "Past", type: "Negative", active: "She did not buy a vintage camera.", passive: "A vintage camera was not bought by her." },
    { tense: "Past", type: "Interrogative", active: "Did the manager approve the budget?", passive: "Was the budget approved by the manager?" },
    { tense: "Past", type: "Interrogative", active: "Did the team win the championship match?", passive: "Was the championship match won by the team." }
];

// Variables de estado de la aplicación
let currentExercises = [];
let currentIndex = 0;
let score = 0;
const TOTAL_QUESTIONS = 10; // Cantidad de ejercicios por sesión

// Elementos del DOM
const tagTense = document.getElementById("tag-tense");
const tagType = document.getElementById("tag-type");
const activeSentence = document.getElementById("active-sentence");
const userAnswer = document.getElementById("user-answer");
const btnCheck = document.getElementById("btn-check");
const btnNext = document.getElementById("btn-next");
const btnRestart = document.getElementById("btn-restart");
const feedback = document.getElementById("feedback");
const feedbackText = document.getElementById("feedback-text");
const correctAnswerDisplay = document.getElementById("correct-answer-display");
const questionCounter = document.getElementById("question-counter");
const progressBar = document.getElementById("progress-bar");

// Inicializar juego mezclando el pool de preguntas de forma aleatoria
function initQuiz() {
    // Barajar ejercicios
    const shuffled = [...exercisesPool].sort(() => 0.5 - Math.random());
    // Seleccionar el set para esta ronda
    currentExercises = shuffled.slice(0, TOTAL_QUESTIONS);
    currentIndex = 0;
    score = 0;
    
    btnRestart.classList.add("hidden");
    userAnswer.disabled = false;
    userAnswer.value = "";
    
    showExercise();
}

function showExercise() {
    feedback.classList.add("hidden");
    btnNext.classList.add("hidden");
    btnCheck.classList.remove("hidden");
    userAnswer.disabled = false;
    userAnswer.value = "";
    userAnswer.focus();

    // Actualizar metadata visual
    questionCounter.innerText = `Pregunta ${currentIndex + 1} de ${TOTAL_QUESTIONS}`;
    progressBar.style.width = `${((currentIndex + 1) / TOTAL_QUESTIONS) * 100}%`;

    const current = currentExercises[currentIndex];
    tagTense.innerText = current.tense;
    tagType.innerText = current.type;
    activeSentence.innerText = `"${current.active}"`;
}

function checkAnswer() {
    const input = userAnswer.value.trim().toLowerCase().replace(/[.'"?]/g, "");
    const correct = currentExercises[currentIndex].passive.trim().toLowerCase().replace(/[.'"?]/g, "");

    feedback.classList.remove("hidden", "correct", "incorrect");
    userAnswer.disabled = true;
    btnCheck.classList.add("hidden");

    if (input === correct) {
        feedback.classList.add("correct");
        feedbackText.innerText = "🎉 ¡Excelente! Tu respuesta es correcta.";
        correctAnswerDisplay.classList.add("hidden");
        score++;
    } else {
        feedback.classList.add("incorrect");
        feedbackText.innerText = "❌ Incorrecto. Revisa la estructura gramatical.";
        correctAnswerDisplay.classList.remove("hidden");
        correctAnswerDisplay.innerHTML = `<strong>Respuesta correcta:</strong> ${currentExercises[currentIndex].passive}`;
    }

    // Gestionar fin del set o avance
    if (currentIndex < TOTAL_QUESTIONS - 1) {
        btnNext.classList.remove("hidden");
    } else {
        endQuiz();
    }
}

function endQuiz() {
    questionCounter.innerText = "Práctica Terminada";
    activeSentence.innerText = `Lograste un puntaje de ${score} de ${TOTAL_QUESTIONS} posibles.`;
    
    // Ocultar zonas de input
    tagTense.innerText = "Fin";
    tagType.innerText = "Score";
    feedback.classList.add("hidden");
    btnRestart.classList.remove("hidden");
}

// Listeners de eventos
btnCheck.addEventListener("click", () => {
    if (userAnswer.value.trim() !== "") checkAnswer();
});

userAnswer.addEventListener("keyup", (e) => {
    if (e.key === "Enter" && !userAnswer.disabled && userAnswer.value.trim() !== "") {
        checkAnswer();
    }
});

btnNext.addEventListener("click", () => {
    currentIndex++;
    showExercise();
});

btnRestart.addEventListener("click", initQuiz);

// Arrancar al cargar la página
window.onload = initQuiz;