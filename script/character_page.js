const title_name = document.getElementById("title_name");
const card_name = document.getElementById("card_name");


const description = document.getElementById("character_description");
const skills = document.getElementById("skills");
const first_appear = document.getElementById("first_appear");
const last_appear = document.getElementById("last_appear");

const container = document.getElementById("character_container");

// const aktueller_charakter = character_info[];
// const title = document.getElementById("title");
const index = document.getElementById("index").innerHTML;



function putInText() 
{
    
    const aktueller_charakter = character_info[index];
    console.log(aktueller_charakter.name);
    title_name.append(aktueller_charakter.name);
    description.innerHTML = aktueller_charakter.description;
    card_name.innerHTML = aktueller_charakter.name;
    skills.innerHTML = aktueller_charakter.skills;
    first_appear.innerHTML = aktueller_charakter.first_appear;
    last_appear.innerHTML = aktueller_charakter.last_appear;

    console.log(index);
}

putInText();