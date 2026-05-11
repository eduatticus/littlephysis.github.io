// Access elements
let slideImages = document.querySelectorAll('.slides img');
let next = document.querySelector('.next');
let prev = document.querySelector('.prev');
let dots = document.querySelectorAll('.dot');

let counter = 0;
let deleteInterval;

// 🔁 Reset all images before showing the current one
function resetImages() {
    slideImages.forEach(img => {
        img.style.animation = '';
        img.style.display = 'none';
    });
}

// ✅ Show the image at the current counter
function showImage(index, direction) {
    resetImages();

    const animationIn = direction === 'next' ? 'next2' : 'prev2';
    slideImages[index].style.display = 'block';
    slideImages[index].style.animation = `${animationIn} 0.5s ease-in forwards`;
}

// 👉 Next Button
next.addEventListener('click', slideNext);
function slideNext() {
    const current = counter;
    counter = (counter + 1) % slideImages.length;
    resetImages();
    slideImages[current].style.animation = 'next1 0.5s ease-in forwards';
    showImage(counter, 'next');
    updateDots();
}

// 👈 Prev Button
prev.addEventListener('click', slidePrev);
function slidePrev() {
    const current = counter;
    counter = (counter - 1 + slideImages.length) % slideImages.length;
    resetImages();
    slideImages[current].style.animation = 'prev1 0.5s ease-in forwards';
    showImage(counter, 'prev');
    updateDots();
}

// 🔘 Dot Navigation
function switchImage(currentDot) {
    const target = parseInt(currentDot.getAttribute('attr'));
    if (target === counter) return;

    const direction = target > counter ? 'next' : 'prev';
    resetImages();
    slideImages[counter].style.animation = `${direction}1 0.5s ease-in forwards`;
    counter = target;
    showImage(counter, direction);
    updateDots();
}

// 🔁 Auto Slide
function autoSliding() {
    deleteInterval = setInterval(slideNext, 7000);
}
autoSliding();

// ⏸ Pause on hover
const container = document.querySelector('.slider-continer');
container.addEventListener('mouseover', () => clearInterval(deleteInterval));
container.addEventListener('mouseout', autoSliding);

// 🟢 Dot active state
function updateDots() {
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[counter]) dots[counter].classList.add('active');
}

// 🖱️ Attach click to dots
dots.forEach(dot => {
    dot.addEventListener('click', () => switchImage(dot));
});

// ▶️ Init
resetImages();
slideImages[0].style.display = 'block'; // show first image


// burger
document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector(".burger");
    const nav = document.querySelector("header nav");

    burger.addEventListener("click", () => {
        nav.classList.toggle("show");
    });
});



//doc cards 
function toggleInfo(button) {
    const extraInfo = button.nextElementSibling;
    if (extraInfo.style.display === "block") {
        extraInfo.style.display = "none";
        button.textContent = "Mostrar más";
    } else {
        extraInfo.style.display = "block";
        button.textContent = "Mostrar menos";
    }
}