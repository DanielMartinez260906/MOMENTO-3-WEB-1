const entradaBusqueda = document.getElementById('entrada-busqueda');
const botonBuscar = document.getElementById('boton-buscar');
const botonAleatorio = document.getElementById('boton-aleatorio');
const panelEstado = document.getElementById('panel-estado');
const contenedorResultados = document.getElementById('contenedor-resultados');

const TIPOS_TRADUCCION = {
    hp: 'PS',
    attack: 'Ataque',
    defense: 'Defensa',
    'special-attack': 'At. Especial',
    'special-defense': 'Def. Especial',
    speed: 'Velocidad'
};

function numeroAleatorioPokemon() {
    return Math.floor(Math.random() * 898) + 1;
}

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
    contenedorResultados.innerHTML = `
        <div class="mensaje-error">
            <h3>❌ Ups...</h3>
            <p>${mensaje}</p>
            <button class="boton" type="button" onclick="consultarAleatorio()">Probar con otro Pokémon</button>
        </div>
    `;
}

function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function renderizarPokemon(pokemon) {
    const spriteOficial = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;
    const tipos = pokemon.types
        .map((entrada) => `<span class="etiqueta-tipo ${entrada.type.name}">${capitalizar(entrada.type.name)}</span>`)
        .join('');

    const estadisticas = pokemon.stats
        .map((stat) => {
            const porcentaje = Math.min(100, Math.round((stat.base_stat / 255) * 100));
            const etiqueta = TIPOS_TRADUCCION[stat.stat.name] || capitalizar(stat.stat.name.replace('-', ' '));
            return `
                <div class="fila-estadistica">
                    <span class="nombre-estadistica">${etiqueta}</span>
                    <div class="contenedor-barra">
                        <div class="barra-estadistica">
                            <div class="relleno-estadistica" style="width: ${porcentaje}%"></div>
                        </div>
                        <span class="valor-estadistica">${stat.base_stat}</span>
                    </div>
                </div>
            `;
        })
        .join('');

    const habilidades = pokemon.abilities
        .map((entrada) => `<span class="etiqueta-habilidad">${capitalizar(entrada.ability.name.replace('-', ' '))}</span>`)
        .join('');

    contenedorResultados.innerHTML = `
        <article class="tarjeta-pokemon">
            <div class="encabezado-pokemon">
                <h2>${capitalizar(pokemon.name)}</h2>
                <span class="identificador-pokemon">#${String(pokemon.id).padStart(3, '0')}</span>
            </div>
            <div class="imagen-pokemon">
                <img src="${spriteOficial}" alt="${capitalizar(pokemon.name)}">
            </div>
            <div class="listado-informacion">
                <div class="fila-informacion">
                    <span class="etiqueta">Altura:</span>
                    <span class="valor">${(pokemon.height / 10).toFixed(1)} m</span>
                </div>
                <div class="fila-informacion">
                    <span class="etiqueta">Peso:</span>
                    <span class="valor">${(pokemon.weight / 10).toFixed(1)} kg</span>
                </div>
                <div class="fila-informacion">
                    <span class="etiqueta">Tipos:</span>
                    <span class="valor tipos">${tipos}</span>
                </div>
                <div class="fila-informacion">
                    <span class="etiqueta">Experiencia base:</span>
                    <span class="valor">${pokemon.base_experience}</span>
                </div>
            </div>
            <div class="bloque-estadisticas">
                <h3>Estadísticas</h3>
                ${estadisticas}
            </div>
            <div class="bloque-habilidades">
                <h3>Habilidades</h3>
                <div class="lista-habilidades">${habilidades}</div>
            </div>
        </article>
    `;
}

async function consultarPokemon(termino) {
    if (!termino) {
        mostrarError('Escribe el nombre o el número del Pokémon.');
        return;
    }

    try {
        mostrarCarga('Buscando Pokémon');
        const parametro = String(termino).toLowerCase();
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${parametro}`);
        if (!respuesta.ok) {
            throw new Error('Pokémon no encontrado');
        }
        const datos = await respuesta.json();
        ocultarEstado();
        renderizarPokemon(datos);
    } catch (error) {
        ocultarEstado();
        mostrarError('No encontramos ese Pokémon. Intenta con otro nombre o número.');
        console.error(error);
    }
}

async function consultarAleatorio() {
    const numero = numeroAleatorioPokemon();
    await consultarPokemon(numero);
}

function prepararEventos() {
    botonBuscar?.addEventListener('click', () => {
        consultarPokemon(entradaBusqueda.value.trim());
    });

    botonAleatorio?.addEventListener('click', consultarAleatorio);

    entradaBusqueda?.addEventListener('keydown', (evento) => {
        if (evento.key === 'Enter') {
            consultarPokemon(entradaBusqueda.value.trim());
        }
    });

    consultarAleatorio();
}

document.addEventListener('DOMContentLoaded', prepararEventos);
