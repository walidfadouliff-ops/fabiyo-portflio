const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navOverlay = document.getElementById('nav-overlay');

// Toggle menu
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.classList.toggle('active'); // animate bars
  navOverlay.classList.toggle('active');
});

// Close menu when clicking a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
    navOverlay.classList.remove('active');
  });
});

// Close menu when clicking overlay
navOverlay.addEventListener('click', () => {
  navLinks.classList.remove('active');
  menuToggle.classList.remove('active');
  navOverlay.classList.remove('active');
});

const text = "Fabiyo";
const typingElement = document.querySelector(".highlight");

let index = 0;
let isDeleting = false;

function typeEffect() {
    if (!isDeleting) {
        typingElement.textContent = text.substring(0, index + 1);
        index++;

        if (index > text.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typingElement.textContent = text.substring(0, index - 1);
        index--;

        if (index === 0) {
            isDeleting = false;
        }
    }

    setTimeout(typeEffect, isDeleting ? 100 : 200);
}

typeEffect();
