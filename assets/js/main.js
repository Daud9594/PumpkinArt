
// Professional site JS: load gallery, lightbox, mailto fallback, small interactions
document.addEventListener('DOMContentLoaded', ()=>{
  // set year
  document.querySelectorAll('#year,#year2,#year3,#year4').forEach(el=>{ if(el) el.textContent = new Date().getFullYear() });

  // load gallery index for preview and gallery page
  fetch('gallery_index.json').then(r=>r.json()).then(items=>{
    // preview on home
    const preview = document.getElementById('previewGrid') || document.getElementById('preview');
    if(preview){
      items.slice(0,6).forEach(it=>{
        const a = document.createElement('a'); a.href = it.src; a.className='item';
        const img = document.createElement('img'); img.src = it.src; img.alt = it.title;
        a.appendChild(img); preview.appendChild(a);
        a.addEventListener('click', e=>{ e.preventDefault(); openLightbox(it); });
      });
    }
  });

  // lightbox functions
  window.openLightbox = (it)=>{
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const meta = document.getElementById('lightboxMeta');
    img.src = it.src; img.alt = it.title;
    meta.textContent = it.title + (it.year ? ' • '+it.year : '');
    lb.classList.add('open'); lb.setAttribute('aria-hidden','false');
  };
  function closeLightbox(){ const lb=document.getElementById('lightbox'); lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); }
  document.querySelectorAll('.lightbox .close').forEach(b=>b.addEventListener('click', closeLightbox));
  document.getElementById('lightbox')?.addEventListener('click', (e)=>{ if(e.target.id==='lightbox') closeLightbox(); });

  // sendMail fallback - opens mail client
  window.sendMail = function(e){
    e.preventDefault();
    const n=document.getElementById('name').value||'';
    const em=document.getElementById('email').value||'';
    const msg=document.getElementById('message').value||'';
    const to=document.getElementById('mailLink')?.getAttribute('href') || 'mailto:artist@example.com';
    const subject=encodeURIComponent('Message from website by '+n);
    const body=encodeURIComponent(msg + '\n\nFrom: '+n+' — '+em);
    window.location.href = to + '?subject=' + subject + '&body=' + body;
    return false;
  };
});
