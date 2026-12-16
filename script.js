/*
  ============================================
  EDITA AQUÍ TU HISTORIA
  ============================================
  - Cada punto tiene: etiqueta, titulo, texto, foto.
  - Para las fotos, guarda tus imágenes en la carpeta "fotos/" y pon la ruta.
  - Si todavía no tienes una foto, deja "".
  - En "novios" hay 12 meses importantes y 2 detalles entre cada mes.
*/

const recuerdos = [
  { titulo: "Regalo de cumpleaños Tomy", texto: "El collage más hermoso que recibí en mi vida, hecho por una persona más que especial que jamás me abandonó ni tiene pensado hacerlo.", foto: "fotos/recuerdos/images (4).jpg", rareza: "raro" },
  { titulo: "Regalo de cumpleaños de Nu", texto: "Una carta chota que no sé cómo carajos le gusta a la mujer más linda del mundo mundial.", foto: "fotos/recuerdos/images (4).jpg", rareza: "raro" },
  { titulo: "Salida al cine de la última semana", texto: "Este fue el primer cine de novios nuestro; acá fue cuando se rompió el hielo del amor y empezó a desvanecer el de la amistad.", foto: "fotos/recuerdos/images (4).jpg", rareza: "legendario" },
  { titulo: "Día que nos pusimos de novios", texto: "Este fue el día que todo cambió; un día como hoy, un 3 de diciembre de 2025 a las 7:01 de la tarde, con una carta y un beso inolvidable.", foto: "fotos/recuerdos/images (4).jpg", rareza: "legendario" },
  { titulo: "Posición reels", texto: "Esta posición era la que teníamos antes de estar de novios (y que practicamos rara vez en tu casa o en mi cama), en la que, poco disimuladamente, yo siempre buscaba un beso tuyo.", foto: "fotos/recuerdos/images (4).jpg", rareza: "legendario" },
  { titulo: "Vendedores que nos shipeaban", texto: "JAJAJA esto hace referencia a cuando venía un vendedor a vendernos rosas, flores, lo que sea, y nos decían que hacíamos linda pareja (que tenían razón) y nosotros dos nos moríamos de vergüenza sin saber que era recíproco, o lo sería dentro de poco.", foto: "fotos/recuerdos/images (4).jpg", rareza: "piola" },
  { titulo: "Mis amigos", texto: "Escribe aquí este recuerdo...", foto: "fotos/recuerdos/images (4).jpg", rareza: "piola" },
  { titulo: "Observación", texto: "Escribe aquí este recuerdo...", foto: "fotos/recuerdos/images (4).jpg", rareza: "raro" },
  { titulo: "Crisis", texto: "Escribe aquí este recuerdo...", foto: "fotos/recuerdos/images (4).jpg", rareza: "raro" },
  { titulo: "Salvación", texto: "Esto hace referencia al momento horrible que pasamos en nuestras vidas donde lo mejor que teníamos era el otro. Aunque parezca algo triste, es de las cosas más románticas y tiernas que me tocó vivir, al menos a mí, ya que siempre que te veía (y que te veo) siento una caricia al alma.", foto: "fotos/recuerdos/images (4).jpg", rareza: "legendario" }
];

function crearDetallesNovios() {
  // 12 meses cumplidos + 2 detalles entre cada mes (11 espacios x 2 = 22)
  const meses = [
    "Mes 1", "Mes 2", "Mes 3", "Mes 4", "Mes 5", "Mes 6",
    "Mes 7", "Mes 8", "Mes 9", "Mes 10", "Mes 11", "Mes 12"
  ];

  const puntos = [];
  meses.forEach((mes, i) => {
    const n = i + 1;
    puntos.push({
      tipo: "mes",
      etiqueta: `Mes ${n}`,
      titulo: `Cumplimos ${n} ${n === 1 ? "mes" : "meses"}`,
      texto: n === 1
        ? "Acá es donde comenzó todo, acá fue nuestro primer mes, nuestro mes MÁS NOSTÁLGICO, un mes que los dos extrañamos con esas cosas buenas y esas cosas malas que lo embellecían más, como la timidez de tratarnos, la incomodidad de un beso con lengua y el nerviosismo de un cruce de manos. Además de esto, el regalo de este mes fue un vinilo de Artaud, el cual no es casualidad su forma exótica, la cual refleja cómo sos vos: única, inigualable, distinta."
        : `Escribe aquí lo que hicieron o cómo se sintieron en el mes ${n}.`,
      foto: `fotos/novios/mes-${n}.jpg`
    });

    if (n < 12) {
      const detalle1 = n === 1
        ? { titulo: "Primera charla hot", texto: "Un detalle muy importante fue que en Navidad fue nuestra primera charla oficial hot." }
        : { titulo: `Un detalle entre el mes ${n} y ${n + 1}`, texto: "Escribe aquí un detalle bonito de la relación." };
      const detalle2 = n === 1
        ? { titulo: "Jazz y elegantes", texto: "Acá también fuimos a ver jazz por primera vez y subimos las fotos de cómo estábamos vestidos re elegantes." }
        : { titulo: `Otro detalle entre el mes ${n} y ${n + 1}`, texto: "Escribe aquí otro detalle bonito de la relación." };

      puntos.push({
        tipo: "detalle",
        etiqueta: `Detalle ${n}.1`,
        titulo: detalle1.titulo,
        texto: detalle1.texto,
        foto: `fotos/novios/detalle-${n}-1.jpg`
      });
      puntos.push({
        tipo: "detalle",
        etiqueta: `Detalle ${n}.2`,
        titulo: detalle2.titulo,
        texto: detalle2.texto,
        foto: `fotos/novios/detalle-${n}-2.jpg`
      });
    }
  });
  return puntos;
}

const momentosNovios = crearDetallesNovios();

function asegurarModal() {
  let modal = document.getElementById("momento-modal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.id = "momento-modal";
  modal.className = "momento-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="momento-modal-backdrop" data-close="true"></div>
    <div class="momento-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="momento-modal-title">
      <button class="momento-modal-close" type="button" aria-label="Cerrar" data-close="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>
      <p class="momento-modal-etiqueta" id="momento-modal-etiqueta"></p>
      <div class="momento-modal-photo-wrap">
        <img class="momento-modal-photo" id="momento-modal-photo" alt="" />
        <div class="momento-modal-placeholder" id="momento-modal-placeholder">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM4 16l4.2-4.2a1 1 0 0 1 1.4 0L12 14.2l1.9-1.9a1 1 0 0 1 1.4 0L20 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>Agrega tu foto aquí</span>
        </div>
      </div>
      <h3 class="momento-modal-title" id="momento-modal-title"></h3>
      <p class="momento-modal-text" id="momento-modal-text"></p>
    </div>
  `;
  document.body.appendChild(modal);

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close='true']")) cerrarModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) cerrarModal();
  });

  return modal;
}

let ultimoFoco = null;

function abrirModal(momento) {
  const modal = asegurarModal();
  ultimoFoco = document.activeElement;

  modal.querySelector("#momento-modal-etiqueta").textContent = momento.etiqueta || "";
  modal.querySelector("#momento-modal-title").textContent = momento.titulo || "";
  modal.querySelector("#momento-modal-text").textContent = momento.texto || "";

  const img = modal.querySelector("#momento-modal-photo");
  const ph = modal.querySelector("#momento-modal-placeholder");
  const ruta = (momento.foto || "").trim();
  img.classList.remove("is-missing");
  ph.style.display = "none";
  img.onerror = null;

  if (ruta) {
    img.src = ruta;
    img.alt = momento.titulo || "Foto del momento";
    img.onerror = () => {
      img.classList.add("is-missing");
      ph.style.display = "flex";
    };
  } else {
    img.removeAttribute("src");
    img.alt = "";
    img.classList.add("is-missing");
    ph.style.display = "flex";
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".momento-modal-close").focus();
}

function cerrarModal() {
  const modal = document.getElementById("momento-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (ultimoFoco && typeof ultimoFoco.focus === "function") ultimoFoco.focus();
}

function renderLinea(trackId, momentos, grupo) {
  const track = document.getElementById(trackId);
  if (!track) return;
  track.innerHTML = "";

  const line = document.createElement("div");
  line.className = "interactive-line";
  line.setAttribute("aria-hidden", "true");
  track.appendChild(line);

  momentos.forEach((momento, index) => {
    const point = document.createElement("button");
    point.type = "button";
    point.className = `line-point line-point-${momento.tipo === "detalle" ? "small" : "main"}`;
    point.dataset.grupo = grupo;
    point.dataset.index = String(index);
    point.setAttribute("aria-label", `${momento.etiqueta}: ${momento.titulo}`);

    const dot = document.createElement("span");
    dot.className = "line-dot";
    const label = document.createElement("span");
    label.className = "line-label";
    label.textContent = momento.etiqueta;

    point.appendChild(dot);
    point.appendChild(label);
    point.addEventListener("click", () => abrirModal(momento));
    track.appendChild(point);
  });
}

function configurarEntrada() {
  const btn = document.getElementById("entrar-btn");
  const entrada = document.getElementById("entrada");
  const contenido = document.getElementById("contenido");
  if (!btn || !entrada || !contenido) return;
  if (btn.tagName === "A" && btn.getAttribute("href")) return;
  btn.addEventListener("click", () => {
    entrada.classList.add("is-hidden");
    contenido.classList.add("is-visible");
    contenido.setAttribute("aria-hidden", "false");
  });
}

function configurarSuerte() {
  const btn = document.getElementById("suerte-btn");
  const card = document.getElementById("suerte-card");
  const label = document.getElementById("suerte-label");
  const rarezaEl = document.getElementById("suerte-rareza");
  const foto = document.getElementById("suerte-photo");
  const placeholder = document.getElementById("suerte-placeholder");
  const titulo = document.getElementById("suerte-title");
  const texto = document.getElementById("suerte-text");
  const picker = document.getElementById("suerte-picker");
  const pickerList = document.getElementById("suerte-picker-list");
  const allContainer = document.getElementById("suerte-all");
  if (!btn || !card) return;

  const rarezaNombres = { legendario: "Legendario", piola: "Piola", raro: "Raro" };
  const ordenRareza = { piola: 0, raro: 1, legendario: 2 };
  function barajar(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  const grupos = { piola: [], raro: [], legendario: [] };
  recuerdos.forEach((r, i) => { (grupos[r.rareza] || grupos.raro).push(i); });
  let pendientes = [...barajar(grupos.piola), ...barajar(grupos.raro), ...barajar(grupos.legendario)];
  const vistos = new Set();
  let modoCompleto = false;
  let indiceCompleto = 0;

  function mostrarRecuerdo(indice) {
    const recuerdo = recuerdos[indice];
    label.textContent = `Recuerdo ${indice + 1} de ${recuerdos.length}`;
    titulo.textContent = recuerdo.titulo || "";
    texto.textContent = recuerdo.texto || "";

    const rareza = recuerdo.rareza || "raro";
    if (rarezaEl) rarezaEl.textContent = rarezaNombres[rareza] || rareza;
    card.classList.remove("rareza-legendario", "rareza-piola", "rareza-raro");
    card.classList.add(`rareza-${rareza}`);

    const ruta = (recuerdo.foto || "").trim();
    foto.classList.remove("is-missing");
    placeholder.style.display = "none";
    foto.onerror = null;
    if (ruta) {
      foto.src = ruta;
      foto.alt = recuerdo.titulo || "Recuerdo";
      foto.onerror = () => { foto.classList.add("is-missing"); placeholder.style.display = "flex"; };
    } else {
      foto.removeAttribute("src");
      foto.alt = "";
      foto.classList.add("is-missing");
      placeholder.style.display = "flex";
    }

    card.classList.remove("is-revealed");
    void card.offsetWidth;
    card.classList.add("is-revealed");
  }

  function actualizarBoton() {
    if (modoCompleto) {
      btn.querySelector("span").textContent = "Siguiente recuerdo";
      btn.disabled = false;
    } else if (vistos.size === 0) {
      btn.querySelector("span").textContent = `Prueba suerte acá (${pendientes.length} restantes)`;
      btn.disabled = false;
    } else {
      btn.querySelector("span").textContent = `Siguiente recuerdo (${pendientes.length} restantes)`;
      btn.disabled = false;
    }
  }

  function mostrarPicker() {
    if (!picker || !pickerList) return;
    picker.hidden = false;
    const title = picker.querySelector('.suerte-picker-title');
    if (title) title.textContent = 'Ya viste todos. Podés elegir cuál ver o seguir pasando uno por uno:';
    pickerList.innerHTML = "";
    recuerdos.forEach((recuerdo, indice) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `suerte-pick rareza-chip-${recuerdo.rareza || "raro"}`;
      b.textContent = recuerdo.titulo;
      b.addEventListener("click", () => {
        mostrarRecuerdo(indice);
        indiceCompleto = indice;
      });
      pickerList.appendChild(b);
    });
  }

  btn.addEventListener("click", () => {
    if (modoCompleto) {
      indiceCompleto = (indiceCompleto + 1) % recuerdos.length;
      mostrarRecuerdo(indiceCompleto);
      actualizarBoton();
      return;
    }

    if (pendientes.length === 0) return;
    const indice = pendientes.shift();
    vistos.add(indice);
    mostrarRecuerdo(indice);
    actualizarBoton();

    if (pendientes.length === 0) {
      modoCompleto = true;
      indiceCompleto = indice;
      mostrarPicker();
      actualizarBoton();
    }
  });

  actualizarBoton();
}

renderLinea("track-novios", momentosNovios, "novios");
configurarEntrada();
configurarSuerte();
