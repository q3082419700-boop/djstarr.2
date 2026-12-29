const tabs=[...document.querySelectorAll('.tab')];const panels={convert:'convert',library:'library-preview',contact:'contact-preview'};tabs.forEach(btn=>btn.addEventListener('click',()=>{tabs.forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-pressed',String(x===btn))});Object.entries(panels).forEach(([key,id])=>document.getElementById(id).hidden=key!==btn.dataset.panel)}));tabs.forEach(x=>x.setAttribute('aria-pressed',String(x.classList.contains('active'))));
const demos=[['Midnight Loop','Demo Artist','MP3'],['After Hours','Demo Artist','FLAC'],['On The Deck','Demo Artist','MP3'],['Night Shift','Demo Artist','WAV']];const search=document.querySelector('#search');function renderSongs(){const q=search.value.toLowerCase().trim();const rows=demos.map((d,i)=>({d,i})).filter(({d})=>d.join(' ').toLowerCase().includes(q));const list=document.querySelector('#songs');list.replaceChildren();rows.forEach(({d,i})=>{const row=document.createElement('div');row.className='minisong';row.innerHTML='<i class="cover cover'+(i+1)+'"></i><div><b>'+d[0]+'</b><small>'+d[1]+'</small></div><span>'+d[2]+'</span>';list.append(row)});if(!rows.length)list.textContent='没有匹配的示例歌曲';document.querySelector('#song-count').textContent=rows.length+' / '+demos.length+' 首'}search.addEventListener('input',renderSongs);renderSongs();
document.querySelector('#copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText('brew install ffmpeg');e.target.textContent='已复制';setTimeout(()=>e.target.textContent='复制',1800)}catch(e){alert('请手动复制终端中的指令。')}});

(function setupMotion(){
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches || !('IntersectionObserver' in window)) return;
  const root=document.documentElement;
  const items=[...document.querySelectorAll('.section-heading,.feature,.library-copy,.library-illustration,.steps article,.setup,.faq,.closing-copy,.strip-inner>div')];
  const groups=[...document.querySelectorAll('.features,.steps,.strip-inner')];
  groups.forEach(group=>Array.from(group.children).forEach((el,i)=>el.style.setProperty('--reveal-delay',Math.min(i%3,2)*85+'ms')));
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){target.classList.add('is-visible');observer.unobserve(target);}
    });
  },{threshold:0,rootMargin:'0px 0px -12px 0px'});
  items.forEach(el=>{el.classList.add('reveal');if(el.getBoundingClientRect().top < window.innerHeight)el.classList.add('is-visible');else observer.observe(el)});
  root.classList.add('motion-ready');
  const bar=document.createElement('div');bar.className='read-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
  let queued=false;
  const hero=document.querySelector('.hero'),art=document.querySelector('.hero-art');
  const closing=document.querySelector('.closing'),record=document.querySelector('.closing-record');
  const library=document.querySelector('.library-illustration'),drag=document.querySelector('.drag-note');
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function draw(){
    queued=false;
    if(reduced.matches)return;
    const y=window.scrollY,h=window.innerHeight;
    const max=Math.max(1,document.documentElement.scrollHeight-h);
    bar.style.transform='scaleX('+clamp(y/max,0,1)+')';
    if(hero&&art&&hero.getBoundingClientRect().bottom>0)art.style.setProperty('--hero-shift',clamp(y*.1,0,42)+'px');
    if(closing&&record){const rect=closing.getBoundingClientRect();if(rect.top<h&&rect.bottom>0)record.style.setProperty('--record-rotation',clamp((h-rect.top)*.12,0,100)+'deg')}
    if(library&&drag){const rect=library.getBoundingClientRect();if(rect.top<h&&rect.bottom>0)drag.style.setProperty('--drag-shift',clamp((rect.top-h*.4)*.045,-16,16)+'px')}
  }
  function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  function onMotionChange(){if(reduced.matches){root.classList.remove('motion-ready');observer.disconnect();bar.remove();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);items.forEach(el=>el.classList.add('is-visible'))}}
  if(reduced.addEventListener)reduced.addEventListener('change',onMotionChange);
  schedule();
})();
