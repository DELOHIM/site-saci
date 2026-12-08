/* SACI Congo - lightweight animations, no dependencies */
(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const nav=document.querySelector('.nav');
 if(!reduced){
  const bar=document.createElement('div');bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  let scheduled=false;
  const update=()=>{const total=document.documentElement.scrollHeight-window.innerHeight;bar.style.transform=`scaleX(${total>0?Math.min(1,window.scrollY/total):0})`;nav?.classList.toggle('is-scrolled',window.scrollY>16);scheduled=false};
  window.addEventListener('scroll',()=>{if(!scheduled){requestAnimationFrame(update);scheduled=true}},{passive:true});update();
 }
 if(reduced||!('IntersectionObserver' in window))return;
 const selectors='.project-card,.article-card,.field-story,.partner-box,.support-option,.funding-card,.gallery-item,.mini-news,.doc-item,.section-kicker,.section>.container>h2,.section>.container>.eyebrow';
 const elements=[...document.querySelectorAll(selectors)].filter(el=>!el.classList.contains('reveal'));
 elements.forEach((el,index)=>{el.classList.add('motion-enter');el.style.setProperty('--motion-delay',`${(index%4)*75}ms`)});
 document.documentElement.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.06,rootMargin:'0px 0px 45px 0px'});
 elements.forEach(el=>observer.observe(el));
 // Existing .reveal elements are controlled by main.js. Avoid hiding content when JS is unavailable.
 document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight+40)el.classList.add('visible')});
})();
