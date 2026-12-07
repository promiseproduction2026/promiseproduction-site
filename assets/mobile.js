document.addEventListener('DOMContentLoaded',function(){
  var hd=document.querySelector('.site-hd'),bt=document.querySelector('.hd-toggle');
  if(hd&&bt){bt.addEventListener('click',function(){var o=hd.classList.toggle('open');bt.setAttribute('aria-expanded',o?'true':'false');bt.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');});}
});
