const menu = document.querySelector(".menu");
const cross = document.querySelector(".close_icon");
var tl = gsap.timeline();
tl.pause();
tl.to(".full", {
  right: 0,
  duration: 0.5,
});

tl.from(".full ul li", {
  x: 150,
  duration: 0.5,
  stagger: 0.21,
  opacity: 0,
});

tl.from(".full .close_icon", {
  opacity: 0,
});

menu.addEventListener("click", () => {
  tl.play();
});
cross.addEventListener("click", () => {
  tl.reverse();
});
