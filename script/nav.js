fetch("/html/nav.html")
    .then((res) => res.text)
    .then((html) => {
        document.getElementById("nav_placeholder").innerHTML = html;
    });