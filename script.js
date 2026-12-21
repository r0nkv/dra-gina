/* ==========================================================
   CONFIGURACIÓN: lo único que normalmente necesitas editar
   ========================================================== */
const CONFIG = {
  // WhatsApp de quien presenta la propuesta: solo números, con código de país. Ej.: '56912345678'
  // Si queda vacío, WhatsApp se abre con el mensaje escrito y deja elegir el contacto.
  whatsappPropuesta: '',
  mensajePropuesta: 'Hola, quiero conversar sobre la propuesta digital para la consulta.',

  consulta: {
    direccion: 'Av. Los Halcones 1283, Larapinta, Lampa',
    referencia: 'entre Los Lotos y Las Verónicas',
    telefono: '+56 9 4843 5486',
    // Provisional: confirmar con la Dra. Gina
    horario: 'lunes a viernes, de 10:00 a 19:00'
  },

  administracion: 120000,

  // Catálogo de ejemplo, según las publicaciones actuales de la consulta. Confirmar antes de publicar.
  catalogo: [
    { nombre: 'Evaluación y diagnóstico', grupo: 'Prevención', icono: 'lupa', motivo: 'Evaluación', texto: 'Una primera visita para conversar, revisar tu caso y conocer los pasos a seguir.' },
    { nombre: 'Profilaxis', grupo: 'Prevención', icono: 'brillo', motivo: 'Limpieza y prevención', texto: 'Limpieza profesional que retira la placa y pule la superficie de los dientes.' },
    { nombre: 'Destartraje', grupo: 'Prevención', icono: 'sarro', motivo: 'Limpieza y prevención', texto: 'Remoción del sarro dental, la placa endurecida que el cepillado no logra retirar.' },
    { nombre: 'Sellantes', grupo: 'Prevención', icono: 'escudo', motivo: 'Limpieza y prevención', texto: 'Una capa protectora sobre las muelas que ayuda a prevenir caries en niños y adultos.' },
    { nombre: 'Blanqueamiento', grupo: 'Estética', icono: 'sol', motivo: 'Estética dental', texto: 'Tratamiento orientado a aclarar el tono de los dientes, previa evaluación.' },
    { nombre: 'Resinas estéticas', grupo: 'Estética', icono: 'resina', motivo: 'Estética dental', texto: 'Restauraciones del color del diente para recuperar su forma y apariencia.' },
    { nombre: 'Eliminación de manchas', grupo: 'Estética', icono: 'mancha', motivo: 'Estética dental', texto: 'Procedimientos para reducir manchas visibles, según lo que se observe en la evaluación.' },
    { nombre: 'Coronas estéticas', grupo: 'Rehabilitación', icono: 'corona', motivo: 'Prótesis y coronas', texto: 'Una cubierta a medida que devuelve forma y función a un diente dañado.' },
    { nombre: 'Prótesis estéticas', grupo: 'Rehabilitación', icono: 'protesis', motivo: 'Prótesis y coronas', texto: 'Alternativas para reemplazar dientes ausentes, cuidando la apariencia de la sonrisa.' },
    { nombre: 'Ortodoncia', grupo: 'Ortodoncia', icono: 'bracket', motivo: 'Ortodoncia', texto: 'Tratamiento con brackets para mejorar la posición de los dientes y la mordida.' }
  ],
  motivos: ['Evaluación', 'Limpieza y prevención', 'Estética dental', 'Prótesis y coronas', 'Ortodoncia', 'Otro motivo']
};

/* ---------- Utilidades ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const crear = (tag, clase, texto) => {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto != null) n.textContent = texto;
  return n;
};
const pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const simple = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const isoLocal = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

/* ---------- Ilustraciones del catálogo ---------- */
const D = 'M12 5.2c-1.6-1.3-3.3-1.7-4.8-1.2C4.9 4.8 4 7 4.3 9.4c.2 1.9 1 3 1.4 4.8.4 1.9.5 5.8 2.2 5.8 1.6 0 1.5-5 4.1-5s2.5 5 4.1 5c1.7 0 1.8-3.9 2.2-5.8.4-1.8 1.2-2.9 1.4-4.8C20 7 19.1 4.8 16.8 4c-1.5-.5-3.2-.1-4.8 1.2Z';
const diente = `<path class="t" d="${D}"/>`;
const destello = (x, y, r) => `<path class="f" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/>`;
const ARTE = {
  lupa: diente + '<circle class="w" cx="16" cy="15" r="4"/><path class="x" d="m19 18 3 3"/>',
  brillo: diente + destello(18.5, 5, 3.6) + destello(6, 17.5, 2.4),
  sarro: diente + '<path class="s" d="M5.1 12.3c2 1 3.5-.6 5 .3s2.5.8 4-.1 3 .7 4.8-.2l-.7 2.2c-1.6.7-2.7-.3-4.1.4s-3 .5-4.2-.1-2.7.6-4.2-.1Z"/>',
  escudo: diente + '<path class="f" d="M12 6.8 16 8v3.2c0 2.5-1.7 4-4 5-2.3-1-4-2.5-4-5V8Z"/><path class="x" d="m10.3 11.4 1.3 1.3 2.3-2.5"/>',
  sol: diente + '<circle class="f" cx="18" cy="6" r="2.6"/><path class="x" d="M18 1.2v.9M22.8 6h-.9M21.4 2.6l-.6.6M21.4 9.4l-.6-.6"/>',
  resina: diente + '<path class="f" d="M7.2 6.5c1.6-.7 2.6.7 4.8.7s3.2-1.4 4.8-.7c1 1.6-.8 4.3-4.8 4.3S6.2 8.1 7.2 6.5Z"/>',
  mancha: diente + '<circle class="s" cx="9" cy="9" r="1.7"/><circle class="s" cx="13.8" cy="11.5" r="1.2"/>' + destello(18.5, 5, 3.4),
  corona: '<path class="t" d="M7 13.5c.3 2.2.5 6.5 2 6.5s1.2-3.5 3-3.5 1.5 3.5 3 3.5 1.7-4.3 2-6.5Z"/><path class="f" d="M12 3.4c-1.6-1.3-3.3-1.5-4.8-1C4.9 3.2 4.2 5.2 4.5 7.3c.2 1.5.6 2.3 1 3.7h13c.4-1.4.8-2.2 1-3.7.3-2.1-.4-4.1-2.7-4.9-1.5-.5-3.2-.3-4.8 1Z"/>',
  protesis: '<path class="s" d="M2 6.5C5 4 19 4 22 6.5v5H2Z"/><path class="w" d="M3.5 9.5h4.2v5.2c0 1.7-1 2.3-2.1 2.3s-2.1-.6-2.1-2.3ZM7.7 9.5H12V16c0 1.7-1 2.3-2.1 2.3S7.7 17.7 7.7 16ZM12 9.5h4.3V16c0 1.7-1 2.3-2.2 2.3S12 17.7 12 16ZM16.3 9.5h4.2v5.2c0 1.7-1 2.3-2.1 2.3s-2.1-.6-2.1-2.3Z"/>',
  bracket: diente + '<path class="x" d="M1.5 10.5h21"/><rect class="f" x="8.8" y="7.5" width="6.4" height="6" rx="1.5"/><path class="x" d="M8.8 10.5h6.4"/>'
};
const arte = id => `<svg class="art" viewBox="0 0 24 24" aria-hidden="true">${ARTE[id]}</svg>`;

/* ---------- Enlaces de contacto de la propuesta ---------- */
$$('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${CONFIG.whatsappPropuesta.replace(/\D/g, '')}?text=${encodeURIComponent(CONFIG.mensajePropuesta)}`;
});

/* ---------- Menú y avance ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn');
const abrirMenu = si => {
  menu.classList.toggle('abierto', si);
  menuBtn.setAttribute('aria-expanded', si);
  menuBtn.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
};
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('#barra')) abrirMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); menuBtn.focus(); } });

const avance = $('#avance');
const medir = () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  avance.style.transform = `scaleX(${total > 0 ? Math.min(scrollY / total, 1) : 0})`;
};
addEventListener('scroll', medir, { passive: true });
addEventListener('resize', medir);

/* ---------- Aparición y botón flotante ---------- */
const verObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('ver'); verObs.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
$$('.rev').forEach(n => verObs.observe(n));

// El botón flotante se oculta donde estorbaría: portada, muestras interactivas y cierre
const flota = $('#flota'), tapan = new Set();
const flotaObs = new IntersectionObserver(es => {
  es.forEach(e => tapan[e.isIntersecting ? 'add' : 'delete'](e.target));
  flota.classList.toggle('oculto', tapan.size > 0);
}, { rootMargin: '0px 0px -40px 0px' });
['.portada', '.tel', '.res__caja', '.chat', '.pub', '.cierre'].forEach(s => flotaObs.observe($(s)));
flota.classList.add('oculto');

/* ---------- Muestra de página ---------- */
const verVista = v => {
  $$('.vista').forEach(n => { n.classList.toggle('on', n.dataset.v === v); if (n.dataset.v === v) n.scrollTop = 0; });
  $$('.exp__tabs button').forEach(b => {
    const activo = b.dataset.vista === v;
    b.setAttribute('aria-pressed', activo);
    const fila = b.parentElement;
    if (activo && fila.scrollWidth > fila.clientWidth) fila.scrollTo({ left: b.offsetLeft - 20, behavior: 'smooth' });
  });
};
$$('.exp__tabs button').forEach(b => b.addEventListener('click', () => verVista(b.dataset.vista)));
$$('.tel [data-ir]').forEach(b => b.addEventListener('click', () => verVista(b.dataset.ir)));

CONFIG.catalogo.forEach(p => {
  const li = crear('li');
  li.innerHTML = arte(p.icono);
  li.append(crear('span', '', p.nombre));
  $('#mockLista').append(li);
});

// Próximos cinco días de semana, sin Navidad ni Año Nuevo
const dia = new Date();
while ($('#mockDias').children.length < 5) {
  dia.setDate(dia.getDate() + 1);
  if (dia.getDay() % 6 === 0 || ['25/12', '1/1'].includes(`${dia.getDate()}/${dia.getMonth() + 1}`)) continue;
  const b = crear('button');
  b.setAttribute('aria-pressed', $('#mockDias').children.length === 0);
  b.append(crear('small', '', ['', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie'][dia.getDay()]), String(dia.getDate()));
  $('#mockDias').append(b);
}
$$('.tel [data-grupo]').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
}));

/* ---------- Catálogo ---------- */
const cat = $('#cat'), filtros = $('#filtros'), ficha = $('#ficha');
let elegido = null;
const pintarCatalogo = grupo => {
  cat.replaceChildren(...CONFIG.catalogo.filter(p => grupo === 'Todos' || p.grupo === grupo).map(p => {
    const b = crear('button');
    b.type = 'button';
    b.innerHTML = arte(p.icono);
    b.append(crear('b', '', p.nombre), crear('small', '', p.grupo));
    b.addEventListener('click', () => {
      elegido = p;
      $('#fichaI').innerHTML = arte(p.icono);
      $('#fichaT').textContent = p.nombre;
      $('#fichaD').textContent = p.texto;
      ficha.showModal();
    });
    return b;
  }));
};
['Todos', ...new Set(CONFIG.catalogo.map(p => p.grupo))].forEach(g => {
  const b = crear('button', '', g);
  b.type = 'button';
  b.setAttribute('aria-pressed', g === 'Todos');
  b.addEventListener('click', () => {
    $$('button', filtros).forEach(x => x.setAttribute('aria-pressed', x === b));
    pintarCatalogo(g);
  });
  filtros.append(b);
});
pintarCatalogo('Todos');
$('#fichaX').addEventListener('click', () => ficha.close());
ficha.addEventListener('click', e => {
  const r = ficha.getBoundingClientRect();
  if (e.target === ficha && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) ficha.close();
});

/* ---------- Formulario demostrativo (no envía ni guarda datos) ---------- */
const form = $('#form'), listo = $('#listo'), pasos = $$('#flujo li');
CONFIG.motivos.forEach(m => form.motivo.append(new Option(m, m)));
form.fecha.min = isoLocal(new Date());

const telValido = t => /^(56)?9\d{8}$/.test(t.replace(/\D/g, ''));
const REGLAS = {
  nombre: () => form.nombre.value.trim().length > 1 ? '' : 'Escribe un nombre. Puede ser inventado.',
  tel: () => telValido(form.tel.value) ? '' : 'Escribe un celular de 9 dígitos, por ejemplo 9 1234 5678.',
  motivo: () => form.motivo.value ? '' : 'Elige un motivo general.',
  fecha: () => !form.fecha.value ? 'Elige una fecha.' : form.fecha.value < form.fecha.min ? 'Elige una fecha desde hoy en adelante.' : '',
  horario: () => form.horario.value ? '' : 'Elige un horario.'
};
const cajaDe = n => (n === 'horario' ? form.horario[0] : form[n]).closest('.campo');
const marcar = n => {
  const error = REGLAS[n](), caja = cajaDe(n);
  caja.classList.toggle('mal', !!error);
  $('em', caja).textContent = error;
  $$('input,select', caja).forEach(i => { i.setAttribute('aria-invalid', !!error); i.setAttribute('aria-describedby', $('em', caja).id); });
  return !error;
};
const avanzar = enviado => {
  const ok = [!REGLAS.nombre() && !REGLAS.tel(), !REGLAS.motivo(), !REGLAS.fecha() && !REGLAS.horario(), enviado, false];
  const actual = ok.indexOf(false);
  pasos.forEach((p, i) => { p.classList.toggle('hecho', ok[i]); p.classList.toggle('ahora', i === actual); });
  $('#mini').style.setProperty('--n', actual);
  $('#miniT').textContent = `Paso ${actual + 1} de 5: ${$('b', pasos[actual]).textContent}`;
};
form.addEventListener('input', e => {
  if (e.target.closest('.mal')) marcar(e.target.name);
  avanzar(false);
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const malos = Object.keys(REGLAS).filter(n => !marcar(n));
  if (malos.length) { $('input,select', cajaDe(malos[0])).focus(); return; }
  const fecha = new Date(form.fecha.value + 'T12:00').toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#listoMsg').textContent = `Nueva solicitud de hora\n\nNombre: ${form.nombre.value.trim()}\nTeléfono: ${form.tel.value.trim()}\nMotivo: ${form.motivo.value}\nFecha preferida: ${fecha}\nHorario: ${form.horario.value}`;
  form.hidden = true;
  listo.hidden = false;
  avanzar(true);
  listo.focus({ preventScroll: true });
  $('.res__caja').scrollIntoView({ block: 'start' });
});
$('#otra').addEventListener('click', () => {
  form.reset();
  form.hidden = false;
  listo.hidden = true;
  avanzar(false);
  form.nombre.focus({ preventScroll: true });
});
$('#fichaB').addEventListener('click', () => {
  ficha.close();
  if (form.hidden) $('#otra').click();
  form.motivo.value = elegido.motivo;
  avanzar(false);
  $('.res__caja').scrollIntoView({ block: 'start' });
});

/* ---------- Asistente demostrativo (respuestas escritas de antemano) ---------- */
const log = $('#chatLog'), chips = $('#chatChips'), entrada = $('#chatI');
const C = CONFIG.consulta;
const INICIO = ['Horarios', 'Ubicación', 'Prestaciones', 'Solicitar una cita', 'Hablar con la consulta'];
let cita = null, turno = 0;

const INTENCIONES = [
  // Los síntomas van primero: el asistente nunca orienta clínicamente
  [/dolor|duele|sangr|hincha|infecc|fiebre|urgen|emergen|diagnos|pus\b|golpe/, () => [`No puedo evaluar síntomas ni entregar diagnósticos. Lo mejor es que hables directamente con la consulta al ${C.telefono}.\n\nSi es una urgencia, acude a un servicio de atención de urgencia.`, ['Solicitar una cita', 'Ubicación']]],
  [/horario|que hora|abren|cierran|abierto|sabado|domingo|atienden|que dias/, () => [`Horario de ejemplo: ${C.horario}. El horario real lo definirá la Dra. Gina.`, ['Solicitar una cita', 'Ubicación', 'Prestaciones']]],
  [/\b(cita|hora|agendar|agenda|reserva\w*|turno)\b|solicitar/, () => { cita = { paso: 'nombre' }; return ['Con gusto. Te haré tres preguntas breves. ¿Cuál es tu nombre?', ['Cancelar']]; }],
  [/ubica|direcc|donde|llegar|mapa|queda/, () => [`La consulta está en ${C.direccion}, ${C.referencia}.`, ['Horarios', 'Solicitar una cita', 'Hablar con la consulta']]],
  [/precio|valor|cuanto|cuesta|costo|pago|tarjeta/, () => ['Los valores dependen de cada caso y se informan en la consulta. ¿Quieres solicitar una hora de evaluación?', ['Solicitar una cita', 'Prestaciones']]],
  [/prestac|servicio|tratam|hacen|ofrec/, () => [`Catálogo de ejemplo:\n${CONFIG.catalogo.map(p => '• ' + p.nombre).join('\n')}\n\nLa Dra. Gina confirmará la lista definitiva.`, ['Solicitar una cita', 'Horarios']]],
  [/hablar|contact|telefono|whatsapp|llamar|persona|doctora|numero/, () => [`Puedes escribir o llamar a la consulta al ${C.telefono}. En la versión real, aquí se abriría WhatsApp.`, ['Solicitar una cita', 'Horarios']]],
  [/gracias|chao|adios/, () => ['¡Gracias a ti! Que tengas un buen día.', INICIO]],
  [/hola|buen|alo\b/, () => ['¡Hola! ¿En qué te puedo ayudar?', INICIO]]
];

const responder = texto => {
  const t = simple(texto);
  if (cita) {
    if (/cancelar|salir/.test(t)) { cita = null; return ['Sin problema, dejamos la solicitud hasta aquí. ¿Te ayudo con algo más?', INICIO]; }
    if (INTENCIONES[0][0].test(t)) { cita = null; return INTENCIONES[0][1](); }
    if (cita.paso === 'nombre') { cita.nombre = texto.replace(/^(hola,?\s*)?(me llamo|soy|mi nombre es)\s+/i, ''); cita.paso = 'motivo'; return [`Gracias, ${cita.nombre}. ¿Cuál es el motivo general de tu visita?`, CONFIG.motivos]; }
    if (cita.paso === 'motivo') { cita.motivo = texto; cita.paso = 'horario'; return ['¿Qué horario prefieres?', ['En la mañana', 'En la tarde', 'Cualquier horario']]; }
    const r = `Este sería el resumen para la consulta:\n\nNombre: ${cita.nombre}\nMotivo: ${cita.motivo}\nHorario: ${texto}\n\nEs una demostración, no se envió ninguna solicitud. En la versión real, la Dra. Gina revisaría su agenda y te confirmaría.`;
    cita = null;
    return [r, INICIO];
  }
  const prest = CONFIG.catalogo.find(p => t.includes(simple(p.nombre).split(' ')[0].slice(0, 6)));
  const hit = INTENCIONES.find(([re]) => re.test(t));
  if (prest && (!hit || hit === INTENCIONES[5])) return [`${prest.nombre}: ${prest.texto}\n\nEs información general de ejemplo.`, ['Solicitar una cita', 'Prestaciones']];
  return hit ? hit[1]() : ['Todavía no tengo una respuesta para eso en esta demostración. Puedo ayudarte con estos temas:', INICIO];
};
const burbuja = (texto, clase) => {
  const n = crear('div', 'glb ' + clase, texto);
  log.append(n);
  log.scrollTop = log.scrollHeight;
  return n;
};
const ponerChips = lista => {
  chips.replaceChildren(...lista.map(c => {
    const b = crear('button', '', c);
    b.type = 'button';
    b.addEventListener('click', () => preguntar(c));
    return b;
  }));
  chips.scrollLeft = 0;
};
const decir = ([texto, opciones]) => {
  const mio = ++turno;
  ponerChips([]);
  const p = burbuja('', 'glb--in puntos');
  p.append(crear('i'), crear('i'), crear('i'));
  log.scrollTop = log.scrollHeight;
  setTimeout(() => {
    p.remove();
    if (mio !== turno) return;
    burbuja(texto, 'glb--in');
    ponerChips(opciones);
  }, 650);
};
const preguntar = texto => { burbuja(texto, 'glb--out'); decir(responder(texto)); };
const iniciarChat = () => {
  turno++;
  cita = null;
  log.replaceChildren();
  burbuja('¡Hola! Soy el asistente virtual de la consulta de la Dra. Gina.', 'glb--in');
  burbuja('Puedo orientarte con información general y solicitudes de hora. ¿Qué necesitas?', 'glb--in');
  ponerChips(INICIO);
};
$('#chatF').addEventListener('submit', e => {
  e.preventDefault();
  const t = entrada.value.trim();
  if (!t) return;
  entrada.value = '';
  preguntar(t);
});
$('#chatR').addEventListener('click', iniciarChat);
iniciarChat();

/* ---------- Estimador de inversión ---------- */
const rango = $('#rango');
const estimar = () => {
  const v = +rango.value;
  rango.style.setProperty('--p', (v - rango.min) / (rango.max - rango.min) * 100 + '%');
  rango.setAttribute('aria-valuetext', pesos(v));
  $('#rPub').textContent = pesos(v);
  $('#rTot').textContent = pesos(v + CONFIG.administracion);
};
rango.addEventListener('input', estimar);
estimar();
medir();
