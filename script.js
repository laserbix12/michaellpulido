
let temaBtn = document.getElementById('temaBtn');

temaBtn.onclick = function() {
  document.body.classList.toggle('dark');
};

const nombreInput = document.getElementById("nombreInput");
const saludarBtn = document.getElementById("saludarBtn");
const mensaje = document.getElementById("mensaje");

saludarBtn.addEventListener("click", () => {
  const nombre = nombreInput.value.trim();

  if (nombre === "") {
    mensaje.textContent = "Por favor, escribe tu nombre.";
    mensaje.style.color = "#d9534f"; 
  } else {
    mensaje.textContent = `¡Hola, ${nombre}! como estas😊`;
    mensaje.style.color = "#333"; 
  }
});
// ==== MOSTRAR / OCULTAR IMAGEN ====
const mostrarBtn = document.getElementById("mostrarBtn");
const foto = document.getElementById("foto");

mostrarBtn.addEventListener("click", () => {
  if (foto.style.display === "none" || foto.style.display === "") {
    // Mostrar imagen y cambiar texto del botón
    foto.style.display = "block";
    foto.src = `https://picsum.photos/400?random=${Math.floor(Math.random() * 1000)}`;
    mostrarBtn.textContent = "Ocultar imagen";
  } else {
    // Ocultar imagen y restaurar texto del botón
    foto.style.display = "none";
    mostrarBtn.textContent = "Mostrar imagen";
  }
});
// ==== CONTADOR DE LIKES ====
const likeBtn = document.getElementById("likeBtn");
const contador = document.getElementById("contador");
let likes = 0;

likeBtn.addEventListener("click", () => {
  likes++; // Incrementa el contador
  contador.textContent = `Likes: ${likes}`; // Actualiza el texto
});
