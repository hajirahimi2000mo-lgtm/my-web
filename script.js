/* Scroll Reveal */
const reveals = document.querySelectorAll(".reveal");

const reveal = () => {
    reveals.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 120) {
            el.classList.add("show");
        }
    });
};

window.addEventListener("scroll", reveal);
reveal();

/* Typing Effect */
const text = "Mohammad Haji Rahimi";
const typingEl = document.getElementById("typing");
let i = 0;

function type() {
    if (i < text.length) {
        typingEl.textContent += text.charAt(i);
        i++;
        setTimeout(type, 85);
    }
}

type();
