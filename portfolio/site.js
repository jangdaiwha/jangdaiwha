// shared by every page: language (Thai by default) and palette (gold by default), both remembered across pages
(function(){
  const root = document.documentElement;
  function remember(k, v){ try{ localStorage.setItem(k, v) }catch(e){} }
  function recall(k){ try{ return localStorage.getItem(k) }catch(e){ return null } }

  function setLang(l){
    root.dataset.lang = l; root.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === l));
    remember('lang', l);
  }
  const themes = ['gold', 'sun', 'jade', 'dusk'];
  function setTheme(t){
    if(!themes.includes(t)) t = 'gold';
    root.dataset.theme = t;
    document.querySelectorAll('.theme button').forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === t));
    remember('theme', t);
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
  document.querySelectorAll('.theme button').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeSet)));
  setLang(recall('lang') === 'en' ? 'en' : 'th');
  setTheme(recall('theme'));
  window.setLang = setLang; window.setTheme = setTheme;
})();
