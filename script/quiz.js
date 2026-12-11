let chosenAnswers = [];
let checkedQuestions = [];
let currentQuestionIndex = 0;
let correctAnswers = 0;
let falseAnswers = 0;
let counter = 0;
let currentQuestionString = "";
let chosenAnswer = "";
let answerChosen = null;
let isExplantion = false;
let answerButton;
let continueButton;
let backButton;
let rating_string;
let alerted = false;

const explanationContainer = document.getElementById("explanation");
const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answers");
const questionCounter = document.getElementById("question_counter");
const progressContainer = document.getElementById("progess_bar");
const progressElement = document.getElementById("progress_content");
const ergebnis_container = document.getElementById("quiz_result_container");
const personal_message = document.getElementById("personal_message");
const rating = document.getElementById("rating");
const answersList = [];
const answersChosenList = [];

continueButton = document.getElementById("continue_button");
backButton = document.getElementById("back_button");


// Zeichnet die Frage und jeweiligen Antwortmöglichkeiten:
function showQuestion()
{
    console.log(localStorage.getItem("player_name"));

    counter = 0;
    answerChosen = null;
    isExplantion = false;

    continueButton.disabled = true;

    explanationContainer.style.display = "none";

    if (currentQuestionIndex == quizfragenGerman.length - 1)
    {
        continueButton.textContent = "Quiz beenden";
    }
    else
    {
        continueButton.textContent = "Weiter";
    }

    questionCounter.innerHTML = `
        Frage: ${currentQuestionIndex + 1} / ${quizfragenGerman.length}
    `;

    backButton.style.display = currentQuestionIndex == 0 ? "none" : "block";

    const currentQuestion = quizfragenGerman[currentQuestionIndex];

    questionElement.innerHTML = "⭐ " + currentQuestion.question;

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

    answerButton = document.getElementById("answer_button");    

    answerButton.style.display = "block";

    answerButton.addEventListener("click", function()
    {
        if (answerChosen == null)
        {
            if (!alerted)
            {
                alert("Bitte wähle zuerst eine Antwort aus.");
                alerted = true;
            }
            // return;
        } 
        else
        {
            checkAnswer(); // TO DO
        }


    });  
    
    if (checkedQuestions[currentQuestionIndex] == true)
    {
        checkAnswer();
    }

}

// Überprüft die Auswahl des Benutzers und bewertet diese:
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
        rating_string = "Richtig: ";
        if (counter == 0)
        {
            answerButtons[answerChosen].prepend("✅ ");
            answersList.push({
                question: quizfragenGerman[currentQuestionIndex].question, 
                answer:quizfragenGerman[currentQuestionIndex].answer[answerChosen],
                correct_answer: quizfragenGerman[currentQuestionIndex].answer[quizfragenGerman[currentQuestionIndex].correctAnswer],
                judge:"richtig"
            });
            answersChosenList.push(answerChosen);
            counter++;
            console.log("Index " + answerChosen);
        }
        
    }
    else
    {
        answerButtons[answerChosen].classList.add("false");
        answerButtons[currentQuestion.correctAnswer].classList.add("correct");
        rating_string = "Falsch: ";    
        if (counter == 0)
        {
            answerButtons[currentQuestion.correctAnswer].prepend("👉 ");
            answerButtons[answerChosen].prepend("❌ ");
            answersList.push({
                question: quizfragenGerman[currentQuestionIndex].question, 
                answer:quizfragenGerman[currentQuestionIndex].answer[answerChosen],
                correct_answer: quizfragenGerman[currentQuestionIndex].answer[quizfragenGerman[currentQuestionIndex].correctAnswer],
                judge:"falsch"
            });
            answersChosenList.push(answerChosen);
            counter++;
            console.log("Index " + answerChosen);
        }    
            // falseAnswers++;
    }

    isExplantion = true;

    answerButton.style.display = "none";

    continueButton.disabled = false;

    checkedQuestions[currentQuestionIndex] = true;
    console.log(checkedQuestions[currentQuestionIndex]);

    // Erklärung muss eingefügt werden
    explanationContainer.style.display = "block";
    
    
    explanationContainer.innerHTML = `
    <b>💡 ${rating_string}</b> ${currentQuestion.explanation}
    `;

    console.log("\n");
    console.log(answersList.length);
    // console.log(quizfragenGerman[currentQuestionIndex].answer[answerChosen]);
    // console.log("\n");
    // console.log("Frage: " + answersList[currentQuestionIndex].question + "\nDeine Antwort: " + answersList[currentQuestionIndex].answer);
    // console.log("Richtige Antwort: " + answersList[currentQuestionIndex].correct_answer + "\nWar " + answersList[currentQuestionIndex].judge);
    //console.log(currentQuestionIndex);
}

continueButton.addEventListener("click", function() 
{
    if (currentQuestionIndex < quizfragenGerman.length - 1)
    {
        currentQuestionIndex++;    
        let width_filling = progressElement.offsetWidth;
        let width_container = progressContainer.offsetWidth;
        let width_filling_percent = (width_filling / width_container) * 100;

        let pixel_per_question = width_container / quizfragenGerman.length;
        let percent_per_question = (pixel_per_question / width_container) * 100;
        let amount_to_add = width_filling_percent + percent_per_question;
        // console.log(width);
        progressElement.style.width = amount_to_add + "%";
        explanationContainer.style.display = "none";
        showQuestion();
    }
    else
    {
        localStorage.setItem("correctAnswers", correctAnswers);
        localStorage.setItem("falseAnswers", falseAnswers)
        localStorage.setItem("numberQuestions", quizfragenGerman.length);

        // localStorage.setItem("answersList", JSON.stringify(asnwersList));
        localStorage.setItem("answersChosenList", JSON.stringify(answersChosenList));
        

        window.location.href = "/html/quiz_ergebnis.html";
        // Hier muss noch was fürs Ergebnis hin
    }
});

backButton.addEventListener("click", function()
{
    console.log("Zurück gedrückt");
    if (currentQuestionIndex > 0)
    {
        let width_filling = progressElement.offsetWidth;
        let width_container = progressContainer.offsetWidth;
        let width_filling_percent = (width_filling / width_container) * 100;

        let pixel_per_question = width_container / quizfragenGerman.length;
        let percent_per_question = (pixel_per_question / width_container) * 100;
        let amount_to_add = width_filling_percent - percent_per_question;

        progressElement.style.width = amount_to_add + "%";
        currentQuestionIndex--;                        
        showQuestion();
        checkAnswer();
    }
});

showQuestion();

