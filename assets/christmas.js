(() => {
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const layer=document.querySelector('.ec-snow');
 if(!layer || !Element.prototype.animate) return;
 for(let i=0;i<24;i++){
  const flake=document.createElement('i');
  const size=2+i%3;
  flake.style.cssText='left:'+((i*37)%100)+'%;width:'+size+'px;height:'+size+'px';
  layer.append(flake);
  flake.animate([{transform:'translate(0,-12px)'},{transform:'translate(35px,100vh)'}],{duration:3500+i%4*350,delay:-(i*173%3500),iterations:1});
 }
 setTimeout(()=>layer.remove(),5000);
})();
