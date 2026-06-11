 function toggleMenu() {
        document.getElementById("navLinks").classList.toggle("active");
    }
    


let current = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const nextBtn = document.querySelector(".right");
const prevBtn = document.querySelector(".left");

/* SHOW SLIDE */
function showSlide(index){

    slides.forEach((slide)=>{
        slide.classList.remove("active");
    });

    dots.forEach((dot)=>{
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

/* NEXT SLIDE */
function nextSlide(){

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);

}

/* PREVIOUS SLIDE */
function prevSlide(){

    current--;

    if(current < 0){
        current = slides.length - 1;
    }

    showSlide(current);

}

/* BUTTON EVENTS */
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

/* DOT EVENTS */
dots.forEach((dot, index)=>{

    dot.addEventListener("click", ()=>{

        current = index;
        showSlide(current);

    });

});

/* AUTOMATIC SLIDER */
setInterval(()=>{

    nextSlide();

}, 3000);
