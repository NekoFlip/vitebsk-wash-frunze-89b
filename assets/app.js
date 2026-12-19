(function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=document.body.classList.toggle('nav-open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'ЗАКРЫТЬ':'МЕНЮ';});}
  var l=n?n.querySelectorAll('a'):[];
  for(var i=0;i<l.length;i++){l[i].addEventListener('click',function(){document.body.classList.remove('nav-open');if(b){b.textContent='МЕНЮ';b.setAttribute('aria-expanded','false');}});}
})();
