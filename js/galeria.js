const API_URL_CATALOGO = "https://dragonball-api.com/api/characters?limit=60";
const CONTENEDOR_GRID_TARGET = document.getElementById("personajes"); 

function manejarMensaje(texto, esError = false) { 
    CONTENEDOR_GRID_TARGET.innerHTML = `<p class="${esError ? 'error-msg' : 'loading-msg'}" style="text-align:center; padding: 20px;">${texto}</p>`;
    
    CONTENEDOR_GRID_TARGET.style.display = esError ? 'block' : 'block'; 
}

async function cargarDatosGaleria() { 
    manejarMensaje("Cargando personajes...");

    try {
        const respuestaHTTP = await fetch(API_URL_CATALOGO); 
        
        if (!respuestaHTTP.ok) {
            throw new Error(`Error en la solicitud: ${respuestaHTTP.status}`);
        }
        
        const datosJSON = await respuestaHTTP.json(); 
        
        CONTENEDOR_GRID_TARGET.innerHTML = ""; 
        CONTENEDOR_GRID_TARGET.style.display = 'grid'; 

        renderizarFichas(datosJSON.items); 
        
    } catch (error) {
        console.error("Fallo de la API:", error);
        manejarMensaje(` Error de conexión o API lenta.`, true);
    }
}


function renderizarFichas(listaPersonajes) {
    listaPersonajes.forEach(p => {
        const fichaElement = document.createElement("div"); 
        fichaElement.classList.add("card"); 
        
      
        const imagenContenedor = document.createElement("div"); 
        imagenContenedor.classList.add("card-imagen-contenedor"); 
        
        const imagen = document.createElement("img");
        imagen.src = p.image;
        imagen.alt = p.name;
        imagenContenedor.appendChild(imagen);
        
        const infoContenedor = document.createElement("div"); 
        infoContenedor.classList.add("card-info"); 
        
        const tituloNombre = document.createElement("h3");
        tituloNombre.textContent = p.name;
        
        const metaDatos = document.createElement("p");
        metaDatos.classList.add("card-raza-genero"); 
        metaDatos.textContent = `${p.race || 'N/A'} - ${p.gender || 'N/A'}`;
        
        const construirFilaInfo = (label, valor) => {
            const pFila = document.createElement("p");
            pFila.classList.add("fila-info"); 
            if (label === 'Total KI') {
                pFila.classList.add("card-ki-total"); 
            }
            pFila.innerHTML = `
                <strong>${label}:</strong> 
                <span class="valor-ki">${valor || 'N/A'}</span>
            `;
            return pFila;
        };

        infoContenedor.appendChild(tituloNombre);
        infoContenedor.appendChild(metaDatos);
        infoContenedor.appendChild(construirFilaInfo('Base KI', p.ki));
        infoContenedor.appendChild(construirFilaInfo('Total KI', p.maxKi));
        infoContenedor.appendChild(construirFilaInfo('Afiliación', p.affiliation || 'Desconocida'));
        
        fichaElement.appendChild(imagenContenedor);
        fichaElement.appendChild(infoContenedor);


        fichaElement.addEventListener("click", () => {
            window.location.href = `html/detalle.html?id=${p.id}`;
        });

        CONTENEDOR_GRID_TARGET.appendChild(fichaElement);
    });
}

cargarDatosGaleria();