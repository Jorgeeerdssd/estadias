// Inicializar EmailJS
(function() {
  emailjs.init("YOUR_EMAILJS_USER_ID"); // reemplázalo por tu ID real
})();

// Mostrar sección de contacto al hacer clic
document.querySelectorAll("#btnContacto").forEach(btn => {
  btn.addEventListener("click", () => {
    const contacto = document.getElementById("contacto");
    contacto.classList.add("visible");
    contacto.scrollIntoView({ behavior: "smooth" });
  });
});

// Enviar correo
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  emailjs.sendForm("service_default", "template_default", this)
  .then(() => alert("✅ Solicitud enviada correctamente."))
  .catch(() => alert("❌ Error al enviar. Intenta nuevamente."));
});

// Slider automático y manual
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
let index = 0;

function showSlide(i) {
  index = (i + images.length) % images.length;
  slides.style.transform = `translateX(${-index * 100}%)`;
}

next.addEventListener("click", () => showSlide(index + 1));
prev.addEventListener("click", () => showSlide(index - 1));
setInterval(() => showSlide(index + 1), 4000);


// ====== MENÚ LATERAL ======
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const closeMenu = document.getElementById("closeMenu");

menuToggle.addEventListener("click", () => sidebar.classList.add("open"));
closeMenu.addEventListener("click", () => sidebar.classList.remove("open"));
