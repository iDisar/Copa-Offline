// =========================================
// 1. ZONA FÁCIL DE EDITAR
// =========================================

// Link de YouTube del sorteo (cuando lo tengas, pégalo entre las comillas)
const YOUTUBE_SORTEO_URL = "";

// 6 equipos (Cupo 1: Borreguitos City con foto individual por jugador)
// Guarda las fotos en img/ (ej. img/borreguitos-city.jpg, img/borreguitos-luis.jpg)
const EQUIPOS = [
  {
    nombre: "Borreguitos City",
    foto: "img/borreguitos-city.jpg",
    jugadores: [
      { nombre: "Luis Sánchez Rodriguez", foto: "img/borreguitos-luis.jpg" },
      { nombre: "Sergio Becerril", foto: "img/borreguitos-sergio.jpg" },
      { nombre: "Ricardo Gomez", foto: "img/borreguitos-ricardo.jpg" },
      { nombre: "Iker Sierra", foto: "img/borreguitos-iker.jpg" },
      { nombre: "Diego Zendejas", foto: "img/borreguitos-diego.jpg" }
    ]
  },
  {
    nombre: "Sport Matosoide fc",
    foto: "",
    jugadores: [
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" }
    ]
  },
  {
    nombre: "Por definirse",
    foto: "",
    jugadores: [
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" }
    ]
  },
  {
    nombre: "Por definirse",
    foto: "",
    jugadores: [
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" }
    ]
  },
  {
    nombre: "Por definirse",
    foto: "",
    jugadores: [
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" }
    ]
  },
  {
    nombre: "Por definirse",
    foto: "",
    jugadores: [
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" },
      { nombre: "Por definirse", foto: "" }
    ]
  }
];

// Tablas de posiciones divididas en Grupo A y Grupo B
const GRUPOS_POSICIONES = [
  {
    nombre: "Grupo A",
    equipos: [
      { equipo: "Por definirse", pj: "Por definirse", pg: "Por definirse", pe: "Por definirse", pp: "Por definirse", pts: "Por definirse" },
      { equipo: "Por definirse", pj: "Por definirse", pg: "Por definirse", pe: "Por definirse", pp: "Por definirse", pts: "Por definirse" },
      { equipo: "Por definirse", pj: "Por definirse", pg: "Por definirse", pe: "Por definirse", pp: "Por definirse", pts: "Por definirse" }
    ]
  },
  {
    nombre: "Grupo B",
    equipos: [
      { equipo: "Por definirse", pj: "Por definirse", pg: "Por definirse", pe: "Por definirse", pp: "Por definirse", pts: "Por definirse" },
      { equipo: "Por definirse", pj: "Por definirse", pg: "Por definirse", pe: "Por definirse", pp: "Por definirse", pts: "Por definirse" },
      { equipo: "Por definirse", pj: "Por definirse", pg: "Por definirse", pe: "Por definirse", pp: "Por definirse", pts: "Por definirse" }
    ]
  }
];

// =========================================
// 2. LÓGICA DEL SITIO
// =========================================

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Activar botón de YouTube si ya pegaste el link arriba
const youtubeLink = document.getElementById("youtubeLink");
if (YOUTUBE_SORTEO_URL.trim() !== "") {
  youtubeLink.href = YOUTUBE_SORTEO_URL;
  youtubeLink.textContent = "Ir al Directo en YouTube";
  youtubeLink.classList.remove("disabled-link");
}

// Modal del Sorteo
const sorteoModal = document.getElementById("sorteoModal");
document.getElementById("openSorteoBtn").addEventListener("click", () => {
  sorteoModal.classList.add("active");
});
document.getElementById("closeSorteoBtn").addEventListener("click", () => {
  sorteoModal.classList.remove("active");
});
sorteoModal.addEventListener("click", (e) => {
  if (e.target === sorteoModal) sorteoModal.classList.remove("active");
});

// Contadores regresivos
function actualizarContador(fechaObjetivo, prefix) {
  const ahora = new Date().getTime();
  const distancia = fechaObjetivo - ahora;

  if (distancia <= 0) {
    document.getElementById(`${prefix}-days`).textContent = "00";
    document.getElementById(`${prefix}-hours`).textContent = "00";
    document.getElementById(`${prefix}-minutes`).textContent = "00";
    document.getElementById(`${prefix}-seconds`).textContent = "00";
    return;
  }

  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

  document.getElementById(`${prefix}-days`).textContent = String(dias).padStart(2, "0");
  document.getElementById(`${prefix}-hours`).textContent = String(horas).padStart(2, "0");
  document.getElementById(`${prefix}-minutes`).textContent = String(minutos).padStart(2, "0");
  document.getElementById(`${prefix}-seconds`).textContent = String(segundos).padStart(2, "0");
}

// Fechas (hora CDMX -06:00)
const fechaTorneo = new Date("2027-01-10T09:00:00-06:00").getTime();
const fechaSorteo = new Date("2027-01-08T20:00:00-06:00").getTime();

setInterval(() => {
  actualizarContador(fechaTorneo, "t");
  actualizarContador(fechaSorteo, "s");
}, 1000);
actualizarContador(fechaTorneo, "t");
actualizarContador(fechaSorteo, "s");

// Iniciales para jugadores sin foto aún
function obtenerIniciales(nombre) {
  if (!nombre || nombre === "Por definirse") return "?";
  const partes = nombre.trim().split(" ").filter(Boolean);
  return (partes[0][0] + (partes[1] ? partes[1][0] : "")).toUpperCase();
}

// Modal de Equipo con foto del equipo y foto individual de cada jugador
const teamModal = document.getElementById("teamModal");
const closeTeamBtn = document.getElementById("closeTeamBtn");
const teamModalImg = document.getElementById("teamModalImg");
const teamModalBadge = document.getElementById("teamModalBadge");
const teamModalName = document.getElementById("teamModalName");
const teamModalPlayers = document.getElementById("teamModalPlayers");
const teamPhotoBox = document.querySelector(".team-photo-box");

function cerrarTeamModal() {
  teamModal.classList.remove("active");
}
closeTeamBtn.addEventListener("click", cerrarTeamModal);
teamModal.addEventListener("click", (e) => {
  if (e.target === teamModal) cerrarTeamModal();
});

// Renderizar tarjetas grandes de los 6 equipos
const teamsContainer = document.getElementById("teamsContainer");
teamsContainer.innerHTML = "";
EQUIPOS.forEach((equipo, index) => {
  const card = document.createElement("div");
  card.className = "team-card";

  const coverHTML = equipo.foto
    ? `<img src="${equipo.foto}" alt="Foto de ${equipo.nombre}" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=&quot;team-photo-placeholder&quot;>Sube tu foto en ${equipo.foto}</div>';" />`
    : `<div class="team-photo-placeholder">Foto por definirse</div>`;

  card.innerHTML = `
    <div class="team-card-cover">${coverHTML}</div>
    <div class="team-card-body">
      <div class="team-card-info">
        <small>Cupo ${index + 1}</small>
        <h3>${equipo.nombre}</h3>
        <span>${equipo.jugadores.length} jugadores</span>
      </div>
      <div class="team-card-cta">Ver plantilla ➔</div>
    </div>
  `;

  card.addEventListener("click", () => {
    teamModalBadge.textContent = `CUPO ${index + 1}`;
    teamModalName.textContent = equipo.nombre;

    teamPhotoBox.querySelectorAll(".team-photo-placeholder").forEach((el) => el.remove());
    if (equipo.foto) {
      teamModalImg.style.display = "block";
      teamModalImg.src = equipo.foto;
      teamModalImg.alt = `Foto de ${equipo.nombre}`;
      teamModalImg.onerror = () => {
        teamModalImg.style.display = "none";
        const ph = document.createElement("div");
        ph.className = "team-photo-placeholder";
        ph.textContent = `Sube tu foto en ${equipo.foto}`;
        teamPhotoBox.appendChild(ph);
      };
    } else {
      teamModalImg.style.display = "none";
      const ph = document.createElement("div");
      ph.className = "team-photo-placeholder";
      ph.textContent = "Foto del equipo por definirse";
      teamPhotoBox.appendChild(ph);
    }

    teamModalPlayers.innerHTML = "";
    equipo.jugadores.forEach((jugador) => {
      const li = document.createElement("li");
      li.className = "player-card";
      const iniciales = obtenerIniciales(jugador.nombre);

      const fotoHTML = jugador.foto
        ? `<img src="${jugador.foto}" alt="${jugador.nombre}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=&quot;player-avatar-fallback&quot;>${iniciales}</span>';" />`
        : `<span class="player-avatar-fallback">${iniciales}</span>`;

      li.innerHTML = `
        <div class="player-photo-box">${fotoHTML}</div>
        <div class="player-name">${jugador.nombre}</div>
      `;
      teamModalPlayers.appendChild(li);
    });

    teamModal.classList.add("active");
  });

  teamsContainer.appendChild(card);
});

// Renderizar tablas de posiciones (Grupo A y Grupo B)
const standingsGroups = document.getElementById("standingsGroups");
standingsGroups.innerHTML = "";
GRUPOS_POSICIONES.forEach((grupo) => {
  const card = document.createElement("div");
  card.className = "group-card";
  const rows = grupo.equipos
    .map((f, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${f.equipo}</td>
        <td>${f.pj}</td>
        <td>${f.pg}</td>
        <td>${f.pe}</td>
        <td>${f.pp}</td>
        <td><strong>${f.pts}</strong></td>
      </tr>
    `)
    .join("");
  card.innerHTML = `
    <div class="group-title"><span>${grupo.nombre}</span><small>Top 2 avanzan</small></div>
    <div class="table-wrapper">
      <table class="standings-table">
        <thead><tr><th>#</th><th>Equipo</th><th>PJ</th><th>PG</th><th>PE</th><th>PP</th><th>PTS</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
  standingsGroups.appendChild(card);
});