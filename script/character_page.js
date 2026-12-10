const index = document.getElementById("index").innerHTML;

const character_grid_container = document.getElementById("character_grid_container");

const character_menu_open = document.getElementById("character_menu_button");
const character_menu = document.getElementById("character_menu");

character_menu.style.visibility = "hidden";
// !! Variable auf englisch
const aktueller_charakter = character_info_german[index]; 

let image_path = aktueller_charakter.image_path;


function showCharacterGridContainer()
{
    character_grid_container.innerHTML = `
    <div class="character_description_text" id="character_container"> 
    <h1 id="title_name"></h1>
    <div id="character_description">
    </div>
    </div>
    
    <div class="character_box">
    <div class="character_name" id="card_name">
    
    </div>
    <div class="character_image border_bottom">
    <img src= ${image_path}>
    </div>
    
    <div class="features border_bottom">
    <div id="skills_tag">
    
    </div>
    <div id="skills">
    </div>
    </div>
    <div class="features light_pink border_bottom">
    <div id="first_appear_tag">
    </div>
    <div id="first_appear">
    </div>
    </div>
    <div class="features border_bottom_round">
    <div id="last_appear_tag">
    </div>
    <div id="last_appear">
    </div>
    </div>
    </div>
    `;
}

showCharacterGridContainer();

const title_name = document.getElementById("title_name");
const card_name = document.getElementById("card_name");


const description = document.getElementById("character_description");

const skills_tag = document.getElementById("skills_tag");
const skills = document.getElementById("skills");

const first_appear_tag = document.getElementById("first_appear_tag");
const first_appear = document.getElementById("first_appear");

const last_appear_tag = document.getElementById("last_appear_tag")
const last_appear = document.getElementById("last_appear");

const container = document.getElementById("character_container");


function putInTextGerman() 
{

    if (aktueller_charakter.type == "playable")
    {
        title_name.append("⭐ " + aktueller_charakter.name);
    } 
    else if (aktueller_charakter.type == "common_enemy")
    {
        title_name.append("⚡ " + aktueller_charakter.name);
    } 
    else if (aktueller_charakter.type == "boss")
    {
        title_name.append("🔥 " + aktueller_charakter.name);
    }

    console.log(aktueller_charakter.name);

    description.innerHTML = aktueller_charakter.description;
    card_name.innerHTML = aktueller_charakter.name;

    skills_tag.innerHTML = `<b>Fähigkeiten</b>`;
    skills.innerHTML = aktueller_charakter.skills;

    first_appear_tag.innerHTML = `<b>Erster Auftritt</b>`;
    first_appear.innerHTML = aktueller_charakter.first_appear;

    last_appear_tag.innerHTML = `<b>Letzter Auftritt</b>`;
    last_appear.innerHTML = aktueller_charakter.last_appear;


    console.log(index);
}

putInTextGerman();

character_menu_open.addEventListener("click", function()
{
    console.log("Character menu opened");
    showCharacterMenu();
});

function showCharacterMenu()
{
    if(character_menu.style.visibility == "hidden")
    {                
        character_menu.style.visibility = "visible";
    }

    character_menu.innerHTML = `
    <div id="character_menu_close">▲ Charakter Menü ⭐</div>
    <hr id="blue" style="margin:0;">
    <div id="menu_content_background">
        <div id="playable_menu">
            <div id="playable_menu_title" class="menu_title">▼ Spielbare Charaktere</div>
        </div>
        <div id="common_menu">
            <div id="common_menu_title" class="menu_title">▼ Gewöhnliche Feinde</div>
        </div>
        <div id="boss_menu">
            <div id="boss_menu_title" class="menu_title">▼ Bosse</div>
        </div>
    </div>
    `;

    const character_menu_close = document.getElementById("character_menu_close");

    character_menu_close.addEventListener("click", function()
    {
        character_menu.style.visibility = "hidden";
    });

    const playable_menu = document.getElementById("playable_menu");
    const common_menu = document.getElementById("common_menu");
    const boss_menu = document.getElementById("boss_menu");

    const playable_menu_title = document.getElementById("playable_menu_title");
    const common_menu_title = document.getElementById("common_menu_title");
    const boss_menu_title = document.getElementById("boss_menu_title");



    for (const character of character_info_german)
    {
        if (character.type == "playable")
        {
            console.log("playable");
            let new_character = document.createElement("a");
            new_character.href = character.page_link;
            new_character.textContent =  "🔹  " + character.name;
            new_character.classList.add("menu_characters");
            new_character.classList.add("playable");
            new_character.style.display = "none";
            playable_menu.append(new_character);
        }
        else if (character.type == "common_enemy")
        {
            console.log("common");
            let new_character = document.createElement("a");
            new_character.href = character.page_link;
            new_character.textContent = "🔹  " + character.name;
            new_character.classList.add("menu_characters");
            new_character.classList.add("common");
            new_character.style.display = "none";
            common_menu.append(new_character);
        }
        else if (character.type == "boss")
        {
            console.log("boss");
            let new_character = document.createElement("a");
            new_character.href = character.page_link;
            new_character.textContent = "🔹  " + character.name;
            new_character.classList.add("menu_characters");
            new_character.classList.add("boss");
            new_character.style.display = "none";
            boss_menu.append(new_character);
        }
    }
    

    playable_menu.addEventListener("click", function()
    {
        const character = document.querySelectorAll('.playable');
        for (const char of character)
        {
            // Zuklappen
            if (char.style.display == "block")
            {
                playable_menu_title.textContent = "▼ Spielbare Charaktere"; 
                char.style.display = "none";                
            }
            // Aufklappen
            else
            {
                playable_menu_title.textContent = "▲ Spielbare Charaktere";
                char.style.display = "block";
            }
        }
    });

    common_menu.addEventListener("click", function()
    {
        const character = document.querySelectorAll('.common');
        for (const char of character)
        {
            // Zuklappen
            if (char.style.display == "block")
            {
                common_menu_title.textContent = "▼ Gewöhnliche Feinde"; 
                char.style.display = "none";                
            }
            // Aufklappen
            else
            {
                common_menu_title.textContent = "▲ Gewöhnliche Feinde";
                char.style.display = "block";
            }
        }
    });

    boss_menu.addEventListener("click", function()
    {
        const character = document.querySelectorAll('.boss');
        for (const char of character)
        {
            // Zuklappen
            if (char.style.display == "block")
            {
                boss_menu_title.textContent = "▼ Bosse"; 
                char.style.display = "none";                
            }
            // Aufklappen
            else
            {
                boss_menu_title.textContent = "▲ Bosse";
                char.style.display = "block";
            }
        }
    });
}