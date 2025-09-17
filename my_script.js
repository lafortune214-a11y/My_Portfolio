var hamburgerBtn = document.querySelector(".hamburger");
var barre1 = document.querySelector("#barre-1");
var barre2 = document.querySelector("#barre-2");
var barre3 = document.querySelector("#barre-3");
var navLinks = document.querySelector(".nav-links");
var aboutTitle  = document.querySelector("#about-title");
var menuIsOpen = false;

var body = document.body;
var sunIcon = document.querySelector("#sun");
var moonIcon = document.querySelector("#moon");
// var darkMode = false;
var ligthMode = true;

function testHamburger() {
    // var navs = navLinks.style.display;
    if (menuIsOpen) {
        navLinks.style.display = "none";
        menuIsOpen = false;
        barre1.style.transform = "rotate(0deg)"
        barre2.style.display = "block"
        barre3.style.transform = "rotate(0deg)"
    } else {
        navLinks.style.display = "block";
        menuIsOpen = true;
        barre1.style.transform = "rotate(45deg) translateY(6px)"
        // barre1.style.transform = "translateY(15px)"
        barre2.style.display = "none"
        barre3.style.transform = "rotate(-45deg) translateY(-6px)"
        // barre3.style.transform = "translateY(-15px)"
    } 
}

function testAboutTitle(){
    aboutTitle.style.color = "blue";
}

function changeMode() {
    if(ligthMode){
        moonIcon.style.display = "block";
        sunIcon.style.display = "none";
        body.classList.add("dark-mode");
        ligthMode = false;
    }else{
        sunIcon.style.display = "block";
        moonIcon.style.display = "none";
        body.classList.remove("dark-mode");
        ligthMode = true;
    }
}