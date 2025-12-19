const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const animatedItems = document.querySelectorAll(".fade-up");

/* Active navigation + animations */
function handleScroll() {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 160;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });

  animatedItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < window.innerHeight - 120) {
      item.classList.add("show");
    }
  });
}

/* Smooth reveal on load */
window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);

/* Subtle parallax effect */
window.addEventListener("mousemove", e => {
  const x = (window.innerWidth / 2 - e.pageX) / 40;
  const y = (window.innerHeight / 2 - e.pageY) / 40;

  document.querySelector("#home h2").style.transform =
    `translate(${x}px, ${y}px)`;
});
