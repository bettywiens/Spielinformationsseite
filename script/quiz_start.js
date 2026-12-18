const quiz_starten_button = document.getElementById("quiz_starten");
const leaderboard_names = document.getElementById("leaderboard_names");
const leaderboard_scores = document.getElementById("leaderboard_scores");



quiz_starten_button.addEventListener("click", function()
{
    getUserInput();
});


// localStorage.clear();
function getUserInput()
{
    let userInput = document.getElementById("name").value;  

    if (userInput == "")
    {
        userInput = "player";
    }

    window.location.href = "/html/quiz.html";

    localStorage.setItem("player_name", userInput);
}

function fillLeaderboard()
{
    let counter = 1;
    let list = localStorage.getItem("leaderboard_list_new");
    let loaded_list = list ? JSON.parse(list) : [];
    let sorted_list = loaded_list.sort((a, b) => b.score - a.score); // score sortieren absteigend


    for (let items of sorted_list)
    {
        const new_name = document.createElement("div");
        new_name.textContent = items.name;
        new_name.classList.add("leaderboard_items");
        if (counter % 2 == 0)
        {
            new_name.classList.add("grey_background");
        }
        leaderboard_names.append(new_name);

        const new_score = document.createElement("div");
        new_score.textContent = items.score + " %";
        new_score.classList.add("leaderboard_items");
        if (counter % 2 == 0)
        {
            new_score.classList.add("grey_background");
        }
        leaderboard_scores.append(new_score);
        counter++;
    }
}

fillLeaderboard();

