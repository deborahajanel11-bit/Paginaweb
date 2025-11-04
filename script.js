// Pequeñas mejoras de interacción
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", e => {
      if (link.hash) {
        e.preventDefault();
        document.querySelector(link.hash).scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("Sitio de Petén cargado correctamente ✨");
});
