window.addEventListener("scroll", () => {
  let elements = document.querySelectorAll("section");
  elements.forEach(el => {
    let position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

const style = document.createElement("style");
style.innerHTML = `
  section {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease-out;
  }
  section.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);