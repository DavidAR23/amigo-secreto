// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.
// 1. Array para almacenar los nombres
let amigos = [];

// 2. Función para agregar un amigo
function agregarAmigo() {
  const input = document.getElementById('amigo');
  const nombre = input.value.trim();

  if (nombre === '') {
    alert('Por favor, inserte un nombre.');
    return;
  }

  amigos.push(nombre); // agrega el nombre al array
  input.value = ''; // limpia el campo

  actualizarLista(); // muestra la lista actualizada en pantalla
}

// 3. Función para actualizar la lista visible
function actualizarLista() {
  const lista = document.getElementById('listaAmigos');
  lista.innerHTML = ''; // limpia la lista

  amigos.forEach((amigo, index) => {
    const li = document.createElement('li');
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

// 4. Función para sortear amigo secreto
function sortearAmigo() {
  if (amigos.length === 0) {
    alert('No hay amigos en la lista para sortear.');
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indiceAleatorio];

  const resultado = document.getElementById('resultado');
  resultado.innerHTML = `🎉 ¡El amigo secreto es: <strong>${amigoSorteado}</strong>! 🎉`;
}
