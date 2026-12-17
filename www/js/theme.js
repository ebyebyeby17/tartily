/* Tema Tartily: terang, gelap, atau ikut HP.
   Semua warna berasal dari token CSS di app.css; tema gelap cukup memasang kelas .dark di <html>. */
(function () {
  var mode = 'light', mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null, holdNative = true;
  function isDark() { return mode === 'dark' || (mode === 'auto' && !!(mq && mq.matches)); }
  function native() {
    if (holdNative) return; /* selama layar pembuka tampil, bilah status tetap navy */
    try { if (window.FaMaNative && window.FaMaNative.setTheme) window.FaMaNative.setTheme(isDark() ? 'dark' : 'light'); } catch (e) { /* abaikan */ }
  }
  function apply() {
    var on = isDark();
    document.documentElement.classList.toggle('dark', on);
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = holdNative ? '#1E293B' : (on ? '#0F172A' : '#F8FAFC');
    native();
  }
  window.FaMaTheme = {
    set: function (m) { mode = m || 'light'; apply(); },
    dark: isDark,
    release: function () { holdNative = false; apply(); }
  };
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (mode === 'auto') apply(); });
  /* pasang sedini mungkin supaya tidak berkedip terang */
  try { var st = JSON.parse(localStorage.getItem('tartily.v1') || '{}'); mode = st.theme || 'light'; } catch (e) { /* abaikan */ }
  apply();
})();
