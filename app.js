
import { iniciarJoc } from "./game.js";
import { mostrarResultats } from "./results.js";

// Guardem el nom del jugador
let nomJugador = "";

// Pantalles del joc
const pantalles = [
  "pantalla-inici",
  "pantalla-categories",
  "pantalla-joc",
  "pantalla-resultats"
];

// Mostra una pantalla i amaga les altres
function mostrarPantalla(id) {
  pantalles.forEach(pantalla => {
    document.getElementById(pantalla)
      .classList.toggle("hidden", pantalla !== id);
  });
}

// Botó per començar
document.getElementById("btn-comencar")
  .addEventListener("click", () => {

    const nom = document.getElementById("nom").value.trim();

    if (nom === "") {
      document.getElementById("error-nom")
        .textContent = "Has d'escriure el teu nom!";
      return;
    }

    nomJugador = nom;
    document.getElementById("error-nom").textContent = "";

    document.getElementById("salutacio")
      .textContent = `Hola, ${nomJugador}! 👋`;

    mostrarPantalla("pantalla-categories");
  });

// Començar una categoria
function jugarCategoria(categoria) {
  mostrarPantalla("pantalla-joc");

  iniciarJoc(categoria, (encerts, total) => {
    mostrarPantalla("pantalla-resultats");

    mostrarResultats(
      nomJugador,
      encerts,
      total,
      () => mostrarPantalla("pantalla-categories"),
      () => {
        document.getElementById("nom").value = "";
        nomJugador = "";
        mostrarPantalla("pantalla-inici");
      }
    );
  });
}

// Botons de categoria
document.getElementById("btn-esports")
  .addEventListener("click", () => jugarCategoria("esports"));

document.getElementById("btn-menjar")
  .addEventListener("click", () => jugarCategoria("menjar"));
