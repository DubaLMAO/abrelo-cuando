const CLAVE = "abrelo-cuando:abiertas";
const $ = (id) => document.getElementById(id);
const crear = (tag, clase, texto) => {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto) e.textContent = texto;
  return e;
};

// ---------- Dibujos de los timbres ----------
const T = {
  lluvia: ["#d3e3d6", '<path d="M11 24a7 7 0 0 1 2-13 9 9 0 0 1 17 2 6 6 0 0 1 0 11z" fill="#3a7880"/><path d="M14 30l-3 8M22 30l-3 8M30 30l-3 8" stroke="#3a7880" stroke-width="3"/>'],
  viento: ["#ebe5b5", '<path d="M5 18h20a5 5 0 1 0-5-5M5 26h27a5 5 0 1 1-5 5M5 34h12" fill="none" stroke="#6b7531" stroke-width="3"/>'],
  corazon: ["#f8d2bb", '<path d="M20 38C4 26 6 12 14 12c4 0 6 4 6 5 0-1 2-5 6-5 8 0 10 14-6 26z" fill="#cb4b24"/>'],
  luna: ["#4b2a20", '<path d="M26 9a15 15 0 1 0 8 24A14 14 0 0 1 26 9z" fill="#f6cf6b"/><circle cx="32" cy="17" r="1.5" fill="#fff"/>'],
  estrella: ["#4b2a20", '<path d="M20 8l4.500 10 11 1-8.500 7 2.500 11-9.500-6-9.500 6L13 26l-8.500-7 11-1z" fill="#e9a52c"/>'],
  fuego: ["#f9e0a2", '<path d="M21 6c2 9 12 12 12 22a13 13 0 0 1-26 0c0-6 4-8 5-13 3 2 4 4 4 7 4-4 6-9 5-16z" fill="#cb4b24"/><path d="M20 40a6 6 0 0 1-6-7c1-4 5-5 6-9 2 4 6 6 6 10a6 6 0 0 1-6 6z" fill="#e9a52c"/>'],
  ventana: ["#4b2a20", '<path d="M9 40V20a11 11 0 0 1 22 0v20z" fill="#f6cf6b"/><path d="M20 9v31M9 25h22" stroke="#4b2a20" stroke-width="2.500"/>'],
  taza: ["#f7e8c8", '<path d="M8 21h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z" fill="#6b7531"/><path d="M28 24h3a4 4 0 0 1 0 8h-4M14 16c-3-4 3-5 0-9M22 16c-3-4 3-5 0-9" fill="none" stroke="#6b7531" stroke-width="2.500"/>'],
  faro: ["#4b2a20", '<path d="M15 14L0 6v16zM25 14l15-8v16z" fill="#f6cf6b"/><path d="M15 18h10l4 24H11z" fill="#fff"/><path d="M14 25h12l1 6H13z" fill="#cb4b24"/><path d="M15 10h10v8H15z" fill="#e9a52c"/>'],
  sol: ["#d3e3d6", '<circle cx="20" cy="23" r="10" fill="#e9a52c"/><path d="M20 5v5M20 36v5M3 23h4M33 23h4M8 11l3 3M29 32l3 3M32 11l-3 3M11 32l-3 3" stroke="#e9a52c" stroke-width="3"/><path d="M15 25a5 5 0 0 0 10 0" fill="none" stroke="#4b2a20" stroke-width="2"/>'],
  globo: ["#ebe5b5", '<ellipse cx="20" cy="18" rx="11" ry="13" fill="#cb4b24"/><path d="M20 31l-3 4h6zM20 35c-4 4 4 5 0 11" fill="#cb4b24" stroke="#cb4b24"/>'],
  brote: ["#f9e0a2", '<path d="M20 42V22" stroke="#6b7531" stroke-width="3"/><path d="M20 24c-9 0-12-5-12-11 8 0 12 4 12 11zM20 28c8 0 11-4 11-10-7 0-11 4-11 10z" fill="#6b7531"/>'],
  brotes: ["#ebe5b5", '<g transform="translate(-11 3)"><path d="M20 42V22" stroke="#6b7531" stroke-width="3"/><path d="M20 24c-9 0-12-5-12-11 8 0 12 4 12 11zM20 28c8 0 11-4 11-10-7 0-11 4-11 10z" fill="#6b7531"/></g><g transform="translate(12 -2)"><path d="M20 42V22" stroke="#6b7531" stroke-width="3"/><path d="M20 24c-9 0-12-5-12-11 8 0 12 4 12 11zM20 28c8 0 11-4 11-10-7 0-11 4-11 10z" fill="#6b7531"/></g>'],
  mes: ["#f8d2bb", '<rect x="4" y="9" width="32" height="31" rx="6" fill="#fffaf0"/><path d="M4 18v-3a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v3z" fill="#cb4b24"/><path d="M12 5v8M28 5v8" stroke="#4b2a20" stroke-width="3" stroke-linecap="round"/><text x="20" y="35" text-anchor="middle" font-family="Shrikhand,serif" font-size="15" fill="#4b2a20">17</text>'],
  flor: ["#f8d2bb", '<path d="M20 22v24M20 38c6 0 8-3 9-7" fill="none" stroke="#6b7531" stroke-width="3"/><g fill="#fff"><circle cx="20" cy="11" r="5"/><circle cx="27" cy="17" r="5"/><circle cx="24" cy="25" r="5"/><circle cx="16" cy="25" r="5"/><circle cx="13" cy="17" r="5"/></g><circle cx="20" cy="18" r="4.500" fill="#e9a52c"/>']
};

// ---------- Qué sobres ya se abrieron (solo en este navegador) ----------
let abiertas = {};
try { abiertas = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { /* sin guardado */ }
function marcar(id) {
  if (abiertas[id]) return;
  abiertas[id] = new Date().toISOString();
  try { localStorage.setItem(CLAVE, JSON.stringify(abiertas)); } catch { /* sin guardado */ }
}

// ---------- Extras de las cartas; pueden devolver una función de limpieza ----------
const EXTRAS = {
  respirar(caja) {
    const aire = crear("div", "aire"), globo = crear("div", "globo"), guia = crear("span", "", "Cuando quieras");
    aire.append(globo, guia);
    const boton = crear("button", "", "Empezar a respirar");
    boton.type = "button";
    caja.append(aire, boton);
    let reloj;
    const pasos = [["Inhala", 4000, true], ["Sostén", 2000, true], ["Exhala", 6000, false]];
    const paso = (i) => {
      if (i === pasos.length * 4) { guia.textContent = "Bien hecho"; boton.disabled = false; boton.textContent = "Otra vez"; return; }
      const [texto, ms, lleno] = pasos[i % pasos.length];
      guia.textContent = texto;
      globo.style.transitionDuration = ms + "ms";
      globo.classList.toggle("lleno", lleno);
      reloj = setTimeout(() => paso(i + 1), ms);
    };
    boton.onclick = () => { boton.disabled = true; paso(0); };
    return () => clearTimeout(reloj);
  },
  lista(caja, { boton: texto, items }) {
    const salida = crear("div"), boton = crear("button", "", texto);
    salida.setAttribute("aria-live", "polite");
    boton.type = "button";
    let i = 0;
    boton.onclick = () => {
      salida.append(crear("p", "papelito", items[i++]));
      if (i === items.length) boton.remove();
      else boton.scrollIntoView({ block: "nearest" });
    };
    caja.append(salida, boton);
  },
  soltar(caja) {
    const hoja = crear("textarea"), boton = crear("button", "", "Arrugarlo");
    hoja.setAttribute("aria-label", "Escribe lo que quieras soltar");
    boton.type = "button";
    caja.append(hoja, boton);
    let reloj;
    boton.onclick = () => {
      if (!hoja.value.trim()) return hoja.focus();
      boton.disabled = true;
      hoja.classList.add("arrugado");
      reloj = setTimeout(() => caja.replaceChildren(crear("p", "papelito", "Listo. Ya no está.")), 900);
    };
    return () => clearTimeout(reloj);
  },
  cancion(caja, cancion) {
    const casete = crearCasete(cancion, 1);
    casete.onclick = () => {
      if ($("cancion").querySelector("iframe")) ponerCasete(); // apaga la de arriba para que no suenen dos
      caja.replaceChildren(...reproductor(cancion));
    };
    caja.append(casete);
    return () => caja.replaceChildren(); // al cerrar la carta se apaga la música
  },
  confeti(caja) {
    const lanzar = () => {
      for (let i = 0; i < 70; i++) {
        const c = crear("i", "confeti");
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = ["#cb4b24", "#e9a52c", "#3a7880", "#6b7531", "#eba898"][i % 5];
        c.style.animationDuration = 2 + Math.random() * 2 + "s";
        c.onanimationend = () => c.remove();
        $("lectura").append(c);
      }
    };
    const boton = crear("button", "", "Más confeti");
    boton.type = "button";
    boton.onclick = lanzar;
    caja.append(boton);
    const reloj = setTimeout(lanzar, 1500);
    return () => { clearTimeout(reloj); document.querySelectorAll(".confeti").forEach((c) => c.remove()); };
  }
};

// ---------- Pantalla ----------
let limpiar = null, actual = null;

function dibujar() {
  $("sobres").replaceChildren(...SOBRES.map(crearSobre));
  dibujarMes();
  $("pasados").replaceChildren(...MESES_PASADOS.map((p) => {
    const b = crearSobre({ ...p, id: "carta-" + p.mes, saludo: null, titulo: "Nuestro mes " + (p.mes === 1 ? "uno" : "dos"), texto: CARTAS_DEL_MES[p.mes] });
    b.classList.add("ancho");
    return b;
  }));
}

function crearSobre(s) {
  const b = crear("button", "sobre " + s.color);
  b.type = "button";
  b.dataset.id = s.id;
  const [fondo, dibujo] = T[s.timbre];
  const timbre = crear("span", "timbre");
  timbre.innerHTML = `<svg viewBox="-8 -4 56 56" aria-hidden="true"><rect x="-8" y="-4" width="56" height="56" fill="${fondo}"/>${dibujo}</svg>`;
  b.append(timbre, crear("span", "cuando", s.cuando));
  if (abiertas[s.id]) {
    const fecha = new Date(abiertas[s.id]).toLocaleDateString("es-MX", { day: "numeric", month: "short" });
    b.append(crear("span", "matasellos", "Abierta\n" + fecha));
  }
  b.onclick = () => abrir(s);
  return b;
}

function abrir(s) {
  actual = s.id;
  $("lectura").className = s.color;
  $("carta-titulo").textContent = s.titulo || "Para cuando " + s.cuando;
  $("carta-texto").replaceChildren(...((s.saludo === null ? "" : (s.saludo || AJUSTES.para) + ":\n\n") + s.texto).split("\n\n").map((t) => crear("p", "", t)));
  $("carta-firma").textContent = AJUSTES.firma;
  $("carta-extra").replaceChildren();
  limpiar = s.extra ? EXTRAS[s.extra.tipo]($("carta-extra"), s.extra) : null;
  marcar(s.id);
  $("lectura").showModal();
  $("lectura").scrollTop = 0;
  $("carta-titulo").focus({ preventScroll: true });
}

$("cerrar").onclick = () => $("lectura").close();
$("lectura").onclick = (e) => { if (e.target === $("lectura")) $("lectura").close(); };
$("lectura").onclose = () => {
  if (limpiar) limpiar();
  limpiar = null;
  dibujar();
  document.querySelector(`[data-id="${actual}"]`)?.focus({ preventScroll: true });
};

$("nombre").textContent = AJUSTES.para ? AJUSTES.para + "," : "";
document.title = (AJUSTES.para ? AJUSTES.para + ", á" : "Á") + "brelo cuando…";
$("intro").textContent = AJUSTES.intro;

// ---------- Fechas: cuánto llevan y el sobre del 17 ----------
// Para probar otro día: index.html?hoy=2027-01-17
const fecha = (texto) => { const [a, m, d] = texto.split("-").map(Number); return new Date(a, m - 1, d); };
const INICIO = fecha(AJUSTES.inicio);
const HOY = new URLSearchParams(location.search).get("hoy");
const hoy = () => { const h = HOY ? fecha(HOY) : new Date(); return new Date(h.getFullYear(), h.getMonth(), h.getDate()); };
const plural = (n, uno, varios) => n + " " + (n === 1 ? uno : varios);

function mesesJuntos(h) {
  const n = (h.getFullYear() - INICIO.getFullYear()) * 12 + h.getMonth() - INICIO.getMonth();
  return h.getDate() < INICIO.getDate() ? n - 1 : n;
}
const juntar = (p) => p.length > 1 ? p.slice(0, -1).join(", ") + " y " + p.at(-1) : p[0];
function decirMeses(n, sueltos = 0) {
  const partes = [];
  if (n >= 12) partes.push(plural(Math.floor(n / 12), "año", "años"));
  if (n % 12) partes.push(plural(n % 12, "mes", "meses"));
  if (sueltos) partes.push(plural(sueltos, "día", "días"));
  return juntar(partes);
}
const aniversario = (n) => new Date(INICIO.getFullYear(), INICIO.getMonth() + n, INICIO.getDate());
const dias = (a, b) => Math.round((b - a) / 864e5);

function dibujarMes() {
  const h = hoy(), n = mesesJuntos(h), esHoy = h.getDate() === INICIO.getDate();
  const sueltos = dias(aniversario(n), h);
  $("contador").textContent = esHoy
    ? `¡Hoy cumplimos ${decirMeses(n)}!`
    : "Llevamos " + decirMeses(n, sueltos) + " queriéndonos de lejos";

  const id = "mes-" + n, abierto = esHoy || abiertas[id];
  const b = crearSobre({
    id, cuando: "cumplamos mes", color: "lila", timbre: "mes", saludo: null,
    titulo: "Cumplimos " + decirMeses(n),
    texto: (CARTAS_DEL_MES[n] || CARTAS_DEL_MES.siempre).replace("{meses}", decirMeses(n)),
    extra: { tipo: "confeti" }
  });
  b.classList.add("ancho");
  if (!abierto) {
    b.disabled = true;
    const faltan = dias(h, aniversario(n + 1));
    b.append(crear("span", "faltan", faltan === 1 ? "Se abre mañana" : `Se abre en ${faltan} días`));
  }
  $("mes").querySelector(".sobre")?.remove();
  $("mes").append(b);
}

// ---------- Casetes: el video de YouTube se carga hasta que se toca ----------
const ROLLO = '<i class="rollo"></i>';
function crearCasete(cancion, i) {
  const b = crear("button", "casete " + ["azul", "rojo", "mostaza", "verde", "lila", "noche"][i % 6]);
  b.type = "button";
  b.setAttribute("aria-label", `Reproducir ${cancion.titulo}, de ${cancion.artista}`);
  b.innerHTML = `<span class="etiqueta"><b></b><small></small></span><span class="ventana">${ROLLO}<em>▶</em>${ROLLO}</span>`;
  b.querySelector("b").textContent = cancion.titulo;
  if (/\S{13}/.test(cancion.titulo)) b.classList.add("largo");
  b.querySelector("small").textContent = cancion.artista;
  b.onclick = () => tocar(i);
  return b;
}
function reproductor({ titulo, artista, youtube }, orden = "") {
  const video = crear("iframe");
  video.src = `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&playsinline=1&rel=0` + (orden && "&playlist=" + orden);
  video.title = `${titulo}, de ${artista}`;
  video.allow = "autoplay; encrypted-media; picture-in-picture";
  video.referrerPolicy = "strict-origin-when-cross-origin";
  video.allowFullscreen = true;
  const enlace = crear("a", "", "¿No suena? Ábrela en YouTube");
  enlace.href = "https://www.youtube.com/watch?v=" + youtube;
  enlace.target = "_blank";
  enlace.rel = "noopener";
  return [video, enlace];
}
function tocar(i) {
  const lista = AJUSTES.canciones;
  // La elegida va primero en la lista (si no, YouTube se la salta); luego siguen las demás
  const orden = [...lista.slice(i), ...lista.slice(0, i)].map((c) => c.youtube).join(",");
  $("cancion").replaceChildren(...reproductor(lista[i], orden));
  $("cancion").scrollIntoView({ block: "nearest" });
  repisa(i);
}
// En la repisa quedan todos menos el que está arriba
function repisa(puesto) {
  $("casetes").replaceChildren(...AJUSTES.canciones.map(crearCasete).filter((_, i) => i !== puesto));
}
function ponerCasete() {
  $("cancion").replaceChildren(crearCasete(AJUSTES.canciones[0], 0));
  repisa(0);
}
ponerCasete();

// ---------- Ranita ----------
const FORMA_RANA = '<ellipse cx="60" cy="72" rx="40" ry="30"/><circle cx="38" cy="32" r="15"/><circle cx="82" cy="32" r="15"/><ellipse cx="60" cy="48" rx="40" ry="26"/><ellipse cx="27" cy="97" rx="19" ry="8"/><ellipse cx="93" cy="97" rx="19" ry="8"/>';
$("ranita").innerHTML = `<svg viewBox="0 0 120 112" aria-hidden="true">
  <g fill="#fffaf0" stroke="#fffaf0" stroke-width="11">${FORMA_RANA}</g>
  <g fill="#8fa83a">${FORMA_RANA}</g>
  <ellipse cx="60" cy="83" rx="25" ry="18" fill="#f3ecb4"/>
  <g class="ojos"><circle cx="38" cy="32" r="10" fill="#fffaf0"/><circle cx="82" cy="32" r="10" fill="#fffaf0"/>
  <circle cx="39" cy="33" r="6.5" fill="#43241b"/><circle cx="81" cy="33" r="6.5" fill="#43241b"/><circle cx="41" cy="30" r="2.2" fill="#fff"/><circle cx="83" cy="30" r="2.2" fill="#fff"/></g>
  <circle cx="30" cy="53" r="6" fill="#eba898"/><circle cx="90" cy="53" r="6" fill="#eba898"/>
  <path d="M47 52q13 12 26 0" fill="none" stroke="#43241b" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M47 80c-5-6 4-11 7-5 3-6 12-1 7 5l-7 7z" transform="translate(6 2)" fill="#cb4b24"/></svg>`;
let turno = 0, callar;
$("ranita").onclick = () => {
  const r = $("ranita");
  r.classList.remove("salta");
  void r.offsetWidth; // reinicia la animación
  r.classList.add("salta");
  $("globito").textContent = AJUSTES.ranita[turno++ % AJUSTES.ranita.length];
  clearTimeout(callar);
  callar = setTimeout(() => { $("globito").textContent = ""; }, 5000);
};

dibujar();
