// 1. Efecto de Paralaje Suave en el Hero
window.addEventListener('scroll', () => {
  const scroll = window.pageYOffset;
  const heroBg = document.querySelector('.hero-overlay-bg');
  if (heroBg) {
      // Mueve el fondo más lento que el contenido
      heroBg.style.transform = `translateY(${scroll * 0.5}px)`;
  }
});

// 2. Cambio de estilo de la Navbar al bajar
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 80) {
      nav.classList.add('scrolled');
  } else {
      nav.classList.remove('scrolled');
  }
});

// 3. Animación de "Aparición" (Fade In) para secciones
const observerOptions = {
  threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
      if (entry.isIntersecting) {
          entry.target.classList.add('visible');
      }
  });
}, observerOptions);

// Aplicar animación a las tarjetas y secciones
document.querySelectorAll('.service-card, .about-info, .contact-box').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  
  // Crear una clase en JS para activarla
  const reveal = () => {
      if (el.getBoundingClientRect().top < window.innerHeight - 100) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
      }
  };
  
  window.addEventListener('scroll', reveal);
  reveal(); // Ejecutar una vez al cargar
});