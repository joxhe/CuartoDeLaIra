// Inicializar AOS
AOS.init({
  duration: 700,
  easing: 'ease-out-quad',
  once: true,
  offset: 60
});

// Navbar: cambia de color al hacer scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 40
    ? 'rgba(10,10,10,0.97)'
    : 'rgba(18,18,18,0.85)';
});

// Burger menu para móviles
const burger    = document.getElementById('burger');
const navLinks  = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Cerrar menú al hacer clic en un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Formulario de contacto (demo)
function handleSubmit(e) {
  e.preventDefault();
  e.target.style.display = 'none';
  document.getElementById('form-success').style.display = 'block';
}

// Smooth scroll para todos los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Datos de los cuartos
const rooms = [
  {
    title: "Cuarto de Ira",
    tag: "Descarga física",
    image: "./assets/ira.png",
    desc: "Un espacio diseñado para liberar la rabia y la frustración acumulada de forma segura y controlada. Destruye objetos especialmente preparados mientras recibes acompañamiento.",
    benefits: [
      "Liberación inmediata de tensión muscular",
      "Reducción de cortisol (hormona del estrés)",
      "Descarga emocional sin dañar a otros",
      "Sensación de alivio y claridad mental"
    ]
  },
  {
    title: "Cuarto de Estrés",
    tag: "Descompresión lúdica",
    image: "./assets/estres.png",
    desc: "Actividades dinámicas y lúdicas diseñadas para desactivar la respuesta de estrés crónico. Ideal para profesionales y estudiantes que necesitan desconectar de forma activa.",
    benefits: [
      "Actividades físicas controladas",
      "Juegos y dinámicas antiestrés",
      "Mejora del estado de ánimo",
      "Técnicas rápidas de regulación emocional"
    ]
  },
  {
    title: "Cuarto de Relajación",
    tag: "Inmersión sensorial",
    image: "./assets/relax.png",
    desc: "Un ambiente multisensorial con meditación guiada, sonidos de baja frecuencia, iluminación cálida y tecnología háptica para activar la respuesta parasimpática del cuerpo.",
    benefits: [
      "Reducción profunda de la ansiedad",
      "Mejora de la calidad del sueño",
      "Activación del sistema nervioso parasimpático",
      "Sensación de paz y reconexión"
    ]
  },
  {
    title: "Cuarto de Estimulación",
    tag: "Activación cognitiva",
    image: "./assets/estimulacion.png",
    desc: "Un espacio diseñado para despertar los sentidos y activar el cerebro a través de desafíos sensoriales, luz, sonido y ejercicios cognitivos. Ideal cuando necesitás energía, enfoque y creatividad.",
    benefits: [
      "Estimulación multisensorial con luz, sonido y texturas",
      "Ejercicios cognitivos de atención y memoria",
      "Activación del estado de flow y concentración",
      "Ideal para bloqueos creativos o fatiga mental"
    ]
  }
];

// Función para abrir el modal
function openModal(index) {
  const room = rooms[index];
  
  document.getElementById('modalImage').src = room.image;
  document.getElementById('modalTag').textContent = room.tag;
  document.getElementById('modalTitle').textContent = room.title;
  document.getElementById('modalDesc').textContent = room.desc;
  
  // Limpiar y agregar beneficios
  const benefitsList = document.getElementById('modalBenefits');
  benefitsList.innerHTML = '';
  room.benefits.forEach(benefit => {
    const li = document.createElement('li');
    li.textContent = benefit;
    benefitsList.appendChild(li);
  });
  
  document.getElementById('roomModal').style.display = 'block';
  document.body.style.overflow = 'hidden'; // Evita scroll en background
}

// Cerrar modal
function closeModal() {
  document.getElementById('roomModal').style.display = 'none';
  document.body.style.overflow = 'visible';
}

// Cerrar modal al hacer clic fuera
document.getElementById('roomModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Función temporal para el botón de reservar
function goToTest() {
  closeModal();
  alert("¡Excelente elección! Próximamente podrás hacer tu test emocional aquí.");
  // Aquí más adelante redirigirás al formulario/test
}