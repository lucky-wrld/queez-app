
// toTop
const toTop = document.querySelector(".to-top")

window.addEventListener("scroll", ()=> {
    if (window.scrollY > 100) {
        toTop.classList.add("active")
    }else {
        toTop.classList.remove("active")
    }
})


toTop.addEventListener("click", ()=>{
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    })
})

// header
const header = document.getElementById("header");

window.addEventListener("scroll", ()=>{
    if (window.scrollY > 100){
        header.classList.add("activeHeader")
    }else{
        header.classList.remove("activeHeader")
    }
})


// Quiz

const startQuiz = document.getElementById("start_quiz");
const quiz = document.getElementById("quiz-page");

startQuiz.addEventListener("click", () =>{
    quiz.style.display = "block";

    showQuestion()
});

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];

function showQuestion() {
    const questionContainer = document.getElementById("question-container");
    const answersContainer = document.getElementById("answers-container");
    const nextBtn = document.getElementById("next-btn");
    const backBtn = document.getElementById("back-btn");
    const submitBtn = document.getElementById("submit-btn");

    questionContainer.textContent = quizData[currentQuestionIndex].question;

    answersContainer.innerHTML = ""; // clears previous answer

    const questionName = `question-${currentQuestionIndex}`; // create a unique group name for our radio


    // Display possible answers as radio buttons
    quizData[currentQuestionIndex].answers.forEach((answer, index) => {
        const answerDiv = document.createElement("div");

        const radioInput = document.createElement("input");
        radioInput.type = "radio";
        radioInput.name = questionName; // Group radio buttons by question
        radioInput.value = answer.answer; // Store the answer text as value
        radioInput.dataset.correct = answer.isCorrect; // Store the correct/incorrect info on the radio button

        const label = document.createElement("label");
        label.textContent = answer.answer;

        // Append radio button and label to the div
        answerDiv.appendChild(radioInput);
        answerDiv.appendChild(label);

        // Add the answer div to the container
        answersContainer.appendChild(answerDiv);

        // If there's a selected answer for the current question, set the radio button as checked
        const selectedAnswer = selectedAnswers[currentQuestionIndex];
        if (selectedAnswer && selectedAnswer === answer.answer) {
            radioInput.checked = true;
        }
    });

    // Initially hide both Back and Submit buttons
    backBtn.style.display = "none";
    submitBtn.style.display = "none";
    nextBtn.disabled = true; 

    // Show buttons based on the question index
    if (currentQuestionIndex === 0) {
        nextBtn.style.display = "block"; // First question: Show only "Next Question"
    } else if (currentQuestionIndex === quizData.length - 1) {
        submitBtn.style.display = "block"; // Last question: Show "Submit" and "Back"
        backBtn.style.display = "block";
        nextBtn.style.display = "none"; // Hide Next button on the last question
    } else {
        backBtn.style.display = "block"; // Intermediate questions: Show "Back" and "Next"
        nextBtn.style.display = "block";
    }


     // Listen for changes on radio buttons and enable the "Next" or "Submit" button when an answer is selected
    const radioButtons = document.querySelectorAll(`input[name=${questionName}]`);
    radioButtons.forEach((radio) => {
        radio.addEventListener("change", () => {
            selectedAnswers[currentQuestionIndex] = radio.value; // Store selected answer
            checkAnswer(); // Check answer when a radio button is selected
            nextBtn.disabled = false; // Enable the "Next" button when an answer is selected

        // If it's the last question, enable the submit button
        if (currentQuestionIndex === quizData.length - 1) {
            submitBtn.disabled = false; // Enable Submit button when last question is answered
        }
        });
    });
}


// Function to check the selected answer
function checkAnswer() {
  const questionName = `question-${currentQuestionIndex}`;
  const selectedRadio = document.querySelector(
    `input[name=${questionName}]:checked`
  );

  if (!selectedRadio) return; // No answer selected, do nothing

  if (selectedRadio.dataset.correct === "true") {
    score++; // Check if it's correct
  };
}

// Handle Next Question
document.getElementById("next-btn").onclick = () => {
  currentQuestionIndex++;
  showQuestion();
};

// Handle Back Question
document.getElementById("back-btn").onclick = () => {
  currentQuestionIndex--;
  showQuestion();
};

// Handle Submit
document.getElementById("submit-btn").onclick = () => {
  showResults();
};

// Display Results
function showResults() {
  document.getElementById("quiz-page").innerHTML = `
    <div class="quiz" style="display: block;text-align: center">
        <div class="quiz-inner">
            <h2>Quiz Completed!</h2>
            <p style="margin: 10px 0 20px 0">Your score: ${score} / ${quizData.length}</p>
            <a href="index.html" class="btn">Go back to Home</a>
        </div>
    </div>
  `;
}