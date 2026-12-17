let serie = 1;
let repeticion = 0;

const limite = 8;

function incrementar() {

    repeticion++;

    if (repeticion >= limite) {
        serie++;
        repeticion = 0;
    }

    document.getElementById("serie").textContent = serie;

    document.getElementById("repeticion").textContent = repeticion;
}

function reiniciar() {

    serie = 1;
    repeticion = 0;

    document.getElementById("serie").textContent = serie;

    document.getElementById("repeticion").textContent = repeticion;
}