(async()=>{
const grid=document.getElementById('cardGrid');if(!grid)return;
try{
 const [all,sections,home]=await Promise.all([SP.get(),SP.sections(),SP.homepage()]);
 const items=SP.published(all);const now=Date.now();
 const byId=id=>items.find(a=>a.id===id);
 const live=slot=>SP.active(slot,now)&&byId(slot.id)?byId(slot.id):null;
 const list=items.map((a,i)=>`<a class="article-card" data-category="${SP.escape(a.category)}" data-subcategory="${SP.escape(a.subcategory||'')}" data-search="${SP.escape([a.title,a.dek,a.category,a.subcategory||'',a.body,a.author,SP.tagList(a).join(' ')].join(' '))}" href="cikk.html?id=${encodeURIComponent(a.id)}"><div class="card-visual ${['visual-one','visual-two','visual-three'][i%3]}">${a.image&&SP.safeUrl(a.image)?`<img src="${SP.escape(SP.safeUrl(a.image))}" alt="" loading="lazy">`:`<span class="visual-index">${String(i+1).padStart(2,'0')} / ${SP.escape(a.category.toUpperCase())}</span><span class="visual-shape">S</span>`}</div><div class="card-content"><span class="eyebrow">${SP.escape(a.category)}${a.subcategory?' / '+SP.escape(a.subcategory):''} · ${SP.escape(a.type||'Cikk')}</span><h3>${SP.escape(a.title)}</h3><p>${SP.escape(a.dek)}</p><span class="card-link">TOVÁBB OLVASOM ↗</span></div></a>`).join('');
 grid.innerHTML=list;
 const chosenLead=live(home.lead), lead=chosenLead;
 const feature=document.querySelector('.feature');
 if(!lead){if(feature)feature.hidden=true;}
 else {
  const title=document.querySelector('.feature-copy h1 a'),desc=document.querySelector('.feature-copy p'),art=document.querySelector('.feature-art'),eye=document.querySelector('.feature-copy .eyebrow'),badge=document.getElementById('leadBadge');
  if(title){title.textContent=lead.title;title.href='cikk.html?id='+encodeURIComponent(lead.id)}
  if(desc)desc.textContent=lead.dek||'';
  if(art){art.href='cikk.html?id='+encodeURIComponent(lead.id);const at=art.querySelector('.art-title'),abt=art.querySelector('.art-bottom'),atop=art.querySelector('.art-top');if(at)at.textContent=lead.title;if(abt)abt.textContent=lead.dek||'';if(atop)atop.textContent=lead.category+(lead.subcategory?' / '+lead.subcategory:'');if(lead.image&&SP.safeUrl(lead.image)){art.style.backgroundImage='linear-gradient(90deg,rgba(8,28,40,.72),rgba(8,28,40,.35)),url("'+SP.safeUrl(lead.image).replace(/"/g,'%22')+'")';art.style.backgroundSize='cover';art.style.backgroundPosition='center';art.querySelectorAll('.art-title,.art-top,.art-bottom,.art-circle,.art-grid').forEach(x=>x.hidden=true)}}
  if(eye)eye.textContent=lead.category+(lead.subcategory?' / '+lead.subcategory:'');
  if(badge){badge.hidden=false;badge.textContent='★ KIEMELT HÍR';}
 }
 const configured=Array.isArray(home.focus)?home.focus:[];
 const focused=configured.map(live).filter(Boolean).filter(a=>a.id!==chosenLead?.id).slice(0,3);
 // Lejárt vagy üres Fókuszban-helyet nem töltünk fel más cikkekkel.
 const sideItems=focused;
 const sidebar=document.querySelector('.sidebar');const heading=sidebar?.querySelector('.aside-heading');
 if(heading){heading.querySelector('span').textContent=`01 — ${String(sideItems.length).padStart(2,'0')}`;heading.hidden=sideItems.length===0;sidebar.querySelectorAll('.aside-story').forEach(n=>n.remove());heading.insertAdjacentHTML('afterend',sideItems.map((a,i)=>`<a class="aside-story" href="cikk.html?id=${encodeURIComponent(a.id)}"><span class="aside-number">${String(i+1).padStart(2,'0')}</span><div><span class="eyebrow">${SP.escape(a.category)}${a.subcategory?' / '+SP.escape(a.subcategory):''}</span><h3>${SP.escape(a.title)}</h3><span class="aside-more">Cikk olvasása ↗</span></div></a>`).join(''))}
 const breaking=live(home.breaking), strip=document.getElementById('breakingStrip'),breakLink=document.getElementById('breakingLink');
 if(strip)strip.hidden=!breaking;
 if(strip&&breakLink&&breaking){breakLink.href='cikk.html?id='+encodeURIComponent(breaking.id);breakLink.textContent='RENDKÍVÜLI HÍR · '+breaking.title}
 const front=document.querySelector('.front-grid');
 if(front){front.hidden=!lead&&!sideItems.length;front.classList.toggle('no-lead',!lead)}
 // A már megnyitott oldalon a következő lejáratkor újraértékelünk.
 const future=[home.lead,...(home.focus||[]),home.breaking].map(s=>Date.parse(s?.expires)).filter(t=>Number.isFinite(t)&&t>Date.now());
 if(future.length){const delay=Math.min(...future)-Date.now()+200;setTimeout(()=>location.reload(),Math.min(delay,2147483647))}
 // Propagate published categories + admin-managed subcategories to the browsing UI.
 window.SARKPONT_READY={sections,items};document.dispatchEvent(new CustomEvent('sarkpont:articles-ready',{detail:window.SARKPONT_READY}));
}catch(e){console.error(e);grid.textContent='A cikklista jelenleg nem tölthető be.'}
})();
