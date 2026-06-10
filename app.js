let carrito =
JSON.parse(localStorage.getItem("carrito")) || [];
let productoActual = {};
function mostrarSeccion(imagen, titulo, descripcion, descripcionexpandida, precio) {
    document.getElementById("menu").style.display = "none";
    document.querySelector(".nav").style.visibility = "hidden";
    document.querySelector("footer").style.display = "none";
    document.getElementById("seccion2").style.display = "flex";
    document.getElementById("imagenProducto").src = imagen;
    document.getElementById("tituloProducto").innerText = titulo;
    document.getElementById("descripcionProducto").innerText = descripcionexpandida;
    document.getElementById("precioProducto").innerText = precio;
    productoActual = {
        imagen: imagen,
        titulo: titulo,
        descripcion: descripcion,
        precio: precio
    };
}
function cerrarSeccion() {
    document.getElementById("menu").style.display = "block";
    document.querySelector(".nav").style.visibility = "visible";
    document.querySelector("footer").style.display = "block";
    document.getElementById("seccion2").style.display = "none";
}
function agregarAlCarrito(){
    let encontrado = false;
    for(let i = 0; i < carrito.length; i++){
        if(carrito[i].titulo == productoActual.titulo){
            carrito[i].cantidad++;
            encontrado = true;
            break;
        }
    }
    if(!encontrado){
        carrito.push({
            imagen: productoActual.imagen,
            titulo: productoActual.titulo,
            descripcion: productoActual.descripcion,
            precio: productoActual.precio,
            cantidad: 1
        });
    }
    actualizarCarrito();
    localStorage.setItem(
    "carrito",
    JSON.stringify(carrito));
    alert("Producto agregado al carrito 🛒");
}
function actualizarCarrito(){
    let lista = document.getElementById("listaCarrito");
    lista.innerHTML = "";
    let total = 0;
    for(let i = 0; i < carrito.length; i++){
        lista.innerHTML += `
        <div class="item-carrito">
            <img src="${carrito[i].imagen}">
            <div>
                <h3>${carrito[i].titulo} x ${carrito[i].cantidad}</h3>
                <p>${carrito[i].descripcion}</p>
                <p>${carrito[i].precio}</p>
            </div>
        </div>
        `;
        total += 
        parseInt(carrito[i].precio.replace(/[^0-9]/g, '')) * carrito[i].cantidad;
    }
    if(carrito.length == 0){
        document.getElementById("vacio").style.display = "block";
        document.getElementById("listaCarrito").style.display = "none";
        document.getElementById("totalCarrito").style.display = "none";
        document.getElementById("botlimp").style.display = "none";
        document.getElementById("botped").style.display = "none";
        document.getElementById("listbot").style.display = "none";
    }else{
        document.getElementById("vacio").style.display = "none";
        document.getElementById("listaCarrito").style.display = "block";
        document.getElementById("totalCarrito").style.display = "block";
        document.getElementById("botlimp").style.display = "block";
        document.getElementById("botped").style.display = "block";
        document.getElementById("listbot").style.display = "block";
    }
let contadorTotal = 0;
for(let i = 0; i < carrito.length; i++){
    contadorTotal += carrito[i].cantidad;
}
document.getElementById("contadorCarrito").innerText = contadorTotal;
document.getElementById("totalCarrito").innerText = "Total: $" + total + " MXN";
}

function limpiarcarrito(){
    carrito = [];
    localStorage.removeItem("carrito");
    actualizarCarrito();
}
function abrirCarrito(){
    document.getElementById("menu").style.display = "none";
    document.getElementById("seccion2").style.display = "none";
    document.querySelector("footer").style.display = "none";
    document.querySelector(".nav").style.visibility = "hidden";
    document.getElementById("carritoCompleto").style.display = "block";
}
function cerrarCarrito(){
    document.getElementById("carritoCompleto").style.display = "none";
    document.getElementById("menu").style.display = "block";
    document.querySelector(".nav").style.visibility = "visible";
    document.querySelector("footer").style.display = "block";
}
window.onload = function(){

    actualizarCarrito();

    const parametros =
    new URLSearchParams(window.location.search);

    if(parametros.get("carrito") == "true"){

        abrirCarrito();
    }
}
function limpiarcarriwi(){
    carrito = [];
    localStorage.removeItem("carrito");
}
function irAEnvios(){
    window.location.href = "envios.html";
}
window.onload = function(){
const form = document.getElementById("pedidooo");

if(form){

    form.addEventListener("submit", function(event){

        event.preventDefault();

        let total = 0;

        for(let i = 0; i < carrito.length; i++){

            total +=
            parseInt(
                carrito[i].precio.replace(/[^0-9]/g,'')
            ) * carrito[i].cantidad;

        }
        let subtotal = 0;

for(let i = 0; i < carrito.length; i++){

    subtotal +=
    parseInt(
        carrito[i].precio.replace(/[^0-9]/g,'')
    ) * carrito[i].cantidad;
}
let envio = 80;
        const parametros = {

            nombre:
            document.getElementById("name").value,

            email:
            document.getElementById("email").value,

            simple:
            document.getElementById("simple").value,

            dir:
            document.getElementById("dir").value,

            tel:
            document.getElementById("tel").value,

            fecha:
            document.getElementById("fecha").value,

            myDate:
            document.getElementById("myDate").value,

            orders:
            carrito,

            subtotal:
            subtotal,

            envio:
            envio,

            total:
            subtotal+envio,
        };
        emailjs.send(

    "service_jc4ub68",

    "template_ytmludx",

    parametros

)

.then(function(){
    console.log("Entró al THEN");

    alert("Pedido enviado correctamente 🍰");

    console.log("Antes de limpiar");

    limpiarcarriwi();

    console.log("Después de limpiar");

    window.location.href = "index.html";
})

.catch(function(error){

    console.log("STATUS:", error.status);
    console.log("TEXT:", error.text);
    console.log(error);

});

    });

}
}