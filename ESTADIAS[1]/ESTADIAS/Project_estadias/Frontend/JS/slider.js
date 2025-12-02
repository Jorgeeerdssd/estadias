// ===== Slider =====
let slideIndex = 0;
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");

function showSlide(index){
  if(index >= slides.length) slideIndex = 0;
  if(index < 0) slideIndex = slides.length-1;

  slides.forEach((slide,i)=>{
    slide.classList.remove("active");
    dots[i].classList.remove("active");
  });

  slides[slideIndex].classList.add("active");
  dots[slideIndex].classList.add("active");
}

function moveSlide(step){
  slideIndex += step;
  showSlide(slideIndex);
}

function currentSlide(n){
  slideIndex = n;
  showSlide(slideIndex);
}

// Auto slide cada 5 segundos
setInterval(()=> moveSlide(1),5000);
showSlide(slideIndex);

// ===== Animación scroll =====
const animated = document.querySelectorAll(".animate-fade, .animate-up");
function revealOnScroll() {
  animated.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===== Sidebar =====
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}
