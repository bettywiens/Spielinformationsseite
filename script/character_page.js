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

const index = document.getElementById("index").innerHTML;



function putInTextGerman() 
{
    
    const aktueller_charakter = character_info_german[index];

    if (aktueller_charakter.type == "playable")
    {
        title_name.append("⭐ " + aktueller_charakter.name);

    } 
    else if (aktueller_charakter.type == "common_enemy")
    {
        title_name.append("⚡ " + aktueller_charakter.name);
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