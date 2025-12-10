function validarFormulario() {
  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;
  let edad = document.getElementById("edad").value;
  let mensaje = document.getElementById("mensaje");
  let fondo = document.querySelector(".fondo");

  if (nombre === "" || correo === "" || edad === "") {
    mensaje.textContent = "Todos los campos son obligatorios.";
    mensaje.style.color = "red";
    return;
  }

  if (Number(edad) < 18) {
    mensaje.textContent = "Debes ser mayor de 18 años.";
    mensaje.style.color = "red";
    return;
  }

  mensaje.textContent = "Registro exitoso. ¡Bienvenido!";
  mensaje.style.color = "green";

  // quitar blur
  fondo.style.filter = "blur(0px)";
}