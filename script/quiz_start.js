const quiz_starten_button = document.getElementById("quiz_starten");


quiz_starten_button.addEventListener("click", function()
{
    getUserInput();
});



function getUserInput()
{
    let userInput = document.getElementById("name").value;

    console.log("User input: ", userInput);

    window.location.href = "/html/quiz.html";

    localStorage.setItem("player_name", userInput);
}

