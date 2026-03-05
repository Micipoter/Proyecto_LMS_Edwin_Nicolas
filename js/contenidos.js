let contenidos = JSON.parse(localStorage.getItem("contenidos")) || []

const form = document.getElementById("contenidoForm")
const tabla = document.querySelector("table")

render()

form.addEventListener("submit", e => {

e.preventDefault()

let contenido = {

curso: document.getElementById("curso").value,
titulo: document.getElementById("titulo").value,
video: document.getElementById("video").value,
documento: document.getElementById("documento").value,
imagen: document.getElementById("imagen").value,
enlace: document.getElementById("enlace").value

}

contenidos.push(contenido)

localStorage.setItem("contenidos", JSON.stringify(contenidos))

form.reset()

render()

})

function render(){

let filas = tabla.querySelectorAll("tr")

filas.forEach((f,i)=>{

if(i>0) f.remove()

})

contenidos.forEach(c=>{

tabla.innerHTML += `

<tr>

<td>${c.curso}</td>
<td>${c.titulo}</td>

<td><a href="${c.video}" target="_blank">Video</a></td>

<td><a href="${c.documento}" target="_blank">PDF</a></td>

<td><a href="${c.imagen}" target="_blank">Imagen</a></td>

<td><a href="${c.enlace}" target="_blank">Link</a></td>

</tr>

`

})

}