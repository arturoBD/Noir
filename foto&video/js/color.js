const floatingButton = document.getElementById('floating-button');
const tooltip = document.querySelector('.tooltip');
const seccionDos = document.getElementById('seccionDos');
const colors = ['#1e88e5', '#5ca4a9', '#ff6b6b', '#3b6064'];

let slideIndex = 0;
let autoSlideInterval;

// Animaciones
const animations = ['animate__slideInDown', 'animate__slideOutUp'];
let current = 0;

// Alternar animaciones
floatingButton.addEventListener('animationend', () => {
  floatingButton.classList.remove(animations[current]);
  current = (current + 1) % animations.length;
  floatingButton.classList.add(animations[current]);
});

// Hacer animación más lenta
floatingButton.classList.add('animate__slower');

// Mostrar color dinámico
function showSlides(n) {
  if (n >= colors.length) slideIndex = 0;
  if (n < 0) slideIndex = colors.length - 1;

  const newColor = colors[slideIndex];
  floatingButton.style.transition = "background-color 0.8s ease";
  floatingButton.style.backgroundColor = newColor;

   // Tooltip (incluye ::before)
  tooltip.style.setProperty('--tooltip-bg', newColor);
}

// Avanzar colores automáticamente
function autoSlides() {
  slideIndex++;
  showSlides(slideIndex);
}

showSlides(slideIndex);
autoSlideInterval = setInterval(autoSlides, 7000);



floatingButton.addEventListener('click', () => {
  seccionDos.scrollIntoView({ behavior: 'smooth' });
});
