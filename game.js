
import { preguntes } from "./questions.js";

// ====================================
// SELECCIONAR PREGUNTAS ALEATORIAS
// ====================================

function seleccionarPreguntesAleatories(categoria) {
  const disponibles = [...preguntes[categoria]];

  for (let i = disponibles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [disponibles[i], disponibles[j]] =
      [disponibles[j], disponibles[i]];
  }

  return disponibles.slice(0, 5);
}

// Temporizadores del juego
let intervalActual = null;
let timeoutActual = null;
let desbloqueigActual = null;

function aturarTemporitzadors() {
  clearInterval(intervalActual);
  clearTimeout(timeoutActual);
  clearTimeout(desbloqueigActual);

  intervalActual = null;
  timeoutActual = null;
  desbloqueigActual = null;
}

// ====================================
// INICIAR JUEGO
// ====================================

export function iniciarJoc(categoria, enAcabar) {

  aturarTemporitzadors();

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

    if (preguntaActual >= llista.length) {
      enAcabar(encerts, llista.length);
      return;
    }

    // Bloquear inicialmente para evitar clics arrastrados
    respostaBloquejada = true;

    const pregunta = llista[preguntaActual];

    const nomsCategories = {
      esports: "Esports",
      menjar: "Menjar",
      geografia: "Geografia",
      ciencia: "Ciència"
    };

    document.getElementById("categoria-titol")
      .textContent = nomsCategories[categoria];

    document.getElementById("numero-pregunta")
      .textContent =
      `Pregunta ${preguntaActual + 1} de ${llista.length}`;

    document.getElementById("text-pregunta")
      .textContent = pregunta.pregunta;

    const barra = document.querySelector(".progress-fill");

    if (barra) {
      barra.style.width =
        `${((preguntaActual + 1) / llista.length) * 100}%`;
    }

    const contenidor = document.getElementById("opcions");

    // Eliminar todos los botones de la pregunta anterior
    contenidor.replaceChildren();

    pregunta.opcions.forEach((opcio, index) => {

      const boto = document.createElement("button");

      boto.type = "button";
      boto.textContent = opcio;

      // Quitar cualquier posible clase de respuesta
      boto.classList.remove("correcta", "incorrecta");

      // Desactivar durante el cambio de pregunta
      boto.disabled = true;

      boto.addEventListener("click", () => {
        if (respostaBloquejada) return;
        respondre(index);
      });

      contenidor.appendChild(boto);
    });

    // Reiniciar los 15 segundos
    temps = 15;
    actualitzarTemps();

    intervalActual = setInterval(() => {
      temps--;
      actualitzarTemps();

      if (temps <= 0) {
        respondre(-1);
      }
    }, 1000);

    // Activar botones tras un breve bloqueo de seguridad
    desbloqueigActual = setTimeout(() => {
      respostaBloquejada = false;

      contenidor.querySelectorAll("button").forEach(boto => {
        boto.disabled = false;
      });

      desbloqueigActual = null;
    }, 350);
  }

  // ====================================
  // ACTUALIZAR TEMPORIZADOR
  // ====================================

  function actualitzarTemps() {
    const element = document.getElementById("temporitzador");

    element.textContent = `Temps: ${temps} s`;

    element.classList.toggle("tiempo-bajo", temps <= 5);
  }

  // ====================================
  // COMPROBAR RESPUESTA
  // ====================================

  function respondre(index) {

    // Una sola respuesta por pregunta
    if (respostaBloquejada) return;

    respostaBloquejada = true;

    aturarTemporitzadors();

    const pregunta = llista[preguntaActual];
    const botons = document.querySelectorAll("#opcions button");

    botons.forEach(boto => {
      boto.disabled = true;
      boto.classList.remove("correcta", "incorrecta");
    });

    // Mostrar respuesta correcta
    botons[pregunta.correcta].classList.add("correcta");

    if (index === pregunta.correcta) {
      encerts++;
    } else if (index >= 0 && index < botons.length) {
      botons[index].classList.add("incorrecta");
    }

    if (index === -1) {
      document.getElementById("temporitzador")
        .textContent = "Temps esgotat!";
    }

    // Esperar para mostrar los colores
    timeoutActual = setTimeout(() => {
      timeoutActual = null;
      preguntaActual++;
      mostrarPregunta();
    }, 1100);
  }

  // Empezar
  mostrarPregunta();
}
