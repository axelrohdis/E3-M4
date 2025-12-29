// Selección de elementos principales
const imagenPrincipal = document.querySelector('#imagen-principal');
const contenedorImagenPrincipal = document.querySelector('#imagen-principal-container');
const thumbnails = document.querySelectorAll('.thumbnail');

// Iterar sobre cada thumbnail
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener('click', () => {
    // Actualizar imagen principal
    imagenPrincipal.src = thumbnail.src;

    // Obtener texto alternativo para el pie de foto
    const descripcion = thumbnail.alt;

    // Verificar si ya existe un pie de foto y eliminarlo
    const pieDeFotoExistente = document.querySelector('#pie-de-foto');
    if (pieDeFotoExistente) {
      pieDeFotoExistente.remove();
    }

    // Crear nuevo pie de foto
    const pieDeFoto = document.createElement('p');
    pieDeFoto.id = 'pie-de-foto';
    pieDeFoto.textContent = descripcion;

    // Añadir el pie de foto al contenedor
    contenedorImagenPrincipal.appendChild(pieDeFoto);
  });
});
