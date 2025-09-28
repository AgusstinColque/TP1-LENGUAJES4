// app.js
function subirImagen() {
    // Obtener el elemento input file
    const fileInput = document.getElementById('fileInput');
    const statusText = document.getElementById('status');
    const previewSection = document.getElementById('preview-section');
    const errorMessage = document.getElementById('error-message');
    
    // Obtener el archivo seleccionado
    const file = fileInput.files[0];
    
    // Limpiar mensajes de error previos
    errorMessage.classList.add('hidden');
    
    if (file) {
        // Validar que sea una imagen usando la API File
        if (file.type.startsWith('image/')) {
            // Es una imagen válida
            statusText.textContent = 'Archivo seleccionado correctamente';
            statusText.style.color = '#4CAF50';
            
            // Mostrar información del archivo
            mostrarInformacionArchivo(file);
            
            // Crear vista previa usando FileReader
            const reader = new FileReader();
            reader.onload = function(e) {
                const imagePreview = document.getElementById('imagePreview');
                imagePreview.src = e.target.result;
                previewSection.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
            
        } else {
            // No es una imagen válida
            statusText.textContent = 'Error: El archivo no es una imagen';
            statusText.style.color = '#d00';
            errorMessage.classList.remove('hidden');
            previewSection.classList.add('hidden');
        }
    } else {
        // No se seleccionó archivo
        statusText.textContent = 'Ningún archivo seleccionado';
        statusText.style.color = '#666';
        previewSection.classList.add('hidden');
    }
}

function mostrarInformacionArchivo(file) {
    // Mostrar nombre del archivo
    document.getElementById('fileName').textContent = file.name;
    
    // Mostrar tamaño del archivo
    const sizeInKB = (file.size / 1024).toFixed(2);
    document.getElementById('fileSize').textContent = sizeInKB + ' KB';
    
    // Mostrar tipo de archivo
    document.getElementById('fileType').textContent = file.type;
}

// Evento para cuando se cambie el input file
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('fileInput');
    fileInput.addEventListener('change', function() {
        // Actualizar automáticamente cuando se seleccione un archivo
        subirImagen();
    });
});