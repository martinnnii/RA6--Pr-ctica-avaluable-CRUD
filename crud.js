let prestamos = []
let indiceEdicion = null

const nombreAlumno = document.getElementById("nombreAlumno")
const material = document.getElementById("material")
const btnGuardar = document.getElementById("btnGuardar")
const tabla = document.getElementById("tablaPrestamos")
const mensajeVacio = document.getElementById("mensajeVacio")

btnGuardar.addEventListener("click", guardarPrestamo)

function guardarPrestamo() {

    const nombre = nombreAlumno.value.trim()
    const materialSeleccionado = material.value
    const turnoSeleccionado = document.querySelector('input[name="turno"]:checked')
    const devuelto = document.getElementById("devuelto").checked

    if (nombre === "" || materialSeleccionado === "" || !turnoSeleccionado) {
        alert("Completa todos los campos")
        return
    }

    const nuevoPrestamo = {
        nombre,
        material: materialSeleccionado,
        turno: turnoSeleccionado.value,
        devuelto
    }

    if (indiceEdicion === null) {
        prestamos.push(nuevoPrestamo)
    } else {
        prestamos[indiceEdicion] = nuevoPrestamo
        indiceEdicion = null

        btnGuardar.textContent = "Añadir préstamo"
        btnGuardar.classList.remove("btn-warning")
        btnGuardar.classList.add("btn-primary")
    }

    limpiarFormulario()
    mostrarPrestamos()
}

function mostrarPrestamos() {

    tabla.innerHTML = ""

    if (prestamos.length === 0) {
        mensajeVacio.textContent = "No hay préstamos registrados"
        return
    } else {
        mensajeVacio.textContent = ""
    }

    prestamos.forEach((p, i) => {
        tabla.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.material}</td>
                <td>${p.turno}</td>
                <td>${p.devuelto ? "Sí" : "No"}</td>
                <td>
                    <button class="btn btn-warning" onclick="editar(${i})">Editar</button>
                    <button class="btn btn-danger" onclick="borrar(${i})">Borrar</button>
                </td>
            </tr>
        `
    })
}

function borrar(indice) {
    prestamos.splice(indice, 1)
    mostrarPrestamos()
}

function editar(indice) {

    const p = prestamos[indice]

    nombreAlumno.value = p.nombre
    material.value = p.material

    document.querySelector(`input[name="turno"][value="${p.turno}"]`).checked = true
    document.getElementById("devuelto").checked = p.devuelto

    indiceEdicion = indice

    btnGuardar.textContent = "Guardar cambios"
    btnGuardar.classList.remove("btn-primary")
    btnGuardar.classList.add("btn-warning")
}

function limpiarFormulario() {
    nombreAlumno.value = ""
    material.value = ""
    document.querySelectorAll('input[name="turno"]').forEach(r => r.checked = false)
    document.getElementById("devuelto").checked = false
}