const palabras = [
  "GATO", "PATO", "LOBO", "TORO", "PUMA",
  "RANA", "MULA", "CERO", "BOCA", "LUNA",
  "ROSA", "MESA", "PISO", "LAGO", "FINO",
  "ROCA", "VELA", "MANO", "PASO", "RICO", "AMAR", "CAMA", "ALAS", "ESTO", "HILO"
];

// Elige una palabra al azar cada vez que se carga la página
const palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)];

const LETRAS = 4;
const INTENTOS = 6;

let intentoActual = 0;
let letraActual = 0;

let celdas = [];

function crearTablero() {
  const tablero = document.getElementById("tablero");

  for (let i = 0; i < INTENTOS; i++) {
    const fila = document.createElement("div");
    fila.classList.add("fila");
    celdas[i] = [];

    for (let j = 0; j < LETRAS; j++) {
      const celda = document.createElement("div");
      celda.classList.add("celda");
      fila.appendChild(celda);
      celdas[i][j] = celda;
    }

    tablero.appendChild(fila);
  }
}

crearTablero();

// Escucha cuando el usuario presiona una tecla
document.addEventListener("keydown", function(evento) {
  const tecla = evento.key.toUpperCase();

  // Si presiona Enter, valida el intento
  if (tecla === "ENTER") {
    validarIntento();
    return;
  }

  // Si presiona Backspace, borra la última letra
  if (tecla === "BACKSPACE") {
    borrarLetra();
    return;
  }

  // Si presiona una letra válida, la agrega
  if (tecla.length === 1 && tecla >= "A" && tecla <= "Z") {
    agregarLetra(tecla);
  }
});

// Agrega una letra a la celda actual
function agregarLetra(letra) {
  if (letraActual >= LETRAS) return; // No agrega más si la fila está llena

  celdas[intentoActual][letraActual].textContent = letra;
  letraActual++;
}

// Borra la última letra escrita
function borrarLetra() {
  if (letraActual <= 0) return; // No borra si no hay letras

  letraActual--;
  celdas[intentoActual][letraActual].textContent = "";
}

function validarIntento() {
  if (letraActual < LETRAS) {
    alert("Completá todas las letras primero");
    return;
  }

  let palabraIngresada = "";
  for (let i = 0; i < LETRAS; i++) {
    palabraIngresada += celdas[intentoActual][i].textContent;
  }

  // Creamos un array para rastrear qué letras de la palabra secreta ya fueron usadas
  let letrasUsadas = Array(LETRAS).fill(false);
  let resultado = Array(LETRAS).fill("ausente");

  // PRIMER PASADA: marcamos las verdes primero
  for (let i = 0; i < LETRAS; i++) {
    if (palabraIngresada[i] === palabraSecreta[i]) {
      resultado[i] = "correcta";
      letrasUsadas[i] = true;
    }
  }

  // SEGUNDA PASADA: marcamos las amarillas
  for (let i = 0; i < LETRAS; i++) {
    if (resultado[i] === "correcta") continue;

    for (let j = 0; j < LETRAS; j++) {
      if (!letrasUsadas[j] && palabraIngresada[i] === palabraSecreta[j]) {
        resultado[i] = "presente";
        letrasUsadas[j] = true;
        break;
      }
    }
  }

  
// Aplicamos los colores con animación
for (let i = 0; i < LETRAS; i++) {
  const celda = celdas[intentoActual][i];
  const color = resultado[i];

  // Esperamos un poco entre cada letra para que se vea escalonado
  setTimeout(() => {
    celda.classList.add("voltear");

    // Agregamos el color en el momento que la celda está "de costado"
    setTimeout(() => {
      celda.classList.add(color);
    }, 250);

  }, i * 150);
}

  // Verificamos si ganó
  if (palabraIngresada === palabraSecreta) {
   setTimeout(() => {
  for (let i = 0; i < LETRAS; i++) {
    setTimeout(() => {
      celdas[intentoActual][i].classList.add("saltar");
    }, i * 100);
  }
}, LETRAS * 150 + 300);
    return;
  }

  intentoActual++;
  letraActual = 0;

  if (intentoActual >= INTENTOS) {
    setTimeout(() => alert("Perdiste. La palabra era: " + palabraSecreta), 300);
  }
}