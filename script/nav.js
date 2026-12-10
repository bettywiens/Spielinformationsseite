const sidemenu_container = document.getElementById("sidemenu");
const nav_container = document.getElementById("navigation");

function showSideMenu()
{
    console.log("Bin hier");
    sidemenu_container.innerHTML = 
    `<img id="close_sidemenu" src="/images/kirby/menu/kreuz.png">
        <div class="sidemenu_title">
            Seiten
        </div>
        <hr>
        <a href="/html/homepage.html" class="sidemenu_element">
            🏠 Home
        </a>
        <a href="/html/charaktere.html" class="sidemenu_element">
            🧍 Charaktere
        </a>
        <a href="/html/welten.html" class="sidemenu_element">
            🌎 Welten
        </a>
        <a href="/html/quiz_start.html" class="sidemenu_element">
            ❓ Quiz
        </a>
        <a href="/html/ueberDasSpiel.html" class="sidemenu_element" id="link">
            ⭐ Über das Spiel
        </a>
        <br>
        <br>
        <div class="sidemenu_title">
            Sonstiges
        </div>
        <hr>
        <a class="sidemenu_element">
            🖼️ Galerie
        </a>
        <a class="sidemenu_element">
            📝 Forum
        </a>
        <a class="sidemenu_element">
            📧 Kontakt
        </a>`;
}

function showNav()
{
    nav_container.innerHTML = `
    
        <img src="/images/kirby/menu/menu.png" class="menu" id="openSidemenu">

        <a href="/html/homepage.html">
            <img src="/images/kirby/menu/kirby.png" class="logo">
            <img src="/images/kirby/menu/titel.PNG" class="logo">
        </a>
        
        <nav>
            <input type="search" placeholder="🔎 Suchen">
            <a class="nav_element">
                <img src="/images/kirby/menu/three_dots.png">
            </a>
            <a class="nav_element">
                <img src="/images/kirby/menu/profile.png">
            </a>
            <a class="nav_element">
                <img src="/images/kirby/menu/Einstellungen.png">
            </a>
        </nav>
    `
}

showSideMenu();

showNav();