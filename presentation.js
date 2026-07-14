/* ==========================================================
   PRESENTATION MODE JAVASCRIPT
   Slide Navigation • Progress Bar • Keyboard Support
========================================================== */

const slides = document.querySelectorAll(".slide");

const progressBar = document.getElementById("progressBar");

let currentSlide = 0;

let isScrolling = false;

/* ===========================
   SHOW SLIDE
=========================== */

function showSlide(index){

    if(index < 0) return;

    if(index >= slides.length) return;

    currentSlide = index;

    slides[currentSlide].scrollIntoView({

        behavior:"smooth",

        block:"start"

    });

    updateProgress();

}

/* ===========================
   NEXT
=========================== */

function nextSlide(){

    if(currentSlide < slides.length-1){

        showSlide(currentSlide+1);

    }

}

/* ===========================
   PREVIOUS
=========================== */

function previousSlide(){

    if(currentSlide>0){

        showSlide(currentSlide-1);

    }

}

/* ===========================
   UPDATE PROGRESS BAR
=========================== */

function updateProgress(){

    const percentage =

    ((currentSlide+1)/slides.length)*100;

    progressBar.style.width = percentage+"%";

}

/* ===========================
   DETECT CURRENT SECTION
=========================== */

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

currentSlide =

Array.from(slides).indexOf(entry.target);

updateProgress();

}

});

},

{

threshold:.55

}

);

slides.forEach(slide=>{

observer.observe(slide);

});

/* ===========================
   KEYBOARD NAVIGATION
=========================== */

document.addEventListener("keydown",(e)=>{

switch(e.key){

case"ArrowDown":

case"PageDown":

case" ":

e.preventDefault();

nextSlide();

break;

case"ArrowUp":

case"PageUp":

e.preventDefault();

previousSlide();

break;

case"Home":

showSlide(0);

break;

case"End":

showSlide(slides.length-1);

break;

}

});

/* ===========================
   MOUSE WHEEL
=========================== */

window.addEventListener("wheel",(e)=>{

if(isScrolling) return;

isScrolling = true;

setTimeout(()=>{

isScrolling=false;

},700);

if(e.deltaY>0){

nextSlide();

}

else{

previousSlide();

}

});

/* ===========================
   TOUCH SUPPORT
=========================== */

let touchStartY=0;

let touchEndY=0;

window.addEventListener("touchstart",(e)=>{

touchStartY=e.changedTouches[0].screenY;

});

window.addEventListener("touchend",(e)=>{

touchEndY=e.changedTouches[0].screenY;

handleSwipe();

});

function handleSwipe(){

if(touchStartY-touchEndY>80){

nextSlide();

}

if(touchEndY-touchStartY>80){

previousSlide();

}

}

/* ===========================
   BUTTONS
=========================== */

document.querySelectorAll(".next-slide").forEach(btn=>{

btn.addEventListener("click",()=>{

nextSlide();

});

});

/* ===========================
   FADE IN ON LOAD
=========================== */

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

updateProgress();

});

/* ===========================
   OPTIONAL:
   PRESS "P" TO TOGGLE PRESENTATION MODE
=========================== */

document.addEventListener("keydown",(e)=>{

if(e.key.toLowerCase()=="p"){

document.body.classList.toggle("presentation");

}

});

/* ===========================
   OPTIONAL:
   ESC RETURNS TO TOP
=========================== */

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

showSlide(0);

}

});

/* ===========================
   OPTIONAL:
   DOUBLE CLICK TO GO NEXT
=========================== */

document.addEventListener("dblclick",()=>{

nextSlide();

});

/* ===========================
   INITIALIZE
=========================== */

showSlide(0);