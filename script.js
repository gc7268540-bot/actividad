/* javascript para controlar la navegación de la presentación */
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');

function updateSlide() {
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    /* actualizar texto del contador */
    slideCounter.textContent = `Diapositiva ${currentSlide + 1} / ${totalSlides}`;

    /* actualizar estado de los botones */
    prevBtn.disabled = (currentSlide === 0);
    nextBtn.disabled = (currentSlide === totalSlides - 1);
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
    updateSlide();
}

/* navegación mediante teclado */
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight' || event.key === ' ') {
        if (currentSlide < totalSlides - 1) {
            changeSlide(1);
        }
    } else if (event.key === 'ArrowLeft') {
        if (currentSlide > 0) {
            changeSlide(-1);
        }
    }
});