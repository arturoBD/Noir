let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const floatingButton = document.getElementById('floating-button');
let autoSlideInterval;

const colors = ['#1e88e5', '#5ca4a9', '#ff6b6b', '#3b6064'];




const animations = ['animate__slideInDown', 'animate__slideOutUp'];
let current = 0;


floatingButton.addEventListener('animationend', () => {
    // Quitar animación actual
    floatingButton.classList.remove(animations[current]);

    // Cambiar inmediatamente a la siguiente animación
    current = (current + 1) % animations.length; // alterna 0 -> 1 -> 0 -> 1...
    floatingButton.classList.add(animations[current]);
});

// Opcional: hacer más lenta cada animación
floatingButton.classList.add('animate__slower');







function showSlides(n) {
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    slides.forEach(slide => slide.style.display = 'none');
    dots.forEach(dot => {
        dot.classList.remove('active');
        dot.style.backgroundColor = '#bbb'; // Reset color

    });

    slides[slideIndex].style.display = 'block';
    dots[slideIndex].classList.add('active');

    // Aplicar color dinámico desde el array
    const newColor = colors[slideIndex % colors.length];
    dots[slideIndex].style.backgroundColor = newColor;
    floatingButton.style.backgroundColor = newColor; // Cambio de color del botón flotante
}

showSlides(slideIndex);



// Función para cambiar las diapositivas automáticamente
function autoSlides() {
    slideIndex++;
    showSlides(slideIndex);
}

// Intervalo para cambiar las diapositivas cada 7 segundos (7000 milisegundos)
autoSlideInterval = setInterval(autoSlides, 7000);

// Hacer que el slider sea interactivo con los controles manuales
document.querySelector('.prev').addEventListener('click', () => {
    showSlides(--slideIndex);
    resetAutoSlide();
});

document.querySelector('.next').addEventListener('click', () => {
    showSlides(++slideIndex);
    resetAutoSlide();
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlides(slideIndex = index);
        resetAutoSlide();
    });
});

// Reiniciar el intervalo cuando el usuario interactúa con el slider
function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(autoSlides, 9000);
}


//cambio de sección. 
/*
document.getElementById('floating-button').addEventListener('click', function () {
    document.getElementById('section2').scrollIntoView({ behavior: 'smooth' });
});
*/




// Manejar las teclas de navegación
window.addEventListener('keydown', function (event) {
    const section1 = document.getElementById('section1');
    const section2 = document.getElementById('section2');

    if (event.key === 'ArrowDown') {
        section2.scrollIntoView({ behavior: 'smooth' });
        event.preventDefault(); // Evitar el comportamiento por defecto
    } else if (event.key === 'ArrowUp') {
        section1.scrollIntoView({ behavior: 'smooth' });
        event.preventDefault(); // Evitar el comportamiento por defecto
    }
});



