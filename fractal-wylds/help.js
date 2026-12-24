/* The help guide is usable even if the WebGL renderer cannot initialize. */
(()=>{
  'use strict';
  const widget=document.getElementById('help'), dialog=document.getElementById('helpdialog'),
    frame=document.getElementById('helpframe'), close=document.getElementById('closehelp');
  if(!widget||!dialog||!frame||!close)return;
  function openHelp(){
    if(typeof dialog.showModal!=='function'){window.location.href='help.html';return;}
    if(!dialog.open){dialog.showModal();window.dispatchEvent(new Event('wylds-help-open'));close.focus();}
  }
  widget.addEventListener('click',openHelp);
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.getElementById('scene')?.focus();});
  function frameKeyboard(){try{frame.contentDocument?.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();}});}catch{}}
  frame.addEventListener('load',frameKeyboard);
  frameKeyboard();
  window.addEventListener('keydown',e=>{if(e.key==='F1'){e.preventDefault();openHelp();}});
})();
