/* Medição do site da Yzza: Google Analytics 4 e pixel da Meta.
   Só carregam depois que a pessoa aceita no aviso de cookies (LGPD).
   Sem aceite, nenhum script de terceiros é carregado e nenhum cookie é criado.

   PARA ATIVAR: preencha os dois códigos abaixo.
   GA4: "G-XXXXXXXXXX" (Google Analytics, Admin > Fluxos de dados).
   PIXEL: número do pixel (Gerenciador de Eventos da Meta).
   Enquanto estiverem vazios, o aviso de cookies não aparece e nada é medido.
   Para ver o aviso mesmo sem códigos, abra qualquer página com ?cookies=teste */
(function () {
  var GA4 = 'G-V5FGD26EWG';
  var PIXEL = '';

  var CHAVE = 'yzza_cookies';
  var preview = /[?&]cookies=teste/.test(location.search);
  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  var ativo = false;

  function carregar() {
    if (ativo) return;
    ativo = true;
    if (GA4) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GA4);
    }
    if (PIXEL) {
      (function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', PIXEL);
      window.fbq('track', 'PageView');
    }
  }

  /* clique nos botões de cadastro, de entrada e de contato (atributo data-ev) */
  var META = {
    teste_gratis: ['trackCustom', 'TesteGratisClique'],
    assinar_agora: ['track', 'InitiateCheckout'],
    falar_yzza: ['track', 'Contact']
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-ev]');
    if (!a || !ativo) return;
    var ev = a.getAttribute('data-ev');
    var p = {
      origem: a.getAttribute('data-origem') || '',
      plano: a.getAttribute('data-plano') || '',
      ciclo: a.getAttribute('data-ciclo') || '',
      pagina: location.pathname.split('/').pop() || 'index.html'
    };
    if (window.gtag) window.gtag('event', ev, { origem: p.origem, plano: p.plano, ciclo: p.ciclo, pagina: p.pagina, transport_type: 'beacon' });
    if (window.fbq && META[ev]) window.fbq(META[ev][0], META[ev][1], p);
  }, true);

  function aviso() {
    var d = document.createElement('div');
    d.className = 'ck-bar';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML =
      '<p>Usamos cookies para medir as visitas e o resultado dos nossos anúncios. Eles só são ativados se você aceitar. ' +
      'Veja os detalhes na <a href="privacidade.html">página de privacidade</a>.</p>' +
      '<div class="row2"><button type="button" class="btn btn-red" data-ck="sim">Aceitar</button>' +
      '<button type="button" class="btn btn-line" data-ck="nao">Recusar</button></div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-ck]');
      if (!b) return;
      var sim = b.getAttribute('data-ck') === 'sim';
      gravar(sim ? 'sim' : 'nao');
      d.remove();
      if (sim) carregar();
    });
    document.body.appendChild(d);
  }

  function iniciar() {
    var v = ler();
    if (v === 'sim') { carregar(); return; }
    if (v === 'nao') return;
    if (GA4 || PIXEL || preview) aviso();
  }
  if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
