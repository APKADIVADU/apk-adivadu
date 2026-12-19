/* --- SLIDER LOGIC --- */
// We wrap this in an 'if' statement so it only runs on the Home page
if (document.querySelector('.slider-container')) {
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let slideInterval;

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        slideIndex = (n + slides.length) % slides.length;
        slides[slideIndex].classList.add('active');
        dots[slideIndex].classList.add('active');
    }

    function moveSlide(n) {
        showSlide(slideIndex + n);
        resetTimer();
    }

    function currentSlide(n) {
        showSlide(n - 1);
        resetTimer();
    }

    function startTimer() {
        slideInterval = setInterval(() => { moveSlide(1); }, 5000);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    // Initialize slider
    showSlide(0);
    startTimer();
}