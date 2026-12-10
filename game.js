
import { preguntes } from "./questions.js";

// ====================================
// SELECCIONAR 5 PREGUNTAS ALEATORIAS
// ====================================

function seleccionarPreguntesAleatories(categoria) {

  // Copiar las preguntas de la categoría
  const disponibles = [...preguntes[categoria]];

  // Algoritmo Fisher-Yates para mezclar
  for (let i = disponibles.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [disponibles[i], disponibles[j]] =
      [disponibles[j], disponibles[i]];
  }

  // Elegir 5 preguntas diferentes
  return disponibles.slice(0, 5);
}

// ====================================
// VARIABLES DE CONTROL
// ====================================

let intervalActual = null;
let timeoutActual = null;

// ====================================
// DETENER TEMPORIZADORES ANTERIORES
// ====================================

function aturarTemporitzadors() {

  if (intervalActual !== null) {
    clearInterval(intervalActual);
    intervalActual = null;
  }

  if (timeoutActual !== null) {
    clearTimeout(timeoutActual);
    timeoutActual = null;
  }
}

// ====================================
// INICIAR JUEGO
// ====================================

export function iniciarJoc(categoria, enAcabar) {

  // Limpiar temporizadores anteriores
  aturarTemporitzadors();

  // Seleccionar preguntas aleatorias
  const llista = seleccionarPreguntesAleatories(categoria);

  let preguntaActual = 0;
  let encerts = 0;

  let temps = 15;
  let respostaBloquejada = false;

  // ====================================
  // MOSTRAR PREGUNTA
  // ====================================

  function mostrarPregunta() {

    aturarTemporitzadors();

    // Comprobar si terminó el juego
    if (preguntaActual >= llista.length) {

      enAcabar(encerts, llista.length);
      return;
    }

    respostaBloquejada = false;

    const pregunta = llista[preguntaActual];

    // Nombre de la categoría
    const nomsCategories = {
      esports: "Esports",
      menjar: "Menjar",
      geografia: "Geografia",
      ciencia: "Ciència"
    };

    document.getElementById("categoria-titol")
      .textContent = nomsCategories[categoria];

    // Número de pregunta
    document.getElementById("numero-pregunta")
      .textContent =
      `Pregunta ${preguntaActual + 1} de ${llista.length}`;

    // Texto de pregunta
    document.getElementById("text-pregunta")
      .textContent = pregunta.pregunta;

    // ====================================
    // BARRA DE PROGRESO
    // ====================================

    const barra = document.querySelector(".progress-fill");

    if (barra) {

      const percentatge =
        ((preguntaActual + 1) / llista.length) * 100;

      barra.style.width = percentatge + "%";
    }

    // ====================================
    // GENERAR OPCIONES DE RESPUESTA
    // ====================================

    const contenidor = document.getElementById("opcions");

    // Borrar botones anteriores
    contenidor.innerHTML = "";

    pregunta.opcions.forEach(function(opcio, index) {

      const boto = document.createElement("button");

      boto.type = "button";
      boto.textContent = opcio;

      boto.addEventListener("click", function() {
        respondre(index);
      });

      contenidor.appendChild(boto);
    });

    // ====================================
    // INICIAR TEMPORIZADOR
    // ====================================

    temps = 15;
    actualitzarTemps();

    intervalActual = setInterval(function() {

      temps--;
      actualitzarTemps();

      if (temps <= 0) {
        respondre(-1);
      }

    }, 1000);
  }

  // ====================================
  // ACTUALIZAR EL TIEMPO
  // ====================================

  function actualitzarTemps() {

    const element = document.getElementById("temporitzador");

    element.textContent = `Temps: ${temps} s`;

    // Cambiar color cuando quedan 5 segundos
    if (temps <= 5) {
      element.classList.add("tiempo-bajo");
    } else {
      element.classList.remove("tiempo-bajo");
    }
  }

  // ====================================
  // COMPROBAR RESPUESTA
  // ====================================

  function respondre(index) {

    // Evitar dos clics o respuestas repetidas
    if (respostaBloquejada) {
      return;
    }

    respostaBloquejada = true;

    // Detener el tiempo
    aturarTemporitzadors();

    const pregunta = llista[preguntaActual];
    
    document.querySelector(".progress-fill").style.width =
      porcentaje + "%";

    const botons = document.querySelectorAll(
      "#opcions button"
    );

    // Desactivar todos los botones
    botons.forEach(function(boto) {
      boto.disabled = true;
    });

    // Mostrar respuesta correcta en verde
    botons[pregunta.correcta]
      .classList.add("correcta");

    // Comprobar si acertó
    if (index === pregunta.correcta) {

      encerts++;

    } else if (index >= 0) {

      // Mostrar respuesta incorrecta en rojo
      botons[index].classList.add("incorrecta");
    }

    // Cuando se acaba el tiempo
    if (index === -1) {

      document.getElementById("temporitzador")
        .textContent = "Temps esgotat!";
    }

    // Esperar 1 segundo antes de avanzar
    timeoutActual = setTimeout(function() {

      timeoutActual = null;
      preguntaActual++;
      mostrarPregunta();

    }, 1000);
  }

  // ====================================
  // COMENZAR PRIMERA PREGUNTA
  // ====================================

  mostrarPregunta();
}
