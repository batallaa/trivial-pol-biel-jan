import { iniciarJoc } from "./game.js";

// ====================================
// VARIABLES DEL JUGADOR
// ====================================

let nomJugador = "";

// ====================================
// ELEMENTOS DEL HTML
// ====================================

const pantallaInici = document.getElementById("pantalla-inicio");
const pantallaCategories = document.getElementById("pantalla-categories");
const pantallaJoc = document.getElementById("pantalla-joc");
const pantallaResultats = document.getElementById("pantalla-resultats");

const inputNom = document.getElementById("nom");
const errorNom = document.getElementById("error-nom");
const salutacio = document.getElementById("salutacio");

const missatgeFinal = document.getElementById("missatge-final");
const puntuacioFinal = document.getElementById("puntuacio");

const botoComencar = document.getElementById("btn-comencar");
const botoReiniciar = document.getElementById("btn-reiniciar");
const botoSortir = document.getElementById("btn-sortir");

// ====================================
// CAMBIAR ENTRE PANTALLAS
// ====================================

function mostrarPantalla(pantalla) {

  const pantalles = [
    pantallaInici,
    pantallaCategories,
    pantallaJoc,
    pantallaResultats
  ];

  pantalles.forEach(function(element) {
    element.classList.add("hidden");
  });

  pantalla.classList.remove("hidden");
}

// ====================================
// PANTALLA DE INICIO
// ====================================

function comencar() {

  const nom = inputNom.value.trim();

  if (nom === "") {
    errorNom.textContent = "Has d'escriure el teu nom!";
    inputNom.focus();
    return;
  }

  nomJugador = nom;
  errorNom.textContent = "";

  salutacio.textContent = "Hola, " + nomJugador + "!";

  mostrarPantalla(pantallaCategories);
}

// Botón comenzar
botoComencar.addEventListener("click", comencar);

// Permitir pulsar Enter
inputNom.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    comencar();
  }
});

// ====================================
// SELECCIONAR CATEGORÍA
// ====================================

function jugarCategoria(categoria) {

  mostrarPantalla(pantallaJoc);

  iniciarJoc(categoria, function(encerts, total) {

    // Cuando termina el juego
    mostrarResultats(encerts, total);

  });
}

// ====================================
// BOTONES DE LAS 4 CATEGORÍAS
// ====================================

document.getElementById("btn-esports")
  .addEventListener("click", function() {
    jugarCategoria("esports");
  });

document.getElementById("btn-menjar")
  .addEventListener("click", function() {
    jugarCategoria("menjar");
  });

document.getElementById("btn-geografia")
  .addEventListener("click", function() {
    jugarCategoria("geografia");
  });

document.getElementById("btn-ciencia")
  .addEventListener("click", function() {
    jugarCategoria("ciencia");
  });

// ====================================
// MOSTRAR RESULTADOS
// ====================================

function mostrarResultats(encerts, total) {

  mostrarPantalla(pantallaResultats);

  // Puntuación final
  puntuacioFinal.textContent = encerts + " / " + total;

  // Mensaje según la puntuación
  if (encerts === total) {

    missatgeFinal.textContent =
      "Perfecte, " + nomJugador +
      "! Has encertat totes les preguntes!";

  } else if (encerts >= 4) {

    missatgeFinal.textContent =
      "Molt bé, " + nomJugador +
      "! Has aconseguit una puntuació excel·lent!";

  } else if (encerts >= 2) {

    missatgeFinal.textContent =
      "Bona feina, " + nomJugador +
      "! Continua practicant per millorar!";

  } else {

    missatgeFinal.textContent =
      "Ànims, " + nomJugador +
      "! Torna-ho a intentar!";

  }
}

// ====================================
// VOLVER A JUGAR
// ====================================

botoReiniciar.addEventListener("click", function() {

  // Conservamos el nombre del jugador
  salutacio.textContent = "Hola, " + nomJugador + "!";

  // Volver a seleccionar categoría
  mostrarPantalla(pantallaCategories);
});

// ====================================
// SALIR DEL JUEGO
// ====================================

botoSortir.addEventListener("click", function() {

  // Borrar el nombre
  nomJugador = "";
  inputNom.value = "";
  errorNom.textContent = "";

  // Regresar al inicio
  mostrarPantalla(pantallaInici);
});

// ====================================
// INICIALIZACIÓN
// ====================================

// Al cargar la web, mostrar el inicio
mostrarPantalla(pantallaInici);
