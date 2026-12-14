const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const GH='https://github.com/rahulmsuresh70-commits';

const PROJECTS=[
 {src:'images/joob1.png',alt:'AI-Based Resume Analyzer & Job Matcher',title:'Resume Analyzer & Job Matcher',subtitle:'AI / Web Application',
  description:'A web-based AI-powered platform that automates resume analysis and matches candidates to relevant job postings, streamlining the recruitment process.',
  link:'https://github.com/rahulmsuresh70-commits/Jobmatcher',stats:'Python • Django • MySQL',tools:['Python','Django','HTML5','CSS3','JavaScript','MySQL'],
  deliverables:['Secure registration, login and OTP verification','Scalable, secure Django backend architecture','Automated resume analysis and job matching']},
 {src:'images/fot2.jpg',alt:'Intercollege Football Registration Portal',title:'Football Registration Portal',subtitle:'Sports / Web Application',
  description:'A full-stack web portal to manage tournament registration, team tracking and record management for an intercollege football event.',
  link:GH,stats:'PHP • MySQL • Digital automation',tools:['PHP','HTML5','CSS3','JavaScript','MySQL'],
  deliverables:['Tournament registration and team tracking','Automated modules for centralized data handling','Less manual administrative work for organizers']},
 {src:'images/visioncart.png',alt:'Vision Cart e-commerce website',title:'Vision Cart',subtitle:'E-Commerce / Web Application',
  description:'An online eyewear shopping platform where users can browse and purchase eyeglasses and spectacles.',link:'https://github.com/rahulmsuresh70-commits/VisionCart',tools:[],deliverables:[]},
 {src:'images/foodindia.png',alt:'Food India food-ordering website',title:'Food India',subtitle:'Food Ordering / Web Application',
  description:'An online food-ordering platform that allows users to explore food options and place orders.',link:'https://github.com/rahulmsuresh70-commits/Food-and-Restaurant-',tools:[],deliverables:[]},
 {src:'images/civicfix.png',alt:'CivicFix civic issue management platform',title:'CivicFix',subtitle:'Civic Issue Management / Web Application',
  description:'A civic issue management platform.',link:'https://github.com/rahulmsuresh70-commits/My_project',tools:['Python','Django','Django REST Framework','REST API','React','PostgreSQL','SQL'],deliverables:[]}
];
const CERTS=[
 {title:'Artificial Intelligence',subtitle:'IPCS Global • 90 Hours Training',description:'Certificate of Achievement for ninety hours of Artificial Intelligence training from IPCS Global.',src:'images/certificate1.png',href:'#',stats:'IPCS Global • 90 Hours',tools:['Artificial Intelligence'],deliverables:[]}
];
const TECH=[['Python','python-plain colored'],['Java','java-plain colored'],['C++','cplusplus-plain colored'],['C','c-plain colored'],['PHP','php-plain colored'],['JavaScript','javascript-plain colored'],['TypeScript','typescript-plain colored'],
['HTML','html5-plain colored'],['CSS','css3-plain colored'],['Bootstrap','bootstrap-plain colored'],['Tailwind','tailwindcss-original colored'],['Django','django-plain'],['FastAPI','fastapi-plain colored'],['React','react-original colored'],['Next.js','nextjs-plain'],['Node.js','nodejs-plain colored'],
['MySQL','mysql-plain colored'],['PostgreSQL','postgresql-plain colored'],['MongoDB','mongodb-plain colored'],['SQLite','sqlite-plain colored'],['Git','git-plain colored'],['GitHub','github-original'],['VS Code','vscode-plain colored'],['PyCharm','pycharm-plain colored'],['Linux','linux-plain']];

/* ---------- reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.15});
const observeReveals=()=>$$('.rv,.line-mask').forEach(el=>io.observe(el));

/* ---------- counters ---------- */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,end=+el.dataset.count,t0=performance.now(),dur=1400;
 const tick=t=>{const p=Math.min(1,(t-t0)/dur);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);};reduce?el.textContent=end:requestAnimationFrame(tick);}),{threshold:.6});

/* ---------- 3D tilt ---------- */
function initTilt(){ if(reduce) return;
 $$('.tilt[data-tilt]').forEach(el=>{const host=el.closest('.scene')||el.parentElement,max=+el.dataset.tilt||10;
  host.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   el.classList.add('moving');el.style.transform=`rotateY(${(x-.5)*max*2}deg) rotateX(${(.5-y)*max*2}deg) scale(1.02)`;el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%');});
  host.addEventListener('pointerleave',()=>{el.classList.remove('moving');el.style.transform='';});});}

/* ---------- projects ---------- */
function renderProjects(){const box=$('#projects-3d');if(!box)return;
 box.innerHTML=PROJECTS.map((p,i)=>`<article class="proj-card rv ${i%2?'flip':''}" data-i="${i}" tabindex="0" style="--d:${i*.1}s">
 <div class="proj-media scene"><div class="tilt" data-tilt="9" style="position:relative;width:100%"><div class="browser z20"><div class="browser-bar"><i></i><i></i><i></i></div><img src="${p.src}" alt="${p.alt}" loading="lazy"></div></div><span class="proj-badge">PROJECT 0${i+1}</span></div>
 <div class="proj-info"><span class="proj-num">0${i+1}</span><span class="sec-label text-neutral-400">${p.subtitle}</span>
 <h3 class="text-3xl md:text-5xl font-black uppercase tracking-tight leading-[0.95]">${p.title}</h3>
 <p class="text-sm md:text-base text-neutral-300 leading-relaxed max-w-md">${p.description}</p>
 <div class="flex flex-wrap gap-2">${p.tools.map(t=>`<span class="tag3d">${t}</span>`).join('')}</div>
 <span class="view-btn">View details <span>→</span></span></div></article>`).join('');
 $$('.proj-card',box).forEach(c=>{const open=()=>window.openProjectModal&&window.openProjectModal(PROJECTS[+c.dataset.i]);c.addEventListener('click',open);c.addEventListener('keydown',e=>{if(e.key==='Enter')open();});});}

/* ---------- coverflow ---------- */
function renderCerts(){const st=$('#cf-stage');if(!st)return;let a=CERTS.length>1?1:0,sx=null,moved=false;
 st.innerHTML=CERTS.map((c,i)=>`<div class="cf-item" data-i="${i}"><div class="cf-face"><img src="${c.src}" alt="${c.title}" draggable="false"></div></div>`).join('');
 const items=$$('.cf-item',st),dots=$('#cf-dots'),cap=$('#cf-caption');
 dots.innerHTML=CERTS.map((_,i)=>`<button class="cf-dot" aria-label="Certificate ${i+1}" data-i="${i}"></button>`).join('');
 const layout=()=>{items.forEach((it,i)=>{const o=i-a,ab=Math.abs(o),s=o===0?1:Math.max(.7,1-ab*.14);
  it.style.transform=`translateX(${o*(innerWidth<700?46:56)}%) translateZ(${-ab*210}px) rotateY(${o===0?0:o>0?-50:50}deg) scale(${s})`;
  it.style.opacity=ab>2?0:1-ab*.28;it.style.zIndex=10-ab;it.style.filter=o===0?'none':'brightness(.55)';it.style.pointerEvents=ab>2?'none':'auto';});
  $$('.cf-dot',dots).forEach((d,i)=>d.classList.toggle('on',i===a));
  cap.innerHTML=`<span class="sec-label text-neutral-400">${CERTS[a].subtitle}</span><h3 class="text-2xl md:text-4xl font-black uppercase tracking-tight mt-2">${CERTS[a].title}</h3>`;};
 const go=n=>{a=(n+CERTS.length)%CERTS.length;layout();};
 $('#cf-prev').onclick=()=>go(a-1);$('#cf-next').onclick=()=>go(a+1);
 dots.addEventListener('click',e=>{const b=e.target.closest('.cf-dot');if(b)go(+b.dataset.i);});
 st.addEventListener('click',e=>{if(moved)return;const it=e.target.closest('.cf-item');if(!it)return;const i=+it.dataset.i;i===a?window.openProjectModal&&window.openProjectModal(CERTS[i]):go(i);});
 st.addEventListener('pointerdown',e=>{sx=e.clientX;moved=false;});
 addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50){moved=true;go(a+(d<0?1:-1));setTimeout(()=>moved=false,50);}sx=null;});
 addEventListener('keydown',e=>{const r=st.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;if(e.key==='ArrowLeft')go(a-1);if(e.key==='ArrowRight')go(a+1);});
 addEventListener('resize',layout);layout();if(CERTS.length<2)['#cf-prev','#cf-next','#cf-dots'].forEach(q=>{const n=$(q);if(n)n.style.display='none';});}

/* ---------- marquee ---------- */
function renderMarquee(){const box=$('#tech-rows');if(!box)return;
 const pill=([n,c])=>`<div class="tech-pill"><i class="devicon-${c}"></i><span>${n}</span></div>`;
 const row=(list,rev)=>{const h=list.map(pill).join('');return `<div class="marquee ${rev?'rev':''}"><div class="marquee-track">${h}${h}</div></div>`;};
 const m=Math.ceil(TECH.length/2);box.innerHTML=row(TECH.slice(0,m+1),false)+row(TECH.slice(m-1).concat(TECH.slice(0,3)),true);}

document.addEventListener('DOMContentLoaded',()=>{window.__p3d=1;renderProjects();renderCerts();renderMarquee();observeReveals();$$('[data-count]').forEach(el=>cio.observe(el));initTilt();});