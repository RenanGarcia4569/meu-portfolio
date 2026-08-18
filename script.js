const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const topButton = document.getElementById("topButton");
const year = document.getElementById("year");

// Menu responsivo
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Fecha o menu depois de clicar em um link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Modo claro/escuro
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const lightMode = document.body.classList.contains("light");
  themeToggle.textContent = lightMode ? "🌙" : "☀️";
  themeToggle.setAttribute(
    "aria-label",
    lightMode ? "Ativar modo escuro" : "Ativar modo claro"
  );
});

// Formulário visual
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();

  formMessage.textContent = `Obrigado, ${name}! A mensagem foi validada no navegador.`;
  contactForm.reset();
});

// Botão voltar ao topo
window.addEventListener("scroll", () => {
  topButton.classList.toggle("show", window.scrollY > 450);
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Ano automático no rodapé
year.textContent = new Date().getFullYear();
