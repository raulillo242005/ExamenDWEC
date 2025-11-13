
// creamos una clase usuario con diferentes atributos e inicializamos las variables con el constructor
class Usuario {
  constructor(id, nombre, edad, activo) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.activo = activo;
    this.fechaRegistro = new Date();
  }
  // creamos un metodo para presentar al usuario retornando una cadena de texto con su nombre, edad y estado si es activo o inactivo
  presentar() {
    return `Hola, soy ${this.nombre}, tengo ${this.edad} años. 
    Actualmente estoy ${this.activo ? "activo" : "inactivo"}.`;
  }
}
// creamos una funcion para generar usuarios aleatorios primero definimos un array vacio de usuarios y un array con nombres de ejemplo
function generarUsuarios(cantidad) {
  const usuarios = [];
  const nombres = ["Raúl", "Eduardo", "Olivera", "Berlinches", "Juanjo", "Dag", "Richi", "Jorge"];

  // recorremos el array para crear usuarios con datos aleatorios y los agregamos al array de usuarios con el metodo push 
  for (let i = 0; i < cantidad; i++) {
    const nombre = nombres[Math.floor(Math.random() * nombres.length)];
    const edad = Math.floor(Math.random() * 50) + 18;
    const activo = Math.random() > 0.5;
    usuarios.push(new Usuario(i + 1, nombre, edad, activo));
  }

  return usuarios;
}
// creamos una funcion para mostrar las tarjetas de los usuarios en el html, cada card mostrara el nombre, la edad, si está activo el usuario o inactivo y llamamos a la funcion presentar
//  para ello seleccionamos el contenedor de tarjetas y lo vaciamos antes de llenarlo de nuevo 
function mostrarTarjetas(usuarios) {
  const contenedor = document.getElementById("contenedor-tarjetas");
  contenedor.innerHTML = "";

  usuarios.forEach(usuario => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");

    tarjeta.innerHTML = `
      <h3>${usuario.nombre}</h3>
      <p>Edad: ${usuario.edad}</p>
      <p class="${usuario.activo ? "activo" : "inactivo"}">
        ${usuario.activo ? " Activo" : " Inactivo"}
      </p>
      <p>${usuario.presentar()}</p>
    `;

    contenedor.appendChild(tarjeta);
  });
}

//  Mostrar el prompt automáticamente al cargar la página
window.addEventListener("load", () => {
  let cantidad = parseInt(prompt("¿Cuántos usuarios deseas generar?"));

  // validamos la entrada del usuario si no es un numero o es menor o igual a 0 mostramos una alerta y salimos de la funcion
  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Por favor, ingresa un número válido mayor que 0.");
    return;
  }
  
  // generamos los usuarios segun la cantidad ingresada por el usuario y mostramos las tarjetas
  const usuarios = generarUsuarios(cantidad);
  mostrarTarjetas(usuarios);
});

// Agregamos un evento al botón para generar usuarios cuando se haga clic

document.getElementById("generar-btn").addEventListener("click", () => {
  let cantidad = parseInt(prompt("¿Cuántos usuarios deseas generar?"));

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Por favor, ingresa un número válido mayor que 0.");
    return;
  }
  
  const usuarios = generarUsuarios(cantidad);
  mostrarTarjetas(usuarios);
});
