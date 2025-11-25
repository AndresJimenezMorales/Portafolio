// Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const nav = document.getElementById("nav")
const navLinks = document.querySelectorAll(".nav-link")

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  nav.querySelector(".nav-list").classList.toggle("active")
})

// Close menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active")
    nav.querySelector(".nav-list").classList.remove("active")
  })
})

// Header Scroll Effect
const header = document.getElementById("header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(".scroll-reveal")

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top
    const elementVisible = 150

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("revealed")
    }
  })
}

window.addEventListener("scroll", revealOnScroll)
revealOnScroll() // Initial check

// Skill Bars Animation
const skillBars = document.querySelectorAll(".skill-progress")

const animateSkillBars = () => {
  skillBars.forEach((bar) => {
    const barTop = bar.getBoundingClientRect().top

    if (barTop < window.innerHeight - 100) {
      const progress = bar.getAttribute("data-progress")
      bar.style.width = progress + "%"
    }
  })
}

window.addEventListener("scroll", animateSkillBars)
animateSkillBars() // Initial check

// Contact Form
const contactForm = document.getElementById("form")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Obtener el botón de envío
  const submitBtn = contactForm.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent

  // Mostrar estado de envío
  submitBtn.textContent = "Enviando..."
  submitBtn.disabled = true

  // Obtener datos del formulario
  const formData = new FormData(contactForm)

  // IMPORTANTE: Reemplaza esta URL con la URL de tu Google Apps Script Web App
  const scriptURL = (window.CONFIG && window.CONFIG.SCRIPT_URL) || '';

  if (!scriptURL) {
    console.error('Falta configurar la URL de Google Apps Script en config.js.');
    alert('No se pudo enviar el formulario: falta configuración del endpoint.');
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    return;
  }

  // Enviar datos a Google Sheets
  fetch(scriptURL, {
  method: "POST",
  body: formData // NO headers, NO JSON → evita CORS
})
  .then(res => res.json())
  .then(data => {
    console.log("[OK] Enviado a Google Sheets", data);
    alert("¡Gracias por tu mensaje!");
    contactForm.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  })
  .catch(error => {
    console.error("Error:", error);
    alert("Hubo un error al enviar el mensaje.");
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  });
})

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()

    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = header.offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Add animation delay to elements
const animatedElements = document.querySelectorAll(".fade-in")
animatedElements.forEach((element, index) => {
  element.style.animationDelay = `${index * 0.1}s`
})

// Console message
console.log("%c¡Hola! 👋", "font-size: 20px; color: #8B2635; font-weight: bold;")
console.log("%c¿Te gusta mi portafolio? ¡Contáctame!", "font-size: 14px; color: #424242;")
