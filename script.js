const welcome = document.getElementById("welcome");
const site = document.getElementById("site");
const enterBtn = document.getElementById("enterBtn");
const circlesBox = document.getElementById("circles");

function createCircles(count) {
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.src = "images/logo1.jpg";
    img.alt = "";
    img.className = "circle";

    const size = 2 + Math.random() * 4;
    img.style.width = size + "rem";
    img.style.height = size + "rem";
    img.style.left = Math.random() * 120 - 30 + "vw";
    img.style.animationDuration = 10 + Math.random() * 10 + "s";
    img.style.animationDelay = "-" + Math.random() * 15 + "s";

    circlesBox.appendChild(img);
  }
}

createCircles(18);

enterBtn.addEventListener("click", () => {
  welcome.classList.add("leaving");

  setTimeout(() => {
    welcome.remove();
    site.classList.remove("hidden");
    site.classList.add("show");
    window.scrollTo(0, 0);
    startHeroTyping();
    startCreditBall();
  }, 600);
});




const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const dropdown = document.getElementById("dropdown");

function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
  } else {
    document.body.classList.remove("light");
    themeBtn.textContent = "☀️";
  }
}

themeBtn.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

applyTheme(localStorage.getItem("theme") || "dark");

menuBtn.addEventListener("click", () => {
  dropdown.classList.toggle("open");
});

dropdown.addEventListener("click", (e) => {
  if (e.target.tagName === "A") dropdown.classList.remove("open");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu")) dropdown.classList.remove("open");
});



const heroName = document.getElementById("heroName");
const heroMotto = document.getElementById("heroMotto");
const nameText = heroName.textContent;
const mottoText = heroMotto.textContent;

function typeText(element, text, speed, onDone) {
  element.innerHTML = '<span class="typed"></span><span class="ghost"></span>';
  const typed = element.querySelector(".typed");
  const ghost = element.querySelector(".ghost");
  ghost.textContent = text;
  element.classList.add("typing");

  let i = 0;
  const timer = setInterval(() => {
    i++;
    typed.textContent = text.slice(0, i);
    ghost.textContent = text.slice(i);

    if (i === text.length) {
      clearInterval(timer);
      element.classList.remove("typing");
      if (onDone) onDone();
    }
  }, speed);
}

function startHeroTyping() {
  heroMotto.style.visibility = "hidden";

  typeText(heroName, nameText, 90, () => {
    heroMotto.style.visibility = "visible";
    typeText(heroMotto, mottoText, 55);
  });
}



const tabsBox = document.getElementById("tabs");
const worksGrid = document.getElementById("worksGrid");
let currentCategory = "all";

function createWorkCard(work) {
  const card = document.createElement("figure");
  card.className = "work-card";
  card.innerHTML = `
    <img src="${work.image}" alt="${work.title}" loading="lazy">
    <figcaption>${work.title}</figcaption>
  `;
  return card;
}

function renderWorks() {
  worksGrid.innerHTML = "";

  for (let i = 0; i < works.length; i++) {
    if (currentCategory !== "all" && works[i].category !== currentCategory) continue;
    worksGrid.appendChild(createWorkCard(works[i]));
  }

  if (worksGrid.children.length === 0) {
    worksGrid.textContent = "No works in this category yet.";
  }
}

tabsBox.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;

  currentCategory = btn.dataset.category;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  renderWorks();
});

renderWorks();



const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});




const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const img = e.target.closest(".work-card img, .ceo-photo, .qr img");
  if (img) openLightbox(img.src, img.alt);
});

lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});




const welcomeNote = document.getElementById("welcomeNote");

setTimeout(() => {
  typeText(welcomeNote, welcomeNote.textContent, 30);
}, 600);





const credit = document.getElementById("credit");
let creditStarted = false;

function pointOnEdge(edge, size) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const gap = 20;

  if (edge === 0) return { x: Math.random() * (w - size), y: -size - gap };
  if (edge === 1) return { x: w + gap, y: Math.random() * (h - size) };
  if (edge === 2) return { x: Math.random() * (w - size), y: h + gap };
  return { x: -size - gap, y: Math.random() * (h - size) };
}

function flyCredit() {
  const size = credit.offsetWidth;
  const startEdge = Math.floor(Math.random() * 4);
  const endEdge = (startEdge + 1 + Math.floor(Math.random() * 3)) % 4;

  const start = pointOnEdge(startEdge, size);
  const end = pointOnEdge(endEdge, size);
  const mid = {
    x: Math.random() * (window.innerWidth - size),
    y: Math.random() * (window.innerHeight - size)
  };

  const anim = credit.animate(
    [
      { transform: `translate(${start.x}px, ${start.y}px)` },
      { transform: `translate(${mid.x}px, ${mid.y}px)` },
      { transform: `translate(${end.x}px, ${end.y}px)` }
    ],
    { duration: 12000, easing: "ease-in-out" }
  );

  credit.onmouseenter = () => anim.pause();
  credit.onmouseleave = () => anim.play();

  anim.onfinish = () => setTimeout(flyCredit, 10000);
}

function startCreditBall() {
  if (creditStarted) return;
  creditStarted = true;
  setTimeout(flyCredit, 10000);
}