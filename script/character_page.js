const index = document.getElementById("index").innerHTML;

const character_grid_container = document.getElementById("character_grid_container");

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