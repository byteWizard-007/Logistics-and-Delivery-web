/* ==========================
   STICKY NAVBAR
========================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 10px 25px rgba(0,0,0,.08)";

    }else{

        navbar.style.boxShadow = "none";

    }

});

/* ==========================
   MOBILE MENU
========================== */

const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* ==========================
   TRACKING DEMO
========================== */

const trackBtn =
document.querySelector(".tracking-box button");

const trackInput =
document.querySelector(".tracking-box input");

if(trackBtn){

trackBtn.addEventListener("click", () => {

const trackingId =
trackInput.value.trim();

if(trackingId === ""){

alert(
"Please enter a Tracking ID"
);

}else{

alert(
`Tracking ID ${trackingId} found.\nCurrent Status: In Transit 🚚`
);

}

});

}

/* ==========================
   TESTIMONIAL SLIDER
========================== */

const testimonials =
document.querySelectorAll(".testimonial");

const nextBtn =
document.querySelector(".next-btn");

const prevBtn =
document.querySelector(".prev-btn");

let currentSlide = 0;

function showSlide(index){

testimonials.forEach(item => {

item.classList.remove("active");

});

testimonials[index].classList.add("active");

}

if(nextBtn){

nextBtn.addEventListener("click", () => {

currentSlide++;

if(currentSlide >= testimonials.length){

currentSlide = 0;

}

showSlide(currentSlide);

});

}

if(prevBtn){

prevBtn.addEventListener("click", () => {

currentSlide--;

if(currentSlide < 0){

currentSlide =
testimonials.length - 1;

}

showSlide(currentSlide);

});

}

/* AUTO SLIDER */

setInterval(() => {

if(testimonials.length > 0){

currentSlide++;

if(currentSlide >= testimonials.length){

currentSlide = 0;

}

showSlide(currentSlide);

}

},5000);

/* ==========================
   CONTACT FORM
========================== */

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

contactForm.addEventListener(
"submit",
function(e){

e.preventDefault();

alert(
"Message Sent Successfully ✅"
);

contactForm.reset();

});

}

/* ==========================
   SMOOTH SCROLL
========================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

anchor.addEventListener(
"click",
function(e){

e.preventDefault();

const target =
document.querySelector(
this.getAttribute("href")
);

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

/* ==========================
   SCROLL REVEAL
========================== */

const revealElements =
document.querySelectorAll(
".service-card,.dashboard-card,.driver-card,.analytics-card,.status-card"
);

function reveal(){

revealElements.forEach(item => {

const windowHeight =
window.innerHeight;

const itemTop =
item.getBoundingClientRect().top;

if(itemTop < windowHeight - 100){

item.style.opacity = "1";
item.style.transform =
"translateY(0)";

}

});

}

revealElements.forEach(item => {

item.style.opacity = "0";
item.style.transform =
"translateY(40px)";
item.style.transition =
".7s ease";

});

window.addEventListener("scroll", reveal);

reveal();

/* ==========================
   ACTIVE NAVIGATION
========================== */

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop =
section.offsetTop - 150;

const sectionHeight =
section.clientHeight;

if(
pageYOffset >= sectionTop
&&
pageYOffset <
sectionTop + sectionHeight
){

current =
section.getAttribute("id");

}

});

navItems.forEach(link => {

link.classList.remove("active");

if(
link.getAttribute("href")
===
"#" + current
){

link.classList.add("active");

}

});

});

/* ==========================
   DASHBOARD COUNTER EFFECT
========================== */

const dashboardNumbers =
document.querySelectorAll(
".dashboard-card h1"
);

dashboardNumbers.forEach(card => {

card.style.transition =
".5s ease";

card.addEventListener(
"mouseenter",
() => {

card.style.transform =
"scale(1.1)";

});

card.addEventListener(
"mouseleave",
() => {

card.style.transform =
"scale(1)";

});

});

/* ==========================
   CONSOLE MESSAGE
========================== */

console.log(
"🚚 FleetFlow Logistics Loaded Successfully"
);