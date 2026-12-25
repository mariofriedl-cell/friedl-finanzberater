/* Handymenü: drei Striche öffnen und schließen die Reiter (alle Seiten) */
(function(){
  var btn=document.querySelector('.mf-burger'); if(!btn) return;
  var menu=document.getElementById(btn.getAttribute('aria-controls'));
  function set(o){menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false');}
  function drin(el){return btn.contains(el)||menu.contains(el);}
  btn.addEventListener('click',function(){set(!menu.classList.contains('open'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){set(false);btn.focus();}});
  document.addEventListener('click',function(e){if(!drin(e.target)||(menu.contains(e.target)&&e.target.closest('a')))set(false);});
  menu.addEventListener('focusout',function(e){if(e.relatedTarget&&!drin(e.relatedTarget))set(false);});
})();
/* Aufklappmenü „Beratungsthemen“ im gemeinsamen Seitenkopf: Maus, Tastatur und Touch (gleiches Verhalten wie auf der Startseite) */
(function(){
  var wrap=document.querySelector('.mf-dd'); if(!wrap) return;
  var btn=wrap.querySelector('.mf-ddb'), menu=wrap.querySelector('.mf-ddp'), maus=window.matchMedia('(hover:hover)');
  function set(o){menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false');}
  btn.addEventListener('click',function(e){set(e.detail&&maus.matches?true:!menu.classList.contains('open'));});
  wrap.addEventListener('mouseenter',function(){if(maus.matches)set(true);});
  wrap.addEventListener('mouseleave',function(){if(maus.matches)set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){set(false);btn.focus();}});
  document.addEventListener('click',function(e){if(!wrap.contains(e.target)||e.target.closest('.mf-ddp a'))set(false);});
  wrap.addEventListener('focusout',function(e){if(e.relatedTarget&&!wrap.contains(e.relatedTarget))set(false);});
})();
