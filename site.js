/* the menu: opens from the two lines in the top corner. edit the links here and they change on every page. */
(function () {
  var links = [
    ['home', 'index.html'],
    ['about me', 'index.html#about'],
    ['the ritual', 'ritual.html'],
    ['root & reawaken', '', 'soon'],
    ['girl code', 'https://joingirlcode.com'],
    ['the barcelona retreat', 'https://joingirlcode.com/retreat.html'],
    ['free gifts', 'free.html'],
    ['the inner circle', 'join.html']
  ];

  var menu = document.createElement('div');
  menu.className = 'menu';
  menu.id = 'site-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', 'menu');
  menu.innerHTML =
    '<div class="menu-head"><a class="logo" href="index.html">alex faraday</a>' +
    '<button class="menu-close" type="button" aria-label="close menu"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 2l12 12M14 2L2 14"/></svg></button></div>' +
    '<nav>' + links.map(function (l) {
      if (!l[1]) return '<a aria-disabled="true">' + l[0] + ' <small>' + l[2] + '</small></a>';
      var ext = /^https?:/.test(l[1]) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + l[1] + '"' + ext + '>' + l[0] + '</a>';
    }).join('') + '</nav>' +
    '<div class="menu-foot"><a href="https://www.instagram.com/alexfaraday_/" target="_blank" rel="noopener">@alexfaraday_</a></div>';
  document.body.appendChild(menu);

  var open = document.querySelectorAll('.burger');
  function set(on) {
    menu.classList.toggle('is-open', on);
    document.body.classList.toggle('menu-open', on);
    open.forEach(function (b) { b.setAttribute('aria-expanded', on); });
    if (on) menu.querySelector('.menu-close').focus();
  }
  open.forEach(function (b) { b.addEventListener('click', function () { set(true); }); });
  menu.querySelector('.menu-close').addEventListener('click', function () { set(false); });
  menu.querySelectorAll('nav a[href]').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
