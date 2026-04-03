document.querySelectorAll(".navbar li").forEach((item, index) => {
  item.addEventListener("click", () => {
    const sections = ["home", "works"];
    if (sections[index]) {
      document.getElementById(sections[index]).scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".project-card").forEach((el) => {
  observer.observe(el);
});

const text = "DIGITAL PRODUCT DESIGNER";
let i = 0;
const speed = 80;

function typeWriter() {
  if (i < text.length) {
    document.querySelector(".right-text h3").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

document.querySelector(".right-text h3").innerHTML = "";
typeWriter();

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

const toggleBtn = document.getElementById("darkToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙";
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});