let currentQuestionIndex = 0;
let answerChosen = null;
let chosenAnswers = [];
let checkedQuestions = [];
let correctAnswers = 0;

let isExplantion = false;
let answerButton;
let continueButton;
let backButton;

const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answers");
continueButton = document.getElementById("continue_button");
backButton = document.getElementById("back_button");

function showQuestion()
{
    answerChosen = null;
    isExplantion = false;

    continueButton.disabled = true;

    if (currentQuestionIndex == quizfragenGerman.length - 1)
    {
        continueButton.textContent = "Quiz beenden";
    }
    else
    {
        continueButton.textContent = "Weiter";
    }

    backButton.style.display = currentQuestionIndex == 0 ? "none" : "block";

    const currentQuestion = quizfragenGerman[currentQuestionIndex];

    questionElement.innerHTML = currentQuestion.question;

    answerElement.innerHTML = "";

    // Für jede Antwortmöglichkeit einen Button machen
    currentQuestion.answer.forEach(function(answer, index)
    {
        const button = document.createElement("button");

        button.innerHTML = answer;

        button.classList.add("answer-button") // Klasse für Buttons hinzufügen

        if (chosenAnswers[currentQuestionIndex] == index)
        {
            button.classList.add("chosen");
            answerChosen = index;
        }

        button.addEventListener("click", function()
        {
            if (button.disabled)
            {
                return;
            }

            answerChosen = index;
            chosenAnswers[currentQuestionIndex] = index;

            const allButtons = answerElement.querySelectorAll(".answer-button");

            allButtons.forEach(function(button)
            {
               button.classList.remove("chosen"); 
            });

            button.classList.add("chosen");
        });

        answerElement.appendChild(button);
    });

    answerButton = document.createElement("button");

    answerButton.textContent = "Antwort prüfen";

    answerButton.style.display = "block";

    answerButton.addEventListener("click", function()
    {
        if (answerChosen == null)
        {
            alert("Bitte wähle zuerst eine Antwort aus.");
            return;
        }

        checkAnswer(); // TO DO
    });

    answerElement.appendChild(answerButton);

    if (checkedQuestions[currentQuestionIndex] == true)
    {
        checkAnswer();
    }
}

function checkAnswer()
{
    const currentQuestion = quizfragenGerman[currentQuestionIndex];

    const wasChecked = checkedQuestions[currentQuestionIndex] == true;

    if (!wasChecked && answerChosen == currentQuestion.correctAnswer)
    {
        correctAnswers++;
    }

    const answerButtons = answerElement.querySelectorAll(".answer-button");

    answerButtons.forEach(function(button)
    {
        button.disabled = true;
    });

    if (answerChosen == currentQuestion.correctAnswer)
    {
        answerButtons[answerChosen].classList.add("correct");
    }
    else
    {
        answerButtons[answerChosen].classList.add("false");
        answerButtons[currentQuestion.correctAnswer].classList.add("correct");
    }

    isExplantion = true;

    answerButton.style.display = "none";

    continueButton.disabled = false;

    checkedQuestions[currentQuestionIndex] = true;
}

showQuestion();

continueButton.addEventListener("click", function() 
{
    if (currentQuestionIndex < quizfragenGerman.length - 1)
    {
        currentQuestionIndex++;
        showQuestion();
    }
    else
    {
        localStorage.setItem("correctAnswers", correctAnswers);
        localStorage.setItem("numberQuestions", quizfragenGerman.length);

        // Hier muss noch was fürs Ergebnis hin
    }
});

backButton.addEventListener("click", function()
{
    if (currentQuestionIndex > 0)
    {
        aktuelleFrageIndex--;
        showQuestion();
    }
});