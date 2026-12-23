// ===== EDIT YOUR DETAILS HERE. Leave "" until you have the real thing. =====
const LINKS = {
  email: "",        // "you@example.com"
  github: "",       // "https://github.com/yourname"
  facebook: "",     // full https:// address
  linkedin: "",     // full https:// address
  platepass: "",    // project links
  smartticket: "",
  os: ""
};
const IMAGES = {    // e.g. portrait: "assets/portrait.jpg"
  portrait: "", platepass: "", smartticket: "", os: "",
  ojt: "", academic: "", certification: "", workshop: ""
};
// ===========================================================================

document.documentElement.classList.add("js");

document.querySelectorAll("[data-link]").forEach(el => {
  const key = el.dataset.link, value = LINKS[key];
  if (!value) { el.textContent += " (coming soon)"; return; }
  const a = document.createElement("a");
  a.className = el.className;
  a.textContent = el.textContent;
  if (key === "email") a.href = "mailto:" + value;
  else { a.href = value; a.target = "_blank"; a.rel = "noopener"; }
  el.replaceWith(a);
});

document.querySelectorAll("[data-img]").forEach(box => {
  const src = IMAGES[box.dataset.img];
  if (!src) return;
  const img = new Image();
  img.alt = box.dataset.alt;
  img.onload = () => box.replaceChildren(img); // keeps placeholder if the path is wrong
  img.src = src;
});

const menu = document.querySelector(".menu"), nav = document.getElementById("nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.matches("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const sections = [...document.querySelectorAll("main > section")];
function markActive() {
  let current = sections[0];
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = sections.at(-1);
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + current.id));
}
addEventListener("scroll", markActive, { passive: true });
markActive();

const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  }), { threshold: .1 });
  items.forEach(i => io.observe(i));
} else items.forEach(i => i.classList.add("show"));

document.getElementById("year").textContent = new Date().getFullYear();
