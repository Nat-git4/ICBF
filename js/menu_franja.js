document.addEventListener("DOMContentLoaded", function () {
  const botonMenu = document.querySelector(".icon-menu-franja-menu");
  console.log("Botón encontrado:", botonMenu); // esto debe mostrar el div en consola

  if (botonMenu) {
    botonMenu.addEventListener("click", function () {
      const menuVertical = document.querySelector(".menu-vertical-franja-menu");
      menuVertical.classList.toggle("activo");
    });
  } else {
    console.error("No se encontró el botón");
  }
});
