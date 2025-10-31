var estudiantes = [];

function calcularEdad() {
    var fechaNacimiento = document.getElementById("fechaNacimiento").value;
    var fechaActual = new Date();

    if (!fechaNacimiento) return;

    fechaNacimiento = new Date(fechaNacimiento);
    var edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    document.getElementById("edad").value = edad;
}

function validarNumero(input) {
    input.value = input.value.replace(/\D/g, ''); 
}

function agregarEstudiante() {
    var nombre = document.getElementById("nombre").value.trim();
    var edad = document.getElementById("edad").value.trim();
    var identificacion = document.getElementById("identificacion").value.trim();

    if (!nombre || !edad || !identificacion) {
        alert("Por favor, complete todos los campos antes de agregar.");
        return;
    }

    if (isNaN(edad) || edad <= 0) {
        alert("La edad debe ser un número válido.");
        return;
    }

    var estudiante = {
        nombre: nombre,
        edad: parseInt(edad),
        identificacion: identificacion
    };

    estudiantes.push(estudiante);
    console.table(estudiantes);

    alert("Estudiante agregado correctamente.");
    limpiarCampos();
}

function buscarEstudiante() {
    var idBuscado = document.getElementById("buscarId").value.trim();
    var resultado = document.getElementById("resultado");

    if (!idBuscado) {
        alert("Ingrese un número de identificación para buscar.");
        return;
    }

    var estudiante = estudiantes.find(e => e.identificacion === idBuscado);

    if (estudiante) {
        resultado.innerHTML = `
            <strong>Nombre:</strong> ${estudiante.nombre}<br>
            <strong>Edad:</strong> ${estudiante.edad}<br>
            <strong>ID:</strong> ${estudiante.identificacion}
        `;
    } else {
        resultado.innerHTML = "No hay ningún estudiante registrado con ese número de identificación.";
    }
}

function limpiarCampos() {
    document.getElementById("nombre").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("fechaNacimiento").value = "";
    document.getElementById("identificacion").value = "";
}
