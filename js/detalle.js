const API_DETALLE_BASE = "https://dragonball-api.com/api/characters/";
const TARGET_ELEMENT = document.getElementById("vista-detalle"); 

function generarFilaDetalle(etiqueta, dato) {
    return `
        <div class="detalle-fila"> <strong class="detalle-titulo">${etiqueta}</strong> <span class="detalle-valor">${dato || 'N/A'}</span> </div>
    `;
}


async function obtenerYMostrarDetalle() { 
    const urlBusqueda = new URLSearchParams(window.location.search);
    const idPersonaje = urlBusqueda.get('id'); 

    if (!idPersonaje) {
        TARGET_ELEMENT.innerHTML = `<p style="color:red; text-align:center;">❌ ID no válido.</p>`;
        return;
    }
    
    try {
        const urlFetch = API_DETALLE_BASE + idPersonaje; 
        const respuesta = await fetch(urlFetch);

        if (!respuesta.ok) {
            throw new Error(`Fallo de solicitud: ${respuesta.status}`);
        }
        
        const objetoPersonaje = await respuesta.json(); 
        
        renderizarConTemplate(objetoPersonaje); 

    } catch (error) {
        console.error("Error en el detalle:", error);
        TARGET_ELEMENT.innerHTML = `<p style="color:red; text-align:center;"> Error al obtener el detalle.</p>`;
    }
}

function renderizarConTemplate(p) {

    const filasStats = `
        ${generarFilaDetalle('BASE KI', p.ki)}
        ${generarFilaDetalle('MAX KI', p.maxKi)}
        ${generarFilaDetalle('ID', p.id)}
    `;

    let planetaHTML = '';
    if (p.originPlanet) {
        const planeta = p.originPlanet;
        planetaHTML = `
            <div class="seccion-planeta"> <h3 class="titulo-planeta-principal">Planeta de origen</h3>
                <div class="planeta-contenido">
                    <div class="info-planeta">
                        <img src="${planeta.image}" alt="Planeta ${planeta.name}" class="imagen-planeta">
                        <div class="texto-planeta">
                            <h5 class="nombre-personaje-planeta">${p.name}</h5>
                            <strong class="nombre-planeta-rojo">${(planeta.name || 'Planeta Desconocido').toUpperCase()}</strong>
                            <p class="descripcion-planeta">${planeta.description || 'Descripción no disponible.'}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    let transformacionesHTML = `
        <h3 class="titulo-transformaciones">Transformaciones: No disponibles</h3>
    `;
    if (p.transformations && p.transformations.length > 0) {
        const tarjetasTransformacion = p.transformations.map(t => `
            <div class="tarjeta-transformacion"> <img src="${t.image}" alt="${t.name}">
                <p class="nombre-transformacion">${t.name}</p>
                <p class="ki-transformacion">Ki: ${t.ki || 'N/A'}</p>
            </div>
        `).join('');

        transformacionesHTML = `
            <h3 class="titulo-transformaciones">Transformaciones de ${p.name}</h3>
            <div class="cuadrilla-transformaciones">${tarjetasTransformacion}</div> `;
    }


    const templateFinal = `
        <div class="seccion-heroe"> <img src="${p.image}" alt="${p.name}" class="imagen-principal"> <div class="info-derecha">
                <h3 class="nombre-en-panel">${p.name}</h3>
                <p class="subtitulo-panel">
                    ${p.race || 'N/A'} - ${p.gender || 'N/A'} - ${p.affiliation || 'N/A'}
                </p>

                <div class="detalle-info-basica"> ${filasStats}
                </div>
                
                <p class="descripcion">${p.description || 'Descripción no disponible.'}</p> </div>
        </div>

        ${planetaHTML}
        ${transformacionesHTML}
        
        <button class="boton-volver" onclick="window.location.href = '../index.html'"> 
            Volver 
        </button>
    `;

    TARGET_ELEMENT.innerHTML = templateFinal;
}

document.addEventListener('DOMContentLoaded', obtenerYMostrarDetalle);