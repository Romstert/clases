const estado = {
    usuario: []
};

const formulario = document.getElementById("formulario");

const campos = {
    nombre: document.getElementById("Nombre"),
    correo: document.getElementById("Correo"),
    edad: document.getElementById("Edad"),
    password: document.getElementById("Password")
};

formulario.addEventListener("submit", manejarSubmit);
 
function manejarSubmit(e) {
    e.preventDefault();

    const datos = obtenerDatos();
    const errores = validarDatos(datos);

    if (Object.keys(errores).length > 0) {
        mostrarErrores(errores);
        return;
    }

    if(usuarioExiste(datos.correo)) {
        mostrarErrores({ correo: "El usuario ya está registrado" });
        return;
    }
    guardarUsuario(datos);
    limpiarFormulario();
    renderusuarios();
}

function obtenerDatos() {
    return {
        nombre: campos.nombre.value.trim(),
        correo: campos.correo.value.trim(),
        edad: parseInt(campos.edad.value),
        password: campos.password.value.trim()
    };
}

function validarDatos(datos) {
    const errores = {};

    if (datos.nombre.length < 3) {
        errores.nombre = "El nombre debe tener al menos 3 caracteres";
    }
    if(!validarcorreo(datos.correo)) {
        errores.correo = "El correo no es válido";
    }
    
    return errores;
}