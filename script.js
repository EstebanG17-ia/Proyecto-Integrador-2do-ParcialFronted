const cuadro = document.getElementById("contenidoBackend");

/*==========================
      HISTORIA
==========================*/

async function cargarHistoria(){

    const respuesta = await fetch("http://127.0.0.1:8000/historia");

    const datos = await respuesta.json();

    let html = `
        <h2>${datos.titulo}</h2>
    `;

    datos.secciones.forEach(seccion=>{

        html += `

            <h3>${seccion.titulo}</h3>

            <p>${seccion.descripcion}</p>

        `;

    });

    cuadro.innerHTML = html;

}

/*==========================
      TROFEOS
==========================*/

async function cargarTrofeos(){

    const respuesta = await fetch("http://127.0.0.1:8000/trofeos");

    const datos = await respuesta.json();

    let html = `

        <h2>${datos.titulo}</h2>

        <h3>🏆 Títulos Nacionales</h3>

        <ul class="list-group mb-4">

    `;

    datos.nacionales.forEach(titulo=>{

        html += `

            <li class="list-group-item">

                ${titulo}

            </li>

        `;

    });

    html += `

        </ul>

        <h3>🌍 Títulos Internacionales</h3>

        <ul class="list-group">

    `;

    datos.internacionales.forEach(titulo=>{

        html += `

            <li class="list-group-item">

                ${titulo}

            </li>

        `;

    });

    html += "</ul>";

    cuadro.innerHTML = html;

}

/*==========================
      LEYENDAS
==========================*/

async function cargarLeyendas(){

    const respuesta = await fetch("http://127.0.0.1:8000/leyendas");

    const datos = await respuesta.json();

    let html = `

        <h2>${datos.titulo}</h2>

        <p>${datos.introduccion}</p>

    `;

    datos.jugadores.forEach(jugador=>{

        html += `

            <div class="jugador">

                <h5>⚽ ${jugador.nombre}</h5>

                <p>${jugador.descripcion}</p>

            </div>

        `;

    });

    cuadro.innerHTML = html;

}