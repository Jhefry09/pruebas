//document sirve para seleccionar el html
let a = document.getElementById("titulo");

console.log(a);
//textContent modifica el contenido
setTimeout(() => {
  a.textContent = "este es el titulo ahora";
}, 2000);
//classList agrega contenido a la clase o crea uno nuevo si no existe
setTimeout(() => {
  a.classList.add("bg-dark","text-white", "animate__animated", "animate__lightSpeedInRight")
}, 3000);
//style cambia los estilos
setTimeout(() => {
  a.style.color= "red"
}, 4000);
//createElement agregar etiquetas nuevas
let nuevo = document.createElement("p")
nuevo.textContent= "este es un nuevo parrafo"
// document.body.append agrega la etiqueta creada al body
setTimeout(() => {
  document.body.append(nuevo)
  nuevo.classList.add("animate__animated","animate__zoomInDown", "text-danger", "fs-1", "animate__slow")
}, 5000);
//addEventListener crea un evento
document.addEventListener("click",()=>{
  nuevo.classList.add("animate__zoomOut")
})
