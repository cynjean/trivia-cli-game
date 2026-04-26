const questions = require("./questions");
const readline = require("readline"); 
//CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
// Game State Variables
let currentQuestionIndex = 0;
let score = 0;
// Timer
let timeUp = false;
let gameEnded = false;
function startTimer(durationInMs) {
  setTimeout(() => {
    timeUp = true;
    console.log("\nTime is up!");
    endGame();
  }, durationInMs);
}
// Starting the trivia game
function startGame() {
  console.log("Welcome to the Trivia Quiz!");
  console.log("You have 30 seconds to answer as many questions as possible.\n");

  // Start 30 Second timer
  startTimer(30000)

  askQuestion();
}
// Display questions
function askQuestion() {
    if(timeUp || gameEnded) return;
  // Stop when no questions left
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const current = questions[currentQuestionIndex];
// Ask user for input
  rl.question(`${current.question} `, (userAnswer) => {
    checkAnswer(userAnswer);
  });
}
// Check answers and Update the score
function checkAnswer(userAnswer) {
    if (!userAnswer.trim()) {
    console.log("No answer entered.");
    return askQuestion();
  }
    if(timeUp || gameEnded) return;
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (
    userAnswer.trim().toLowerCase() === correctAnswer.toLowerCase()
  ) {
    console.log("Correct!");
    score++;
  } else {
    console.log(`Wrong! Correct answer is: ${correctAnswer}`);
  }

  currentQuestionIndex++;
  askQuestion();
}
// End game and display final score 
function endGame() {
    if(gameEnded) return;
    gameEnded = true;

  console.log("\nGame Over.");
  console.log("Your score: " + score + "/" + questions.length);

  rl.close();
}
// Start the game
startGame();
