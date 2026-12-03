const worlds_container = document.getElementById("worlds_container");

for (const value of world_info_german)
{
    console.log(value.name);

    const new_div = document.createElement('div');


    new_div.innerHTML = `
            <div class="world_card" id=${value.id}>

                <div class="world_card_upper">

                    <img src=${value.image_path}>
                    <div class="description_container">
                        <div>

                            <h3>${value.name} - Level ${value.level}</h3>
                            <div class="attribute_container">
                                
                                    <p class="attribute_tag">Besonderheiten:</p>
                                    <p>${value.features}</p>
                                    <p class="attribute_tag">Erster Auftritt:</p> 
                                    <p>${value.first_appear}</p>
                                    <p class="attribute_tag">Letzter Auftritt:</p>                        
                                    <p>${value.last_appear}</p>
                                
                                    </div>
                                    <hr>


                        </div>
                        
                    </div>
                </div>
                
                <div id="world_description">
                    ${value.description}
                </div>                
            </div>
    `

    worlds_container.appendChild(new_div);
}