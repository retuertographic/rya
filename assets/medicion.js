// Medición y consentimiento, común a la web matriz y a todas las webs nicho.
// 1) Aviso de cookies con Google Consent Mode v2 (el «denegado» por defecto va en _includes/head-comun.html, antes de GTM).
// 2) Eventos para Google Tag Manager: clic_whatsapp, clic_telefono, clic_correo, clic_ecliente,
//    solicitud_cita (citas por WhatsApp) y formulario_enviado (al llegar a la página de gracias).
(function () {
  var dl = window.dataLayer = window.dataLayer || [];
  var idioma = (document.documentElement.lang || 'es').slice(0, 2);
  function gtag() { dl.push(arguments); }
  function evento(nombre, datos) {
    var d = { event: nombre, web: location.hostname.replace(/^www\./, ''), idioma: idioma, pagina: location.pathname };
    for (var k in datos) d[k] = datos[k];
    dl.push(d);
  }
  window.medir = evento;

  /* ---------- Clics de contacto ---------- */
  function zona(a) {
    if (a.classList.contains('wa')) return 'boton_flotante';
    if (a.closest('.topbar')) return 'barra_superior';
    if (a.closest('.site-header')) return 'menu';
    if (a.closest('footer')) return 'pie';
    if (a.closest('.hero, .page-head')) return 'cabecera';
    if (a.closest('#presupuesto, .form-card')) return 'formulario';
    if (a.closest('.panel')) return 'panel_final';
    if (a.closest('.articulo-body')) return 'articulo';
    return 'contenido';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.closest('[data-compartir]') || a.hasAttribute('data-sin-medir')) return;
    var h = a.getAttribute('href');
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(h)) evento('clic_whatsapp', { ubicacion: zona(a) });
    else if (/^tel:/i.test(h)) { if (!a.closest('.foot-credit')) evento('clic_telefono', { ubicacion: zona(a), telefono: h.slice(4) }); }
    else if (/^mailto:/i.test(h)) evento('clic_correo', { ubicacion: zona(a) });
    else if (/ebroker\.es/i.test(h)) evento('clic_ecliente', { ubicacion: zona(a) });
  }, true);

  /* ---------- Formulario del CRM ----------
     El CRM redirige, dentro de su marco, a retuertoyasociados.com/formulario-enviado.html, y esa página
     avisa a la web que lo contiene. Aquí se anota el envío y se abre la página de gracias de esta web. */
  var GRACIAS = { es: '/gracias/', en: '/en/thank-you/', de: '/de/danke/', nl: '/nl/bedankt/' };
  var CLAVE = 'rya_gracias';
  function guardar(v) { try { v ? sessionStorage.setItem(CLAVE, JSON.stringify(v)) : sessionStorage.removeItem(CLAVE); } catch (e) {} }
  function leer() { try { return JSON.parse(sessionStorage.getItem(CLAVE)); } catch (e) { return null; } }
  // evento: nombre que se envía a Tag Manager al llegar a la página de gracias; datos: parámetros sin datos personales.
  window.irAGracias = function (nombre, datos, whatsapp) {
    var d = datos || {}; d.pagina_origen = location.pathname;
    guardar({ evento: nombre, datos: d, whatsapp: whatsapp || '' });
    location.href = GRACIAS[idioma] || GRACIAS.es;
  };
  window.addEventListener('message', function (e) {
    if (!/^https:\/\/(www\.)?retuertoyasociados\.com$/.test(e.origin) || !e.data || e.data.tipo !== 'formulario-enviado') return;
    window.irAGracias('formulario_enviado');
  });
  if (document.querySelector('[data-pagina-gracias]')) {
    var g = leer();
    // Solo cuenta si se llega tras enviar algo, no al recargar ni al abrir la dirección a mano.
    if (g && g.evento) {
      evento(g.evento, g.datos);
      guardar(null);
      if (g.whatsapp) document.querySelectorAll('[data-gracias-whatsapp]').forEach(function (x) {
        x.hidden = false;
        var l = x.querySelector('a'); if (l) l.href = g.whatsapp;
      });
      document.querySelectorAll(g.whatsapp ? '[data-gracias-formulario]' : '[data-gracias-nada]').forEach(function (x) { x.hidden = true; });
    }
  }

  /* ---------- Aviso de cookies ---------- */
  var T = {
    es: { t: 'Cookies en esta web', p: 'Usamos cookies propias y de terceros para saber cómo se usa la web y medir la publicidad. Puedes aceptarlas, rechazarlas o elegir.', a: 'Aceptar', r: 'Rechazar', c: 'Elegir', g: 'Guardar selección', n: 'Necesarias (siempre activas)', e: 'Estadística', u: 'Publicidad', m: 'Política de cookies', f: 'Configurar cookies' },
    en: { t: 'Cookies on this website', p: 'We use our own and third-party cookies to understand how the site is used and to measure advertising. You can accept, reject or choose.', a: 'Accept', r: 'Reject', c: 'Choose', g: 'Save choices', n: 'Necessary (always on)', e: 'Statistics', u: 'Advertising', m: 'Cookie policy', f: 'Cookie settings' },
    de: { t: 'Cookies auf dieser Website', p: 'Wir verwenden eigene Cookies und Cookies von Dritten, um die Nutzung der Website zu verstehen und Werbung zu messen. Sie können zustimmen, ablehnen oder auswählen.', a: 'Akzeptieren', r: 'Ablehnen', c: 'Auswählen', g: 'Auswahl speichern', n: 'Notwendig (immer aktiv)', e: 'Statistik', u: 'Werbung', m: 'Cookie-Richtlinie (auf Englisch)', f: 'Cookie-Einstellungen' },
    nl: { t: 'Cookies op deze website', p: 'Wij gebruiken eigen cookies en cookies van derden om te begrijpen hoe de site gebruikt wordt en om reclame te meten. U kunt aanvaarden, weigeren of kiezen.', a: 'Aanvaarden', r: 'Weigeren', c: 'Kiezen', g: 'Keuze bewaren', n: 'Noodzakelijk (altijd actief)', e: 'Statistieken', u: 'Reclame', m: 'Cookiebeleid (in het Engels)', f: 'Cookie-instellingen' }
  };
  var t = T[idioma] || T.es;
  var COOKIES = 'https://retuertoyasociados.com/' + (idioma === 'es' ? '' : 'en/') + 'cookies.html';
  var ALMACEN = 'rya_cookies';
  function preferencia() { try { return JSON.parse(localStorage.getItem(ALMACEN)); } catch (e) { return null; } }
  function aplicar(p) {
    try { localStorage.setItem(ALMACEN, JSON.stringify({ e: p.e, u: p.u, f: Date.now() })); } catch (e) {}
    var u = p.u ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: p.e ? 'granted' : 'denied', ad_storage: u, ad_user_data: u, ad_personalization: u });
    dl.push({ event: 'consentimiento_actualizado' });
    // Tag Manager se carga al aceptar, no antes. Al rechazar se borran las cookies de Analytics que hubiera.
    if (p.e || p.u) { if (window.cargarGTM) window.cargarGTM(); }
    if (!p.e) borrarAnalytics();
  }
  function borrarAnalytics() {
    var raiz = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(n)) return;
      ['', '; domain=' + raiz, '; domain=.' + raiz].forEach(function (z) { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + z; });
    });
  }
  var caja;
  function mostrar() {
    if (caja) { caja.hidden = false; return; }
    var p = preferencia() || {};
    caja = document.createElement('section');
    caja.className = 'aviso-cookies';
    caja.setAttribute('aria-label', t.t);
    caja.innerHTML = '<p class="ac-t">' + t.t + '</p><p>' + t.p + ' <a href="' + COOKIES + '">' + t.m + '</a></p>' +
      '<div class="ac-op" hidden><label><input type="checkbox" checked disabled> ' + t.n + '</label><label><input type="checkbox" data-k="e"' + (p.e ? ' checked' : '') + '> ' + t.e + '</label><label><input type="checkbox" data-k="u"' + (p.u ? ' checked' : '') + '> ' + t.u + '</label></div>' +
      '<div class="ac-b"><button type="button" data-a="si">' + t.a + '</button><button type="button" data-a="no">' + t.r + '</button><button type="button" data-a="el" class="ac-s">' + t.c + '</button></div>';
    caja.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var op = caja.querySelector('.ac-op'), a = b.dataset.a;
      if (a === 'el' && op.hidden) { op.hidden = false; b.textContent = t.g; return; }
      if (a === 'si') aplicar({ e: true, u: true });
      else if (a === 'no') aplicar({ e: false, u: false });
      else aplicar({ e: op.querySelector('[data-k=e]').checked, u: op.querySelector('[data-k=u]').checked });
      caja.hidden = true;
    });
    document.body.appendChild(caja);
  }
  var est = document.createElement('style');
  est.textContent = '.aviso-cookies{position:fixed;left:16px;bottom:16px;z-index:1000;width:min(430px,calc(100vw - 32px));box-sizing:border-box;background:#fff;color:#16211C;border:1px solid #DCE5E0;border-radius:14px;box-shadow:0 14px 44px rgba(12,44,30,.24);padding:18px 20px;font-size:14.5px;line-height:1.5}.aviso-cookies[hidden],.ac-op[hidden]{display:none}.aviso-cookies p{margin:0 0 12px}.aviso-cookies .ac-t{font-weight:600;font-size:17px;margin-bottom:6px}.aviso-cookies a{color:#1C5C41;text-decoration:underline}.ac-op{display:grid;gap:8px;margin-bottom:14px}.ac-op label{display:flex;gap:9px;align-items:center}.ac-b{display:flex;flex-wrap:wrap;gap:8px}.ac-b button{flex:1 1 110px;min-height:44px;border-radius:999px;border:1px solid #1C5C41;background:#1C5C41;color:#fff;font:inherit;font-weight:500;padding:8px 16px;cursor:pointer}.ac-b .ac-s{background:#fff;color:#1C5C41}.ac-b button:focus-visible{outline:3px solid #99C02A;outline-offset:2px}.enlace-cookies{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer}@media print{.aviso-cookies{display:none}}';
  document.head.appendChild(est);
  if (!preferencia()) mostrar();
  var pie = document.querySelector('.foot-bottom');
  if (pie) {
    var bt = document.createElement('button');
    bt.type = 'button'; bt.className = 'enlace-cookies'; bt.textContent = t.f; bt.addEventListener('click', mostrar);
    var par = pie.querySelector('.foot-legal-links');
    if (par) { par.appendChild(document.createTextNode(' · ')); par.appendChild(bt); }
    else { par = document.createElement('p'); par.appendChild(bt); pie.insertBefore(par, pie.firstChild); }
  }
})();
