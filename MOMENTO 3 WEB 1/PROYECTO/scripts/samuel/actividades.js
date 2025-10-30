const URL_API = 'https://apis.scrimba.com/bored/api/activity';

const MAPA_TIPOS = {
    education: 'Educación',
    recreational: 'Recreativa',
    social: 'Social',
    diy: 'Manualidades',
    charity: 'Solidaria',
    cooking: 'Cocina',
    relaxation: 'Relajación',
    music: 'Música',
    busywork: 'Productiva'
};

document.addEventListener('DOMContentLoaded', () => {
    const botonActividad = document.getElementById('boton-actividad');
    const panelEstado = document.getElementById('panel-estado');
    const tarjetaActividad = document.getElementById('tarjeta-actividad');
    const textoActividad = document.getElementById('texto-actividad');
    const tipoActividad = document.getElementById('tipo-actividad');
    const participantesActividad = document.getElementById('participantes-actividad');
    const accesibilidadActividad = document.getElementById('accesibilidad-actividad');

    if (!botonActividad || !panelEstado || !tarjetaActividad || !textoActividad ||
        !tipoActividad || !participantesActividad || !accesibilidadActividad) {
        console.error('No se encontraron los elementos necesarios en el DOM para la vista de Samuel.');
        return;
    }

    const mostrarCarga = (mensaje) => {
        panelEstado.className = 'indicador-carga';
        panelEstado.style.display = 'flex';
        panelEstado.innerHTML = `
            <span>${mensaje}</span>
            <div class="punto"></div>
            <div class="punto"></div>
            <div class="punto"></div>
        `;
    };

    const ocultarEstado = () => {
        panelEstado.style.display = 'none';
        panelEstado.innerHTML = '';
    };

    const mostrarError = (mensaje) => {
        panelEstado.style.display = 'block';
        panelEstado.className = 'mensaje-error';
        panelEstado.innerHTML = `
            <h3>❌ Error</h3>
            <p>${mensaje}</p>
        `;
        tarjetaActividad.style.display = 'none';
    };

    const traducirTipo = (tipo) => MAPA_TIPOS[tipo] || tipo.charAt(0).toUpperCase() + tipo.slice(1);

    const cargarActividad = async () => {
        try {
            mostrarCarga('Buscando actividad');
            const respuesta = await fetch(`${URL_API}?cache=${Date.now()}`, { cache: 'no-store' });
            if (!respuesta.ok) {
                throw new Error(`Respuesta no válida: ${respuesta.status}`);
            }
            const datos = await respuesta.json();

            textoActividad.textContent = datos.activity;
            tipoActividad.textContent = traducirTipo(datos.type);
            participantesActividad.textContent = datos.participants;
            accesibilidadActividad.textContent = Number(datos.accessibility).toFixed(2);

            tarjetaActividad.style.display = '';
            ocultarEstado();
        } catch (error) {
            console.error('[Samuel] Error al cargar actividad', error);
            mostrarError('No pudimos obtener una actividad en este momento. Intenta nuevamente dentro de unos segundos.');
        }
    };

    botonActividad.addEventListener('click', cargarActividad);
    cargarActividad();
});
