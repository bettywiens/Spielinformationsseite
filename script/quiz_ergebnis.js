const score = document.getElementById("score");
const personalMessage = document.getElementById("personal_message");
let searched_message = "";
let saved_to_leaderboard = false;

const amountCorrectAnswers = localStorage.getItem("correctAnswers");
const numberQuestions = localStorage.getItem("numberQuestions");
const amountFalseAnswers = numberQuestions - amountCorrectAnswers;
const correctPercentage = amountCorrectAnswers / numberQuestions * 100;

const quiz_content_container = document.getElementById("quiz_content_container");
const contentContainer = document.getElementById("quiz_content_container");
let counter_check = 0;



const xValues = ["Richtige Antworten", "Falsche Antworten"];
const yValues = [correctPercentage, 100-correctPercentage];
const barColors = [
  "pink",
  "lightgreen"
];

quiz_content_container.style.display = "none";


const ctx = document.getElementById('myChart');

new Chart(ctx, {
  type: "pie",
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: yValues
    }]
  },
  options: {
    plugins: {
      legend: {display:false},
      title: {
        display: false,
        text: amountCorrectAnswers + " / " + numberQuestions,
        font: {size:16}
      }
    }
  }
});

function showResult()
{    
    saved_to_leaderboard = false;

    switch(true)
    {
        case correctPercentage < 25:
            searched_message = personalMessagesGerman.find(m => m.score === "bad");
            break;
        case correctPercentage < 50:
            searched_message = personalMessagesGerman.find(m => m.score === "intermediate");
            break;
        case correctPercentage < 75:
            searched_message = personalMessagesGerman.find(m => m.score === "good");
            break;
        case correctPercentage < 100:
            searched_message = personalMessagesGerman.find(m => m.score === "very good");            
            break;
        case correctPercentage == 100:
            searched_message = personalMessagesGerman.find(m => m.score === "excellent");            
            break;
        }
            
            
            
        score.innerHTML = `
        <div class="quiz_data_right">
        <span class="blue"><b>✅ Richtige Antworten:</b>  ${amountCorrectAnswers}</span>
        <span class="blue"><b>❌ Falsche Antworten:</b>  ${amountFalseAnswers}</span>
        <button id="see_questions">Meine Antworten</button>
        <button id="save_to_leaderboard">🏅 Zum Leaderboard hinzufügen</button>
        </div>
        `;

        personalMessage.innerHTML = searched_message.message;
            
        const seeQuestionsButton = document.getElementById("see_questions");
        
        seeQuestionsButton.addEventListener("click", function()
        {

            if (quiz_content_container.style.display == "none")
            {
                console.log("sollte öffnen");
                quiz_content_container.style.display = "block";
            }
            else if (quiz_content_container.style.display == "block")
            {
                console.log("sollte schließen");
                quiz_content_container.style.display = "none";
            }
            // seeQuestionsButton.disabled = true;
        });

        const save_to_leaderboard = document.getElementById("save_to_leaderboard");
        
        save_to_leaderboard.addEventListener("click", function()
        {
            if (!saved_to_leaderboard)
            {

                console.log("Zum Leaderboard hinzugefügt");
                
                let player_name = localStorage.getItem("player_name");
                
                let list = JSON.parse(localStorage.getItem("leaderboard_list_new")) || [];    
                
                list.push({name: player_name, score: correctPercentage});
                
                localStorage.setItem("leaderboard_list_new", JSON.stringify(list));

                saved_to_leaderboard = true;
            }
        
        });
}




function showContent()
{   

    let counter = 0;
    

    for (const element of quizfragenGerman)
    {
        let list = localStorage.getItem("answersChosenList");
        let loaded = list ? JSON.parse(list) : [];        

        const currentQuestionContent = document.createElement("div");

        let player_correct;

        currentQuestionContent.id = "current_question_content";
        currentQuestionContent.textContent = "hello";

        document.getElementById("quiz_content_container").append(currentQuestionContent);

        currentQuestionContent.innerHTML = 
        `
        <div class="quiz_content_upper_row">
            <div>Frage: ${counter + 1} / ${quizfragenGerman.length}</div>
            <div id="quiz_content_points">Punkte: 1</div>
        </div>

        <div id="quiz_content_question">⭐ ${quizfragenGerman[counter].question}</div>

        <div class="quiz_content_main">
            <div id="quiz_content_answers_${counter}" class="answer_content_container"></div>
            <div class="content_explanation" id="quiz_content_explanation_${counter}" ></div>
        </div>
        `;               
        

        const correct_answer = element.answer[element.correctAnswer];
        const answer_player = element.answer[loaded[counter]];

        for (const answers of element.answer)
        {            
            

            const current_answer_container = document.getElementById("quiz_content_answers_" + counter)
            let current_answer = document.createElement("button");    
            current_answer.disabled = true; 
            current_answer.classList.add("quiz_content_answers");       

            if (answers == correct_answer)
            {
                current_answer.classList.add("correct"); // light green machen
                if (!(answer_player == correct_answer))
                {
                    current_answer.prepend("👉 ");
                }
            }
            
            if (answers == answer_player)
            {
                if (answer_player == correct_answer)
                {                                   
                    current_answer.prepend("✅ ");
                    current_answer.classList.add("correct");
                    player_correct = true;
                    
                } 
                else
                {
                    current_answer.prepend("❌ ");
                    current_answer.classList.add("false");                    
                    player_correct = false;
                }
            }
            
            current_answer.append(answers);        
            


            current_answer_container.append(current_answer);
        }
                
        const explanation_container = document.getElementById("quiz_content_explanation_" + counter);                        
        const explanation_text = document.createElement("div");
        const reaction_image = document.createElement("div");
        explanation_text.classList.add("explanation_text");
        reaction_image.classList.add("explanation_image");

        if (player_correct)
        {

            explanation_text.innerHTML = `<b id="judge">Diese Frage hattest du richtig!</b><br>${element.explanation}`;
            reaction_image.innerHTML = `<image src=/images/kirby/quiz_reactions/happy.png>`;
        }
        else
        {
            explanation_text.innerHTML = `<b id="judge">Diese Frage hattest du falsch 😔</b><br>${element.explanation}`;
            reaction_image.innerHTML = `<image src=/images/kirby/quiz_reactions/sad.png>`;
        }

        explanation_container.append(explanation_text);
        explanation_container.append(reaction_image);    
        
        counter++;

        
    }
}


showResult();
showContent();