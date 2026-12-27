$(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'id';

  /* Bahasa: teks Indonesia dibaca dari HTML, Inggris dari atribut data-en*. */
  const bindings = [
    ['data-en', $el => $el.text(), ($el, v) => $el.text(v)],
    ['data-en-alt', $el => $el.attr('alt'), ($el, v) => $el.attr('alt', v)],
    ['data-en-src', $el => $el.attr('src'), ($el, v) => $el.attr('src', v)],
    ['data-en-label', $el => $el.attr('aria-label'), ($el, v) => $el.attr('aria-label', v)],
    ['data-en-placeholder', $el => $el.attr('placeholder'), ($el, v) => $el.attr('placeholder', v)],
  ];
  const strings = [];
  bindings.forEach(([attr, read, write]) => {
    $(`[${attr}]`).each(function () {
      const $el = $(this);
      strings.push({ $el, write, id: read($el), en: $el.attr(attr) });
    });
  });
  const titles = { id: document.title, en: 'Diego Ray, full-stack developer in Bali' };
  const messages = {
    id: { hint: 'Klik untuk menyalin', ok: 'Tersalin. Tinggal paste.', fail: 'Browser menolak menyalin. Pilih teksnya secara manual.' },
    en: { hint: 'Click to copy', ok: 'Copied. Ready to paste.', fail: 'The browser blocked copying. Select the text manually.' },
  };

  function readSavedLang() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'id';
    strings.forEach(s => s.write(s.$el, s[lang]));
    document.documentElement.lang = lang;
    document.title = titles[lang];
    $('[data-lang]').each(function () {
      $(this).attr('aria-pressed', String(this.dataset.lang === lang));
    });
    $('.status').text(messages[lang].hint);
    showBaliTime();
  }

  $('[data-lang]').on('click', function () {
    setLang(this.dataset.lang);
    try { localStorage.setItem('lang', lang); } catch (e) { /* mode privat */ }
  });

  /* Jam di Bali */
  function showBaliTime() {
    $('#bali-time').text(new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
      hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar',
    }).format(new Date()) + ' (UTC+8)');
  }
  setInterval(showBaliTime, 15000);

  /* Panel kontak */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      /* Cadangan untuk browser yang menolak Clipboard API */
      const back = document.activeElement;
      const $tmp = $('<textarea readonly>').val(text).css({ position: 'fixed', top: 0, opacity: 0 }).appendTo('body');
      $tmp[0].select();
      const ok = document.execCommand('copy');
      $tmp.remove();
      if (back) back.focus({ preventScroll: true });
      return ok;
    }
  }

  let resetTimer;
  $('.items button').on('click', async function () {
    const $item = $(this).closest('li');
    const text = this.hasAttribute('data-copy-self') ? $(this).find('b').text() : this.dataset.copy;
    const result = (await copyText(text)) ? 'ok' : 'fail';
    $('.items li').removeClass('copied');
    if (result === 'ok') $item.addClass('copied');
    $('.status').text(messages[lang][result]);
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      $item.removeClass('copied');
      $('.status').text(messages[lang].hint);
    }, 3000);
  });

  $('#find').on('input', function () {
    const q = this.value.trim().toLowerCase();
    let shown = 0;
    $('.items li').each(function () {
      const match = $(this).text().toLowerCase().includes(q);
      this.hidden = !match;
      if (match) shown += 1;
    });
    $('.empty').prop('hidden', shown > 0);
  });

  $('.panel').on('keydown', function (e) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const stops = $('#find').add('.items li:not([hidden]) button').get();
    const at = stops.indexOf(document.activeElement);
    const to = stops[at + (e.key === 'ArrowDown' ? 1 : -1)];
    if (at === -1 || !to) return;
    e.preventDefault();
    to.focus();
  });

  /* Di puncak halaman, header tembus pandang di atas bentuk oranye */
  const $menu = $('#menu');
  function syncHeader() {
    const menuOpen = $menu.hasClass('show') || $menu.hasClass('collapsing');
    $('.topbar').toggleClass('at-top', window.scrollY < 8 && !menuOpen);
  }
  $(window).on('scroll', syncHeader);
  $menu.on('show.bs.collapse', () => $('.topbar').removeClass('at-top'));
  $menu.on('hidden.bs.collapse', syncHeader);
  syncHeader();

  /* Menu mobile menutup setelah memilih tujuan */
  $('#menu .navbar-nav a').on('click', function () {
    const menu = bootstrap.Collapse.getInstance(document.getElementById('menu'));
    if (menu) menu.hide();
  });

  new Swiper('.lapangin .swiper', {
    speed: reduceMotion ? 0 : 450,
    spaceBetween: 16,
    navigation: { prevEl: '.slide-nav .prev', nextEl: '.slide-nav .next' },
  });

  AOS.init({ once: true, duration: 600, offset: 80, disable: reduceMotion });

  const browserLang = (navigator.language || 'id').toLowerCase().startsWith('id') ? 'id' : 'en';
  setLang(readSavedLang() || browserLang);
});
