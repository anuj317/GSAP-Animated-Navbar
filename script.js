
var menu = document.querySelector("#nav i");
var close = document.querySelector("#full i");

// Create GSAP Timeline
var tl = gsap.timeline();

// Menu animation
tl.to("#full", {
    right: 0,
    duration: 0.8,
    ease: "power2.out"
});

// Menu items animation
tl.from("#full h4", {
    x: 100,
    opacity: 0,
    duration: 0.5,
    stagger: 0.2
});

// Close icon animation
tl.from("#full i", {
    opacity: 0,
    scale: 0,
    duration: 0.3
});

// Initially pause timeline
tl.pause();

// Open menu
menu.addEventListener("click", function () {
    tl.play();
});

// Close menu
close.addEventListener("click", function () {
    tl.reverse();
});
