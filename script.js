(function(){
  // Mobile menu toggle
  function setupMenu(toggleId){
    const btn = document.getElementById(toggleId);
    if(!btn) return;
    btn.addEventListener('click', function(){
      const nav = document.getElementById('primary-nav');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if(nav.classList.contains('open')){
        nav.classList.remove('open');
      } else {
        nav.classList.add('open');
      }
    });
  }
  setupMenu('menuToggle');
  setupMenu('menuToggle2');
  setupMenu('menuToggle3');
  setupMenu('menuToggle4');
  setupMenu('menuToggle5');

  // Add keyboard focus styles for project cards
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card=>{
    card.addEventListener('focus', ()=> card.classList.add('focus'));
    card.addEventListener('blur', ()=> card.classList.remove('focus'));
  });
})();