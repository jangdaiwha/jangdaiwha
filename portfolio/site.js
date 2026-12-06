// language switch shared by every page: Thai by default, choice remembered across pages
(function(){
  const root = document.documentElement;
  function setLang(l){
    root.dataset.lang = l; root.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === l));
    try{ localStorage.setItem('lang', l) }catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.set)));
  let saved = null; try{ saved = localStorage.getItem('lang') }catch(e){}
  setLang(saved === 'en' ? 'en' : 'th');
  window.setLang = setLang;
})();
