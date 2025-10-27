class Club {
  constructor(nombre, tema, descripcion) {
    this.id = Date.now() + Math.random();
    this.nombre = nombre;
    this.tema = tema;
    this.descripcion = descripcion || 'Sin descripción';
    this.miembros = Math.floor(Math.random() * 30) + 5;
    this.fecha = new Date().toLocaleDateString();
  }

  unirse() {
    this.miembros++;
  }
}

let clubes = [
  new Club('Los Dragones Lectores', 'Fantasía', 'Club para amantes de mundos mágicos y aventuras épicas'),
  new Club('Misterio en la Biblioteca', 'Misterio', 'Resolvemos enigmas literarios cada semana')
];


const form = document.getElementById('club-form');
const lista = document.getElementById('listaclubs');
const filtroNombre = document.getElementById('filtro-nombre');
const filtroGenero = document.getElementById('filtro-genero');
const btnLimpiar = document.getElementById('btn-limpiar');
const totalClubes = document.getElementById('total-clubes');
const tablaStats = document.getElementById('tabla-estadisticas');


function mostrarClubes(clubesMostrar = null) {

  if (clubesMostrar === null) {
    clubesMostrar = clubes;
  }
  
  lista.innerHTML = '';
  totalClubes.textContent = clubesMostrar.length;

  if (clubesMostrar.length === 0) {
    lista.innerHTML = '<li class="mensaje-vacio">No se encontraron clubes</li>';
    actualizarEstadisticas();
    return;
  }

  clubesMostrar.forEach(club => {
    const li = document.createElement('li');
    li.className = 'club-item';
    li.innerHTML = `
      <div class="club-header">
        <h3>${club.nombre}</h3>
        <span class="club-badge">${club.tema}</span>
      </div>
      <p class="club-descripcion">${club.descripcion}</p>
      <div class="club-info">
        <span>👥 ${club.miembros} miembros</span>
        <span>📅 Creado: ${club.fecha}</span>
      </div>
      <div class="club-acciones">
        <button class="btn-unirse" onclick="unirseClub(${club.id})">
          👋 Unirse al club
        </button>
        <button class="btn-eliminar" onclick="eliminarClub(${club.id})">
          🗑️ Eliminar
        </button>
      </div>
    `;
    lista.appendChild(li);
  });

  actualizarEstadisticas();
}


function unirseClub(id) {
  const club = clubes.find(c => c.id === id);
  if (club) {
    club.unirse();

    const hayFiltros = filtroNombre.value.trim() !== '' || filtroGenero.value !== '';
    if (hayFiltros) {
      filtrarClubes();
    } else {
      mostrarClubes();
    }
    alert(`✅ ¡Te has unido a "${club.nombre}"! Ahora son ${club.miembros} miembros.`);
  }
}

function eliminarClub(id) {
  if (confirm('⚠️ ¿Estás seguro de eliminar este club?')) {
    clubes = clubes.filter(club => club.id !== id);
    const hayFiltros = filtroNombre.value.trim() !== '' || filtroGenero.value !== '';
    if (hayFiltros) {
      filtrarClubes();
    } else {
      mostrarClubes();
    }
  }
}


function filtrarClubes() {
  const textoNombre = filtroNombre.value.toLowerCase();
  const genero = filtroGenero.value;

  let resultado = clubes;


  if (textoNombre) {
    resultado = resultado.filter(club => 
      club.nombre.toLowerCase().includes(textoNombre)
    );
  }


  if (genero) {
    resultado = resultado.filter(club => club.tema === genero);
  }

  mostrarClubes(resultado);
}


function actualizarEstadisticas() {
  const estadisticas = {};


  clubes.forEach(club => {
    if (!estadisticas[club.tema]) {
      estadisticas[club.tema] = {
        cantidad: 0,
        miembros: 0
      };
    }
    estadisticas[club.tema].cantidad++;
    estadisticas[club.tema].miembros += club.miembros;
  });


  if (Object.keys(estadisticas).length === 0) {
    tablaStats.innerHTML = '<tr><td colspan="3" class="mensaje-vacio">No hay datos disponibles</td></tr>';
    return;
  }

  tablaStats.innerHTML = '';
  for (const [genero, datos] of Object.entries(estadisticas)) {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td><strong>${genero}</strong></td>
      <td>${datos.cantidad}</td>
      <td>${datos.miembros}</td>
    `;
    tablaStats.appendChild(fila);
  }
}


form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const nombre = document.getElementById('club-nombre').value.trim();
  const tema = document.getElementById('club-tema').value;
  const descripcion = document.getElementById('club-descripcion').value.trim();
  
  if (nombre && tema) {
    const nuevoClub = new Club(nombre, tema, descripcion);
    clubes.push(nuevoClub);
    
    form.reset();
    

    filtroNombre.value = '';
    filtroGenero.value = '';
    
    mostrarClubes();
    
    alert('✅ ¡Club creado exitosamente!');
  }
});


filtroNombre.addEventListener('input', filtrarClubes);


filtroGenero.addEventListener('change', filtrarClubes);


btnLimpiar.addEventListener('click', function() {
  filtroNombre.value = '';
  filtroGenero.value = '';
  mostrarClubes();
});


mostrarClubes();