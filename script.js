// 1. Loader Logic
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("fade-out");
  }, 1500);
});

// 2. Typing Animation Logic
const text = "Piterrrr!";
const typingElement = document.getElementById("typing");
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typingElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

// Start typing after loader is almost done
setTimeout(typeEffect, 1800);

// 3. Scroll Reveal Logic
const reveals = document.querySelectorAll(".reveal");

function handleScroll() {
  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll);

// 4. Parallax Hero Image Logic
const parallaxImg = document.getElementById("parallax");

window.addEventListener("scroll", () => {
  let offset = window.pageYOffset;
  // Bergerak lebih lambat dari scroll (0.4x)
  parallaxImg.style.transform = `translateY(${offset * 0.4}px) scale(1.1)`;
});

// Jalankan pengecekan scroll sekali saat load (biar section atas langsung muncul)
handleScroll();
