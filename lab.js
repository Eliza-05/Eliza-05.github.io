/* shared: back-to-index pill. data-lab="n/7 · title" on <body>, data-labbar="dark" for dark pages */
(function(){
  const b=document.body, t=b.dataset.lab; if(!t) return;
  const bar=document.createElement('div'); bar.className='labbar'+(b.dataset.labbar==='dark'?' dark':'')+(b.dataset.labpos==='bottom'?' bottom':'');
  const concept=b.dataset.labpos==='bottom';
  bar.innerHTML='<a></a><span></span>'; const a=bar.querySelector('a'); a.href=concept?'index.html#conceptos':'index.html#lab'; a.textContent=concept?'Todos los conceptos':'Índice del laboratorio'; bar.querySelector('span').textContent=t;
  b.prepend(bar);
})();
/* shared Liquid Glass helpers */
window.LG={
  chromium:/Chrome\//.test(navigator.userAgent)&&!/Firefox|FxiOS|CriOS/.test(navigator.userAgent),
  reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,
  /* displacement map for a rounded rect: rim pixels sample inward, like a thick convex lens */
  lensMap(w,h,r,bevel){
    w=Math.max(2,Math.round(w));h=Math.max(2,Math.round(h));
    const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const img=x.createImageData(w,h);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-(w/2-r),qy=Math.abs(py)-(h/2-r);
      const ox=Math.max(qx,0),oy=Math.max(qy,0),d=Math.hypot(ox,oy)+Math.min(Math.max(qx,qy),0)-r;
      const t=Math.max(0,Math.min(1,1+d/bevel));let nx=0,ny=0;
      if(qx>0||qy>0){const l=Math.hypot(ox,oy)||1;nx=ox/l*Math.sign(px);ny=oy/l*Math.sign(py);}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
      const k=Math.pow(t,2.2),o=(j*w+i)*4;img.data[o]=128-nx*k*127;img.data[o+1]=128-ny*k*127;img.data[o+2]=128;img.data[o+3]=255;}
    x.putImageData(img,0,0);return c.toDataURL();
  },
  setMap(feImageId,w,h,r,bevel){const m=document.getElementById(feImageId);if(!m)return;m.setAttribute('href',this.lensMap(w,h,r,bevel));m.setAttribute('width',Math.round(w));m.setAttribute('height',Math.round(h));}
};
