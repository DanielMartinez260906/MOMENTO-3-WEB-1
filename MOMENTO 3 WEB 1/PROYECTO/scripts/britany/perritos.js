const botonPerro = document.getElementById('boton-perro');
const panelEstado = document.getElementById('panel-estado');
const contenedorPerro = document.getElementById('contenedor-perro');
const imagenPerro = document.getElementById('imagen-perro');
const textoRaza = document.getElementById('texto-raza');
const listaHistorico = document.getElementById('lista-historico');

const historialRazas = [];

function mostrarCarga(mensaje) {
    panelEstado.className = 'indicador-carga';
    panelEstado.style.display = 'flex';
    panelEstado.innerHTML = `
        <span>${mensaje}</span>
        <div class="punto"></div>
        <div class="punto"></div>
        <div class="punto"></div>
    `;
}

function ocultarEstado() {
    panelEstado.style.display = 'none';
    panelEstado.innerHTML = '';
}

function mostrarError(mensaje) {
    panelEstado.style.display = 'block';
    panelEstado.className = 'mensaje-error';
    panelEstado.innerHTML = `
        <h3>❌ Error</h3>
        <p>${mensaje}</p>
    `;
    contenedorPerro.style.display = 'none';
}

function formatearRaza(descripcion) {
    return descripcion.split('-').map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1)).join(' ');
}

function obtenerNombreRazaDesdeUrl(url) {
    const partes = url.split('/');
    const indiceBreeds = partes.indexOf('breeds');
    if (indiceBreeds === -1 || !partes[indiceBreeds + 1]) {
        return 'Raza desconocida';
    }
    return formatearRaza(partes[indiceBreeds + 1]);
}

function actualizarHistorial(raza) {
    historialRazas.unshift(raza);
    if (historialRazas.length > 6) {
        historialRazas.pop();
    }
    listaHistorico.innerHTML = historialRazas
        .map((item) => `<li>${item}</li>`)
        .join('');
}

async function cargarPerro() {
    try {
        mostrarCarga('Buscando perrito');
        const respuesta = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!respuesta.ok) {
            throw new Error('Respuesta no válida del servidor');
        }
        const datos = await respuesta.json();
        if (datos.status !== 'success') {
            throw new Error('La API no devolvió resultados');
        }

        const raza = obtenerNombreRazaDesdeUrl(datos.message);

        imagenPerro.src = datos.message;
        imagenPerro.alt = `Fotografía de un perro de raza ${raza}`;
        textoRaza.textContent = raza;
        contenedorPerro.style.display = '';

        actualizarHistorial(raza);
        ocultarEstado();
    } catch (error) {
        console.error(error);
        mostrarError('No fue posible obtener una imagen. Inténtalo de nuevo más tarde.');
    }
}

function prepararPagina() {
    botonPerro?.addEventListener('click', cargarPerro);
    cargarPerro();
}

document.addEventListener('DOMContentLoaded', prepararPagina);
