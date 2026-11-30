(function(){
'use strict';
const root=document.getElementById('app');
const LESSONS=JSON.parse(document.getElementById('lesson-data').textContent);
const UNIT1_VISUALS=JSON.parse(document.getElementById('visual-bank').textContent);
const WEB_VISUALS=JSON.parse(document.getElementById('web-visual-bank').textContent);
const INLINE_MEMORY_ANCHORS=JSON.parse(document.getElementById('inline-visual-anchors').textContent);
const WEEK_TITLES={
 1:'Introduction and Overview',
 2:'Visual Features and Representations',
 3:'Deep Learning Basics',
 4:'Convolutional Neural Networks for Image Classification',
 5:'Beyond Basic CNNs: Architectures, Finetuning and Visualization',
 6:'CNNs for Object Detection and Segmentation',
 7:'Recurrent Neural Networks and their use in Vision',
 8:'Attention Models and Transformers',
 9:'Vision Transformers and Applications',
 10:'Deep Generative Models: GANs and VAEs',
 11:'Deep Generative Models: Diffusion Models',
 12:'Vision-Language Models and Recent Developments'
};
const UNITS=[
 {title:'Unit 1 · Foundations and Deep Learning Basics',weeks:[1,2,3]},
 {title:'Unit 2 · CNNs, Detection and Segmentation',weeks:[4,5,6]},
 {title:'Unit 3 · RNNs, Attention and Transformers',weeks:[7,8]},
 {title:'Unit 4 · Vision Transformers and GANs',weeks:[9,10]},
 {title:'Unit 5 · Diffusion and Vision-Language Models',weeks:[11,12]}
];
const TOPIC_TITLES={
 7:['Recurrent Neural Networks: Introduction','Backpropagation in RNNs','LSTMs and GRUs','Video Understanding using CNNs and RNNs','Code Walkthroughs'],
 8:['Attention in Vision Models: An Introduction','Soft and Hard Attention: Image Captioning','Self-Attention and Transformers','Code Walkthroughs'],
 9:['From Transformers to Vision Transformers','Transformers for Detection','Transformers for Segmentation','Code Walkthroughs'],
 10:['Deep Generative Models: An Introduction','Generative Adversarial Networks','GAN Hacks and Improvements','Variational Autoencoders and Disentanglement','Code Walkthroughs'],
 11:['Introduction to Diffusion Models: DDPMs','Classifier and Classifier-Free Diffusion Guidance','Text-conditioned Diffusion Models','Under the Hood: Sampling, Prediction Space, Noise Schedules, Architectures','Code Walkthroughs'],
 12:['Self-Supervised Learning: SimCLR','Contrastive Learning','Vision-Language Models','CLIP, BLIP, BLIP-2','Code Walkthroughs','Course Conclusion']
};
const lessonMap=Object.fromEntries(LESSONS.map(p=>[p.id,p]));
const byWeek=w=>LESSONS.filter(p=>p.week===w);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=s=>s.length>83?s.slice(0,80)+'…':s;
const url=p=>'#/lesson/'+p.id;
function readState(){try{const s=JSON.parse(localStorage.getItem('cvExamAtlas2026')||'{}');return{done:s.done||[],bookmarks:s.bookmarks||[],last:s.last||null,theme:s.theme||'light',revision:!!s.revision}}catch{return{done:[],bookmarks:[],last:null,theme:null,revision:false}}}
let state=readState();
function saveState(){try{localStorage.setItem('cvExamAtlas2026',JSON.stringify(state))}catch(e){console.warn('Local progress storage unavailable',e)}}
function applyTheme(){let dark=state.theme==='dark'||(!state.theme&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light'}
applyTheme();
const current=()=>{let h=decodeURIComponent(location.hash.replace(/^#\/?/,''));if(h.startsWith('lesson/'))return{kind:'lesson',id:h.slice(7).split('/')[0]};if(h==='formulas')return{kind:'formulas'};if(h==='bookmarks')return{kind:'bookmarks'};return{kind:'home'}};
const percentage=(arr)=>{const ready=arr.filter(p=>!p.pending);return ready.length?Math.round(100*ready.filter(p=>state.done.includes(p.id)).length/ready.length):0};
function progressMeter(items){const p=percentage(items);return `<div class="meter" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${p}% complete"><span style="width:${p}%"></span></div>`}
function navbar(active){
 const weeks=UNITS.map((u,ui)=>`<section class="side-unit">
  <div class="side-unit-head"><strong>UNIT ${ui+1}</strong><span>${percentage(u.weeks.flatMap(byWeek))}%</span></div>
  ${u.weeks.map(w=>{
    const items=byWeek(w),available=items.some(p=>!p.pending);
    return `<details class="week-nav" ${active?.week===w?'open':''}>
     <summary>Week ${w} <small>${items.filter(p=>!p.pending).length}/${items.length} topics</small></summary>
     ${items.map(p=>`<a href="${url(p)}" class="lesson-link ${active?.id===p.id?'current':''} ${p.pending?'pending-topic':''}" ${active?.id===p.id?'aria-current="page"':''}><span>${esc(p.title)}</span><span class="tick">${p.pending?'·':state.done.includes(p.id)?'✓':state.bookmarks.includes(p.id)?'◆':''}</span></a>`).join('')}
    </details>`}).join('')}
 </section>`).join('');
 const appendix=`<section class="side-unit"><div class="side-unit-head"><strong>APPENDIX</strong><span>OPTIONAL</span></div><details class="week-nav" ${active?.week===0?'open':''}><summary>Extra syllabus topics <small>${byWeek(0).filter(p=>!p.pending).length}/${byWeek(0).length}</small></summary>${byWeek(0).map(p=>`<a href="${url(p)}" class="lesson-link ${active?.id===p.id?'current':''} ${p.pending?'pending-topic':''}"><span>${esc(p.title)}</span><span class="tick">${p.pending?'·':state.done.includes(p.id)?'✓':''}</span></a>`).join('')}</details></section>`;
 return `<div class="sidebar-title">SYLLABUS · WEEKS 01–12</div><a class="side-home" href="#/">Course map</a>`+weeks+appendix+
 `<div class="sidebar-foot"><a href="#/formulas">Formula sheet</a><a href="#/bookmarks">Bookmarks (${state.bookmarks.filter(x=>lessonMap[x]).length})</a><div style="margin-top:12px">Saved on this device.<br>J/K: next/previous · /: search · T: theme</div></div>`;
}
function header(){return `<header class="topbar"><div class="brand-area"><button class="header-btn mobile-menu" id="menu-btn" aria-label="Open course navigation" aria-expanded="false">☰</button><a href="#/" class="brand" aria-label="Vision Atlas home"><span class="brandmark" aria-hidden="true">${'<i></i>'.repeat(9)}</span><span>VISION ATLAS</span></a><span class="header-subtitle">Computer Vision · syllabus W01–W12</span></div><div class="header-actions"><button id="search-btn" class="header-btn search-btn" aria-label="Search notes"><span>Search topics</span><span class="kbd">Ctrl K</span><span aria-hidden="true">⌕</span></button><button id="theme-btn" class="header-btn" title="Toggle light/dark theme" aria-label="Toggle theme">◐</button></div></header>`}
function shell(active){root.innerHTML=`${header()}<div id="drawer-overlay" class="drawer-backdrop"></div><div class="layout"><nav class="sidebar" aria-label="Course navigation">${navbar(active)}</nav><main class="main" id="main"></main></div><div id="overlay-root"></div><div id="toast-root" role="status" aria-live="polite"></div>`}
function totalStat(){
 const ready=LESSONS.filter(p=>!p.pending),mainReady=ready.filter(p=>p.week>0);
 const completedWeeks=Array.from({length:12},(_,i)=>i+1).filter(w=>byWeek(w).every(p=>!p.pending)).length;
 const studied=ready.filter(p=>state.done.includes(p.id)).length;
 return `<div class="progress-block"><div class="big-stat"><strong>${mainReady.length}</strong><small>syllabus notes ready</small></div><div class="big-stat"><strong>${completedWeeks} / 12</strong><small>weeks fully covered</small></div><div class="big-stat"><strong>${studied}/${ready.length}</strong><small>available topics studied</small></div></div>`;
}
function homepage(){
 const last=(state.last&&lessonMap[state.last]&&!lessonMap[state.last].pending?lessonMap[state.last]:null)||LESSONS.find(p=>!p.pending);
 return `<div class="route-content">
 <div class="home-eyebrow">COMPUTER VISION / YOUR UPLOADED SYLLABUS</div>
 <h1 class="home-title">Computer Vision<br>Exam Notebook.</h1>
 <p class="home-desc">Concise notes organized by your exact Unit → Week → Topic syllabus. Lecture material is mapped by subject; topics absent from your slides are supplemented using clearly labeled original papers and official references. Units 2–5 have additional topic-linked web figures; the original text and built-in sketches remain available offline.</p>
 ${totalStat()}
 <div class="resume-row"><div><div class="mono-label">CONTINUE STUDYING</div><strong>${esc(last.title)}</strong><small>Week ${last.week} · ${esc(WEEK_TITLES[last.week])}</small></div><a class="btn cta" href="${url(last)}">Read topic →</a></div>
 ${UNITS.map((u,ui)=>`<section class="unit-map"><header><div><div class="home-eyebrow">UNIT 0${ui+1}</div><h2>${esc(u.title.replace(/Unit \d · /,''))}</h2></div><small>${percentage(u.weeks.flatMap(byWeek))}% studied</small></header>
  ${u.weeks.map(w=>{const items=byWeek(w),n=items.filter(p=>!p.pending).length,start=items.find(p=>!p.pending);return `<div class="week-map ${!n?'week-pending':''}"><div class="week-index">${String(w).padStart(2,'0')}</div><div><h3>${esc(WEEK_TITLES[w])}</h3><p>${n===items.length?`${n} topic notes`:`${n} of ${items.length} topics covered by uploaded lectures`}</p>${n?progressMeter(items):''}</div>${start?`<a class="open-btn" href="${url(start)}">Read →</a>`:`<a class="open-btn" href="${url(items[0])}">View →</a>`}</div>`}).join('')}</section>`).join('')}
 <section class="unit-map"><header><div><div class="home-eyebrow">OPTIONAL</div><h2>Appendix</h2></div><small>Only the topics in your syllabus</small></header>
 ${byWeek(0).map(p=>`<div class="week-map ${p.pending?'week-pending':''}"><div class="week-index">·</div><div><h3>${esc(p.title)}</h3><p>${p.pending?'Supplemented with external research':'Supplementary notes from your lecture archive'}</p></div><a class="open-btn" href="${url(p)}">Open →</a></div>`).join('')}</section>
 <div class="notice"><strong>Source alignment.</strong> Archive lecture Week 7 covers syllabus Week 6 (detection and segmentation), lecture Week 8 covers syllabus Week 7 (RNNs), and lecture Week 9 covers syllabus Week 8 (attention) plus brief ViT/DETR examples. The uploaded lecture slides do not cover all syllabus topics. Those gaps have been filled with concise research-based notes, and every such page is explicitly marked with its external primary references.</div>
 </div>`;
}
function inlineWebFigures(p,sectionIndex){
 const images=(WEB_VISUALS[p.id]||[]).filter(im=>im.after===sectionIndex);
 if(!images.length)return '';
 const cards=images.map(im=>`<figure class="web-figure"><div class="web-figure-image"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${esc(im.src)}" alt="${esc(im.title)}"/><p class="image-unavailable">External image unavailable. Open the source link if needed.</p></div><figcaption><strong>${esc(im.title)}</strong><p>${esc(im.caption)}</p><a href="${esc(im.source)}" target="_blank" rel="noopener noreferrer">View original figure & source ↗</a></figcaption></figure>`).join('');
 return `<div class="inline-source-figures"><div class="web-visual-grid">${cards}</div></div>`;
}
function figuresAfterSection(p,index){
 let html=inlineWebFigures(p,index);
 if(UNIT1_VISUALS[p.id] && INLINE_MEMORY_ANCHORS[p.id]===index){html+=(UNIT1_VISUALS[p.id].fallback?`<div class="fallback-memory-figure" hidden>${memoryFigure(p)}</div>`:memoryFigure(p))}
 else if(!UNIT1_VISUALS[p.id] && (WEB_VISUALS[p.id]||[]).length){
   const first=(WEB_VISUALS[p.id]||[]).map(x=>x.after).reduce((a,b)=>Math.min(a,b),Number.POSITIVE_INFINITY);
   if(index===first && hasDiagram(p))html+=offlineVisual(p);
 }
 else if(!UNIT1_VISUALS[p.id] && !(WEB_VISUALS[p.id]||[]).length && hasDiagram(p) && index===0){html+=`<figure class="note-figure">${examDiagram(p.diagram)}</figure>`}
 return html;
}
function offlineVisual(p){
 if(!hasDiagram(p))return '';
 return `<details class="offline-schematic"><summary>Show built-in exam sketch (works offline)</summary><div class="offline-schematic-body">${examDiagram(p.diagram)}</div></details>`;
}
function memoryFigure(p){
  const x=UNIT1_VISUALS[p.id];if(!x)return '';
  const source=x.reference?`<a class="visual-reference" href="${esc(x.reference.url)}" target="_blank" rel="noopener noreferrer">${esc(x.reference.label)} ↗</a>`:'';
  return `<figure class="note-figure visual-unit1" id="diagram"><img class="visual-asset" src="${x.src}" alt="${esc(x.alt)}" loading="lazy" decoding="async"/><figcaption class="visual-caption">${esc(x.caption)}</figcaption>${source}</figure>`;
}
function hasDiagram(p){
  if(p.title==='Code Walkthroughs')return false;
  const skip=new Set(['SIFT Variants: SURF, MOPS and GLOH','Activations, Initialization and Batch Normalization']);
  return !!p.diagram && !skip.has(p.title);
}
function hasExample(p){
  // Examples are optional. Keep concrete computations, procedures, and task-specific
  // applications; skip generic history/overview restatements that add no new method.
  const skip=new Set(['History of Computer Vision','Human Visual System','From Traditional Vision to Deep Learning']);
  return Boolean(p.example && p.example.trim() && !skip.has(p.title));
}
function examAnswerPlain(p){return [p.title,p.answer,p.sections.map(s=>s.title+'\n'+s.text).join('\n\n'),p.formula.length?p.formula.map(x=>x.latex+' — '+x.defs).join('\n'):null,hasExample(p)?'Example: '+p.example:null].filter(Boolean).join('\n\n')}
function formulasFor(p){return p.formula.map(f=>`<div class="formula-card"><div class="formula-math" role="img" aria-label="${esc(f.latex)}">${f.svg||`<code>${esc(f.latex)}</code>`}</div><button data-copy="${esc(f.latex)}" type="button" title="Copy LaTeX">Copy</button><div class="formula-defs">${esc(f.defs)}</div></div>`).join('')}
function lessonPage(p){
  const i=LESSONS.findIndex(x=>x.id===p.id),prev=LESSONS[i-1],next=LESSONS[i+1];
  if(p.pending){return `<article class="route-content compact-note"><header class="note-header"><div class="note-context"><a href="#/">Course</a><span>/</span>${p.week===0?'Appendix':`<span>Week ${p.week}</span>`}</div><h1 class="page-title">${esc(p.title)}</h1></header><div class="notice note-pending"><strong>Lecture material not available</strong><p>No matching lecture coverage for this syllabus topic was found in the files you uploaded. The heading is retained so the course stays faithful to the syllabus; no unrelated material has been added.</p></div><nav class="topic-next no-print">${prev?`<a href="${url(prev)}"><small>← Previous</small>${esc(prev.title)}</a>`:'<div></div>'}${next?`<a href="${url(next)}"><small>Next →</small>${esc(next.title)}</a>`:'<div></div>'}</nav></article>`;}
  state.last=p.id;saveState();
  const formulaSection=p.formula.length?`<section class="note-section" id="formulas"><h2 class="note-heading">${p.formula.length===1?'Formula':'Formulas'}</h2>${formulasFor(p)}</section>`:'';
  const exampleSection=hasExample(p)?`<section class="note-section" id="example"><h2 class="note-heading">Example</h2><p class="simple-example">${esc(p.example)}</p></section>`:'';
  return `<article class="route-content compact-note" id="lesson-page">
    <header class="note-header">
      <div class="note-context"><a href="#/">Course</a><span>/</span><span>${p.week===0?"Appendix":"Week "+p.week}</span><span>/</span><span>Topic ${p.part}</span></div>
      <h1 class="page-title">${esc(p.title)}</h1>
      ${p.external_source?`<p class="source-badge">Supplementary notes · Original research references</p>`:""}
      <div class="note-actions no-print">
        <button class="quiet-action ${state.done.includes(p.id)?'on':''}" data-action="done" data-id="${p.id}" aria-pressed="${state.done.includes(p.id)}">${state.done.includes(p.id)?'✓ Studied':'○ Mark studied'}</button>
        <button class="quiet-action ${state.bookmarks.includes(p.id)?'on':''}" data-action="bookmark" data-id="${p.id}" aria-pressed="${state.bookmarks.includes(p.id)}">${state.bookmarks.includes(p.id)?'◆ Saved':'◇ Bookmark'}</button>
      </div>
    </header>
    
    <p class="note-definition">${esc(p.answer)}</p>
    <section class="note-section" id="key-points"><div class="note-points">${p.sections.map((s,i)=>`<section class="note-point"><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></section>${figuresAfterSection(p,i)}`).join('')}</div></section>
    
    ${formulaSection}${exampleSection}
    <p class="note-source">${p.external_source?`<strong>External research (not part of your uploaded slides):</strong> ${p.source.references.map(([name,href])=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`).join(' · ')}`:p.supplement?"Based on the uploaded syllabus topic heading; explanatory overview is supplementary.":"Lecture reference: "+esc(p.source.filename)}</p>
    <nav class="topic-next no-print">${prev?`<a href="${url(prev)}"><small>← Previous</small>${esc(prev.title)}</a>`:'<div></div>'}${next?`<a href="${url(next)}"><small>Next →</small>${esc(next.title)}</a>`:'<div></div>'}</nav>
  </article>`;
}
function renderFormulas(){return `<div class="route-content"><div class="crumb"><a href="#/">COURSE MAP</a> / REVISION REFERENCE</div><h1 class="page-title">Formula sheet.</h1><p class="page-sub">Key equations from the listed syllabus topics, grouped by week. Select a topic to revisit the explanation.</p>${Array.from({length:12},(_,i)=>i+1).map(w=>`<section class="study-section"><div class="section-marker">WEEK ${w}</div><h2 class="study-heading">${esc(WEEK_TITLES[w])}</h2>${byWeek(w).filter(p=>p.formula.length).map(p=>`<div class="formula-index-entry"><a href="${url(p)}">${esc(p.title)} ↗</a>${formulasFor(p)}</div>`).join('')}</section>`).join('')}</div>`}
function renderBookmarks(){return `<div class="route-content"><div class="crumb"><a href="#/">COURSE MAP</a> / YOUR SAVED NOTES</div><h1 class="page-title">Bookmarks.</h1><p class="page-sub">Saved on this device. Your bookmarked lessons appear here, ready for a quick revision session.</p>${state.bookmarks.some(id=>lessonMap[id])?state.bookmarks.map(id=>lessonMap[id]).filter(Boolean).map(p=>`<div class="week-map"><div class="week-index">${p.week}</div><div><h3>${esc(p.title)}</h3><p>${esc(p.source.label)}</p></div><a class="open-btn" href="${url(p)}">Open →</a></div>`).join(''):'<div class="notice">Nothing saved yet. Select “Save” on a topic page to add it here.</div>'}</div>`}
function setTOC(p){/* Compact exam notes intentionally have no second navigation rail. */}
function toast(msg){const x=document.getElementById('toast-root');if(!x)return;x.innerHTML=`<div class="toast">${esc(msg)}</div>`;setTimeout(()=>{if(x)x.innerHTML=''},1900)}
async function copyText(s){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(s)}else{const i=document.createElement('textarea');i.value=s;i.style.cssText='position:fixed;left:-9999px;top:-9999px';document.body.appendChild(i);i.focus();i.select();document.execCommand('copy');i.remove()}toast('Copied to clipboard')}catch(e){toast('Copy unavailable; try selecting text manually')}}
function toggleList(key,id){const exists=state[key].includes(id);state[key]=exists?state[key].filter(x=>x!==id):[...state[key],id];saveState();const y=scrollY;render(false);scrollTo(0,y);toast(key==='done'?(exists?'Marked not studied':'Topic marked studied'):(exists?'Bookmark removed':'Bookmarked'))}
function toggleTheme(){state.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';saveState();applyTheme();toast(state.theme==='dark'?'Dark mode':'Light mode')}
function toggleRevision(){state.revision=!state.revision;saveState();const y=scrollY;render(false);scrollTo(0,y);toast(state.revision?'Revision mode on':'Full notes mode on')}
function setDrawer(on){document.body.classList.toggle('drawer-open',!!on);document.getElementById('menu-btn')?.setAttribute('aria-expanded',String(!!on))}
function render(resetScroll=true){const r=current(),p=r.kind==='lesson'?lessonMap[r.id]:null;shell(p);const main=document.getElementById('main');if(p)main.innerHTML=lessonPage(p);else if(r.kind==='formulas')main.innerHTML=renderFormulas();else if(r.kind==='bookmarks')main.innerHTML=renderBookmarks();else main.innerHTML=homepage();setTOC(p);if(resetScroll)window.scrollTo(0,0);}
const allSearch=LESSONS.flatMap(p=>[{kind:'topic',title:p.title,detail:`Week ${p.week} · ${p.source.label}`,id:p.id,text:[p.title,p.why,p.answer,...p.sections.map(s=>s.title+' '+s.text)].join(' ')},...p.sections.map(s=>({kind:'subtopic',title:s.title,detail:p.title,id:p.id,text:s.title+' '+s.text}))]);
function results(q){if(!q.trim())return allSearch.filter(x=>x.kind==='topic').slice(0,11);let words=q.toLowerCase().trim().split(/\s+/);const scored=allSearch.map(x=>{let hay=x.text.toLowerCase(),title=x.title.toLowerCase();let score=words.reduce((n,w)=>n+(title.startsWith(w)?20:title.includes(w)?10:hay.includes(w)?2:-100),0);return{x,score}}).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score);return scored.slice(0,25).map(x=>x.x)}
function openSearch(){const overlay=document.getElementById('overlay-root');overlay.innerHTML=`<div class="search-overlay" id="search-overlay"><div class="search-panel" role="dialog" aria-modal="true" aria-label="Search course"><input id="search-input" placeholder="Search a lecture, method or term…" autocomplete="off" aria-label="Search"/><div class="search-list" id="search-list"></div><div class="search-panel-footer">↑ ↓ navigate · Enter open · Esc close</div></div></div>`;const input=document.getElementById('search-input');let selection=0;let matches=[];function update(){matches=results(input.value);selection=0;document.getElementById('search-list').innerHTML=matches.length?matches.map((x,i)=>`<button class="search-result ${i===0?'selected':''}" data-index="${i}"><span><strong>${esc(x.title)}</strong><small>${esc(x.detail)}</small></span><span class="mono-label">${x.kind}</span></button>`).join(''):'<p style="padding:18px;color:var(--muted)">No matching lesson found.</p>'}function choose(i){if(!matches[i])return;closeSearch();location.hash=url(lessonMap[matches[i].id])}function mark(){document.querySelectorAll('.search-result').forEach((el,i)=>el.classList.toggle('selected',i===selection));document.querySelector('.search-result.selected')?.scrollIntoView({block:'nearest'})}update();input.focus();input.addEventListener('input',update);input.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();e.stopPropagation()}if(e.key==='Enter')choose(selection);if(e.key==='ArrowDown'){e.preventDefault();selection=Math.min(matches.length-1,selection+1);mark()}if(e.key==='ArrowUp'){e.preventDefault();selection=Math.max(0,selection-1);mark()}});document.getElementById('search-overlay').onclick=e=>{if(e.target.id==='search-overlay')closeSearch();const b=e.target.closest('[data-index]');if(b)choose(+b.dataset.index)};}
function closeSearch(){const p=document.getElementById('overlay-root');if(p)p.innerHTML=''}
document.addEventListener('error',e=>{const img=e.target;if(img?.matches?.('.web-figure img'))img.closest('.web-figure')?.classList.add('failed')},true);
document.addEventListener('click',e=>{const btn=e.target.closest('button');if(btn){if(btn.id==='menu-btn'){setDrawer(!document.body.classList.contains('drawer-open'));return}if(btn.id==='theme-btn'){toggleTheme();return}if(btn.id==='revision-btn'){toggleRevision();return}if(btn.id==='search-btn'){openSearch();return}if(btn.dataset.copy){copyText(btn.dataset.copy);return}if(btn.dataset.action==='done'){toggleList('done',btn.dataset.id);return}if(btn.dataset.action==='bookmark'){toggleList('bookmarks',btn.dataset.id);return}if(btn.dataset.action==='copy-answer'){copyText(examAnswerPlain(lessonMap[btn.dataset.id]));return}if(btn.dataset.action==='print'){window.print();return}}if(e.target.id==='drawer-overlay')setDrawer(false);const jump=e.target.closest('[data-jump]');if(jump){e.preventDefault();document.getElementById(jump.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'});document.querySelectorAll('.toc a').forEach(x=>x.classList.toggle('active',x===jump));return}if(e.target.closest('.sidebar a'))setDrawer(false)});
window.addEventListener('hashchange',()=>{closeSearch();setDrawer(false);render()});
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();return}if(e.key==='Escape'){closeSearch();setDrawer(false);return}if(document.getElementById('search-overlay')||e.target.closest('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='/'){e.preventDefault();openSearch();return}if(e.key.toLowerCase()==='t'){toggleTheme();return}if(['j','k','ArrowRight','ArrowLeft'].includes(e.key)){const r=current();if(r.kind!=='lesson')return;const idx=LESSONS.findIndex(x=>x.id===r.id);const dest=LESSONS[idx+(['j','ArrowRight'].includes(e.key)?1:-1)];if(dest){e.preventDefault();location.hash=url(dest)}}});
window.addEventListener('error',e=>{console.error('Vision Atlas error',e.error);const main=document.getElementById('main');if(main&&!main.textContent.trim())main.innerHTML='<div class="notice"><strong>There was a display error.</strong> Reload this file, or open it in an up-to-date Chrome/Edge browser. The course content is embedded locally, so it does not need a server.</div>'});
render();
})();
