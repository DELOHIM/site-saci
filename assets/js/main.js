const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav-links');
if(menuBtn){menuBtn.addEventListener('click',()=>{nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',nav.classList.contains('open'))})}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));

document.querySelectorAll('form[data-demo-form]').forEach(form=>{form.addEventListener('submit',e=>{e.preventDefault();const msg=form.querySelector('.form-status')||document.querySelector('#form-msg');if(msg){msg.textContent=form.dataset.success||'Merci. Votre demande a bien ete preparee. Connectez ce formulaire a votre service de messagerie avant la mise en production.';msg.classList.add('show')}form.reset()})});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{const value=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('[data-category]').forEach(card=>{card.style.display=(value==='all'||card.dataset.category===value)?'block':'none'})}));

const lightbox=document.querySelector('.lightbox');
if(lightbox){const lbImg=lightbox.querySelector('img');document.querySelectorAll('.gallery-item img').forEach(img=>img.addEventListener('click',()=>{lbImg.src=img.src;lbImg.alt=img.alt;lightbox.classList.add('open')}));lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.tagName==='BUTTON')lightbox.classList.remove('open')});document.addEventListener('keydown',e=>{if(e.key==='Escape')lightbox.classList.remove('open')})}

document.querySelectorAll('.map-dot').forEach(dot=>dot.addEventListener('click',()=>{const panel=document.querySelector('#map-info');if(!panel)return;panel.querySelector('[data-map-title]').textContent=dot.dataset.name;panel.querySelector('[data-map-copy]').textContent=dot.dataset.copy;panel.querySelector('[data-map-focus]').textContent=dot.dataset.focus}));

(function(){
  const path=window.location.pathname;
  const isEn=path.includes('/en/');
  const file=(path.split('/').pop()||'index.html');
  const mapFrToEn={'index.html':'index.html','a-propos.html':'about.html','programmes.html':'programmes.html','projets.html':'projects.html','actualites.html':'news.html','galerie.html':'gallery.html','partenaires.html':'partners.html','transparence.html':'transparency.html','contact.html':'contact.html','soutenir.html':'support.html','domaines.html':'areas.html','financement.html':'funding.html'};
  const mapEnToFr=Object.fromEntries(Object.entries(mapFrToEn).map(([k,v])=>[v,k]));
  const sw=document.querySelector('.lang-switch');
  if(!sw)return;
  const links=sw.querySelectorAll('a');
  if(isEn){if(links[0])links[0].href='../'+(mapEnToFr[file]||'index.html');if(links[1])links[1].href=file;}
  else{if(links[0])links[0].href=file;if(links[1])links[1].href='en/'+(mapFrToEn[file]||'index.html');}
})();

// Filtrage de la galerie SACI Congo
const galleryButtons=document.querySelectorAll('[data-gallery-filter]');
const galleryPhotos=document.querySelectorAll('[data-gallery-category]');
galleryButtons.forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.galleryFilter;let visible=0;
 galleryButtons.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 galleryPhotos.forEach(photo=>{photo.hidden=!(filter==='all'||photo.dataset.galleryCategory===filter);if(!photo.hidden)visible++;});
 const counter=document.querySelector('.gallery-count');if(counter)counter.textContent=visible+(document.documentElement.lang==='en'?' field photographs':' photographies de terrain');
}));
