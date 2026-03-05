let cursos = JSON.parse(localStorage.getItem("cursos")) || []

const tabla = document.getElementById("tablaCursos")

const cursoForm = document.getElementById("cursoForm")
const moduloForm = document.getElementById("moduloForm")
const leccionForm = document.getElementById("leccionForm")

const codigo = document.getElementById("codigo")
const nombre = document.getElementById("nombre")
const descripcion = document.getElementById("descripcion")
const docente = document.getElementById("docente")
const duracion = document.getElementById("duracion")
const etiquetas = document.getElementById("etiquetas")
const estado = document.getElementById("estado")

const cursoModulo = document.getElementById("cursoModulo")
const moduloNombre = document.getElementById("moduloNombre")

const cursoLeccion = document.getElementById("cursoLeccion")
const moduloLeccion = document.getElementById("moduloLeccion")
const titulo = document.getElementById("titulo")
const contenido = document.getElementById("contenido")

render()

cursoForm.addEventListener("submit", e => {

    e.preventDefault()

    cursos.push({

        codigo: codigo.value,
        nombre: nombre.value,
        descripcion: descripcion.value,
        docente: docente.value,
        duracion: duracion.value,
        etiquetas: etiquetas.value,
        estado: estado.value,
        modulos: []

    })

    guardar()

    cursoForm.reset()

})

moduloForm.addEventListener("submit", e => {

    e.preventDefault()

    let curso = cursos.find(c => c.codigo === cursoModulo.value)

    if (!curso) return alert("Curso no encontrado")

    curso.modulos.push({

        nombre: moduloNombre.value,
        lecciones: []

    })

    guardar()

    moduloForm.reset()

})

leccionForm.addEventListener("submit", e => {

    e.preventDefault()

    let curso = cursos.find(c => c.codigo === cursoLeccion.value)

    if (!curso) return alert("Curso no encontrado")

    let modulo = curso.modulos.find(m => m.nombre === moduloLeccion.value)

    if (!modulo) return alert("MÃ³dulo no encontrado")

    modulo.lecciones.push({

        titulo: titulo.value,
        contenido: contenido.value

    })

    guardar()

    leccionForm.reset()

})

function eliminar(i) {

    cursos.splice(i, 1)

    guardar()

}

function cambiarEstado(i) {

    cursos[i].estado = cursos[i].estado === "Activo" ? "Inactivo" : "Activo"

    guardar()

}

function guardar() {

    localStorage.setItem("cursos", JSON.stringify(cursos))

    render()

}

function render() {

    tabla.innerHTML = ""

    cursos.forEach((c, i) => {

        tabla.innerHTML += `

<tr>

<td>${c.codigo}</td>
<td>${c.nombre}</td>
<td>${c.docente}</td>
<td>${c.duracion}</td>
<td>${c.etiquetas}</td>
<td>${c.estado}</td>

<td>

<button onclick="cambiarEstado(${i})">Estado</button>

<button onclick="eliminar(${i})">Eliminar</button>

</td>

</tr>

`

    })

}