
(function(){
  function closeZoom(){document.querySelector('.atlas-figure-zoom')?.remove();}
  document.addEventListener('click',function(e){
    const image=e.target.closest?.('.visual-unit1 .visual-asset, .web-figure:not(.failed) img');
    if(!image || !image.complete || !image.naturalWidth) return;
    e.preventDefault();
    closeZoom();
    const modal=document.createElement('div');
    modal.className='atlas-figure-zoom';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Enlarged diagram');
    const bar=document.createElement('div');bar.className='atlas-zoom-bar';
    const label=document.createElement('span');label.textContent='Enlarged diagram · scroll to inspect details';
    const button=document.createElement('button');button.className='atlas-zoom-close';button.textContent='Close ×';button.type='button';
    const panel=document.createElement('div');panel.className='atlas-zoom-scroll';
    const clone=image.cloneNode(true);clone.removeAttribute('loading');clone.className='atlas-zoomed-img';
    panel.appendChild(clone);bar.append(label,button);modal.append(bar,panel);document.body.appendChild(modal);
    button.addEventListener('click',closeZoom);
    modal.addEventListener('click',ev=>{if(ev.target===modal)closeZoom()});
    requestAnimationFrame(()=>{panel.scrollLeft=Math.max(0,(panel.scrollWidth-panel.clientWidth)/2)});
  },false);
  function syncFallback(){
    const article=document.getElementById('lesson-page');if(!article)return;
    const hasFailed=!!article.querySelector('.web-figure.failed');
    article.querySelectorAll('.fallback-memory-figure').forEach(el=>{el.hidden=!hasFailed});
  }
  document.addEventListener('error',function(e){if(e.target?.matches?.('.web-figure img'))setTimeout(syncFallback,0)},true);
  window.addEventListener('hashchange',()=>setTimeout(syncFallback,80));
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeZoom()});
})();
