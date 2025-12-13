// script.js;
// alert("nice");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progresBar = document.getElementById("progress");
// console.log("startScreen:", startScreen);
// console.log("quizScreen:", quizScreen);
// console.log("resultScreen:", resultScreen);

// console.log("startButton:", startButton);
// console.log("questionText:", questionText);
// console.log("answerContainer:", answerContainer);

// console.log("currentQuestionSpan:", currentQuestionSpan);
// console.log("totalQuestionSpan:", totalQuestionSpan);

// console.log("scoreSpan:", scoreSpan);
// console.log("finalScoreSpan:", finalScoreSpan);
// console.log("maxScoreSpan:", maxScoreSpan);

// console.log("resultMessage:", resultMessage);
// console.log("restartButton:", restartButton);

// console.log("progressBar:", progresBar);

// question array
// const demo = {
//   question: "Which is not a programming language ?",
//   answers: [
//     { text: "Java", correct: false },
//     { text: "c", correct: false },
//     { text: "JS", correct: false },
//     { text: "HTML", correct: true },
//   ],
// };
// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

//Quiz state vars

let currentQuestionIndex = 0;
let score = 0;
//when we go to next question only when it should be enable
//else it will increase the score on the same question multiple times when going backword
let answerDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;

maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  //1. restart variables
  currentQuestionIndex = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  console.log(Array.from(answerContainer.children));
  console.log(answerContainer.children);

  answerDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progresBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  //below line will empty the answerContainer , make place for next question answers. without this current answer will stay and next answer option will be appended
  answerContainer.innerHTML = " ";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    //TODO: check later what does it mean
    //what is dataset ? It is a property of the button element that allows you to store custom data. data-correctanswer

    button.dataset.correctanswer = answer.correct;

    button.addEventListener("click", selectAnswer);
    answerContainer.appendChild(button);
  });
}
function selectAnswer(event) {
  if (answerDisabled) return; //this is previous question

  answerDisabled = true;
  const selelctedButton = event.target;
  const isCorrect = selelctedButton.dataset.correctanswer === "true";
  // answerContainer.children is HTMLCollection it give array of htmlelement like [button, button, button, button]
  // Array.from(answerContainer.children) convert the collection to array to iterate using loop
  Array.from(answerContainer.children).forEach((button) => {
    if (button.dataset.correctanswer === "true") button.classList.add("correct");
    else button.classList.add("incorrect");
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    //increase question index if already last then show result
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 500); //after 1000ms it udpate the index
}

function showResults() {
  //hide the quiz screen and show result screen
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;
  let resultMessageString;
  if (percentage === 100) {
    resultMessageString = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessageString = "Great Job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessageString = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessageString = "Not bad! Try again to improve!";
  } else {
    resultMessageString = "Keep studying! You'll get better";
  }
  resultMessage.textContent = resultMessageString;
}
function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
