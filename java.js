const inputRepeticiones = document.getElementById("limiteRepeticiones");
const inputSeries = document.getElementById("limiteSeries");

const mostrarRepeticiones = document.getElementById("repeticiones");
const mostrarSeries = document.getElementById("series");

const metaRepeticiones = document.getElementById("metaRepeticiones");
const metaSeries = document.getElementById("metaSeries");

const botonConfigurar = document.getElementById("configurar");
const botonSumar = document.getElementById("sumar");
const botonReiniciar = document.getElementById("reiniciar");

const estado = document.getElementById("estado");

let repeticiones = 0;
let series = 1;

let maxRepeticiones = 12;
let maxSeries = 5;

let terminado = false;

// Actualizar los valores en pantalla
function actualizarPantalla() {
    mostrarRepeticiones.textContent = repeticiones;
    mostrarSeries.textContent = series;

    metaRepeticiones.textContent = "Meta: " + maxRepeticiones;
    metaSeries.textContent = "Meta: " + maxSeries;
}

// Configurar límites
botonConfigurar.addEventListener("click", function() {

    const nuevasRepeticiones = Number(inputRepeticiones.value);
    const nuevasSeries = Number(inputSeries.value);

    if (
        !Number.isInteger(nuevasRepeticiones) ||
        !Number.isInteger(nuevasSeries) ||
        nuevasRepeticiones < 1 ||
        nuevasSeries < 1
    ) {
        estado.textContent = "Ingresa valores válidos.";
        return;
    }

    maxRepeticiones = nuevasRepeticiones;
    maxSeries = nuevasSeries;

    repeticiones = 0;
    series = 1;
    terminado = false;

    botonSumar.disabled = false;

    estado.textContent = "Configuración guardada correctamente.";

    actualizarPantalla();
});

// Incrementar contador
botonSumar.addEventListener("click", function() {

    if (terminado) return;

    // Incrementar hasta alcanzar el límite
    if (repeticiones < maxRepeticiones) {

        repeticiones++;

    } else {

        // Pasar a la siguiente serie con un clic adicional
        if (series < maxSeries) {

            series++;
            repeticiones = 0;

        } else {
            terminado = true;
            botonSumar.disabled = true;
            estado.textContent = "¡Ejercicio completado!";
            return;
        }
    }

    actualizarPantalla();

    estado.textContent =
        "Serie " + series + " de " + maxSeries +
        " | Repetición " + repeticiones +
        " de " + maxRepeticiones;

    // Comprobar si terminó el ejercicio
    if (
        series === maxSeries &&
        repeticiones === maxRepeticiones
    ) {
        terminado = true;
        botonSumar.disabled = true;
        estado.textContent = "¡Felicidades! Ejercicio completado.";
    }
});

// Reiniciar contador
botonReiniciar.addEventListener("click", function() {

    repeticiones = 0;
    series = 1;
    terminado = false;

    botonSumar.disabled = false;

    estado.textContent = "Contador reiniciado.";

    actualizarPantalla();
});

// Mostrar valores iniciales
actualizarPantalla();