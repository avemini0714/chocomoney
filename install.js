(()=>{
 let installEvent;
 const guide=document.querySelector('#installGuide'),button=document.querySelector('#installApp');
 function hide(){guide.hidden=true}
 if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone||window.top!==window)hide();
 window.addEventListener('beforeinstallprompt',e=>{
   e.preventDefault();installEvent=e;button.hidden=false;
 });
 button.onclick=async()=>{
   const event=installEvent;if(!event)return;
   installEvent=null;button.hidden=true;
   await event.prompt();
   if((await event.userChoice).outcome==='accepted')hide();
 };
 window.addEventListener('appinstalled',hide);
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
