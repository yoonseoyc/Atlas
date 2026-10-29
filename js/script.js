"use strict";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
navLinks.classList.remove("is-open");

menuToggle.setAttribute("aria-expanded", "false");
menuToggle.setAttribute("aria-label", "Open navigation menu");

menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
const isOpen = navLinks.classList.toggle("is-open");

menuToggle.setAttribute("aria-expanded", String(isOpen));

menuToggle.setAttribute(
"aria-label",
isOpen ? "Close navigation menu" : "Open navigation menu"
);

menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
if (window.innerWidth > 640) {
closeMenu();
}
});

/* */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();

/* */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
"(prefers-reduced-motion: reduce)"
).matches;

if (
"IntersectionObserver" in window &&
!prefersReducedMotion
) {
const observer = new IntersectionObserver(
(entries, currentObserver) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("is-visible");

currentObserver.unobserve(entry.target);
}
});
},
{
threshold: 0.12,
rootMargin: "0px 0px -35px 0px"
}
);

revealElements.forEach((element) => {
observer.observe(element);
});
} else {
revealElements.forEach((element) => {
element.classList.add("is-visible");
});
}
