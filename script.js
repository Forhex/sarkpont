(()=>{
const date=document.getElementById('today');if(date)date.textContent=new Intl.DateTimeFormat('hu-HU',{year:'numeric',month:'long',day:'numeric'}).format(new Date());
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const menu=document.getElementById('menuToggle'),links=document.getElementById('navlinks');
menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
const toggle=document.getElementById('searchToggle'),panel=document.getElementById('searchPanel'),input=document.getElementById('searchInput'),count=document.getElementById('searchCount');
const params=new URLSearchParams(location.search);let category=params.get('rovat')||'Mind',subcategory=params.get('alrovat')||'';
let cards=[],sections={},ready=false;
const PAGE_SIZE=6;let visibleLimit=PAGE_SIZE;
const moreWrap=document.getElementById('loadMoreWrap'),moreButton=document.getElementById('loadMore');
const filters=[...document.querySelectorAll('.filter')],subFilters=document.getElementById('subFilters');
function navigate(){const q=new URLSearchParams();if(category!=='Mind')q.set('rovat',category);if(subcategory&&category!=='Mind')q.set('alrovat',subcategory);history.replaceState(null,'',location.pathname+(q.size?'?'+q:''))}
function redrawSub(){if(!subFilters)return;const subs=category==='Mind'?[]:(sections[category]||[]);subFilters.replaceChildren();subFilters.hidden=!subs.length;if(!subs.length){subcategory='';return}
 for(const val of ['',...subs]){const btn=document.createElement('button');btn.className='subfilter'+(subcategory===val?' active':'');btn.textContent=val||'Összes';btn.setAttribute('aria-pressed',String(subcategory===val));btn.onclick=()=>{subcategory=val;navigate();update();};subFilters.append(btn)}}
function update(){
 const q=(input?.value||'').trim().toLocaleLowerCase('hu');
 const onHome=category==='Mind'&&!subcategory&&!q;
 let matched=0,displayed=0;
 cards.forEach(card=>{
  const match=(category==='Mind'||card.dataset.category===category)&&(!subcategory||card.dataset.subcategory===subcategory)&&(!q||(card.textContent+' '+card.dataset.search).toLocaleLowerCase('hu').includes(q));
  if(match)matched++;
  // Az összes megjelent cikk megmarad: a címlap első 6-ot mutat, aztán 6-osával bővíthető.
  const show=match&&(!onHome||matched<=visibleLimit);
  card.hidden=!show;
  if(show)displayed++;
 });
 if(moreWrap)moreWrap.hidden=!ready||!onHome||matched<=visibleLimit;
 const front=document.querySelector('.front-grid');
 if(front){const hasLead=!!front.querySelector('.feature:not([hidden])');const hasFocus=!!front.querySelector('.aside-heading:not([hidden]) .aside-story')||!!front.querySelector('.aside-story');front.hidden=!onHome||!(hasLead||hasFocus)}
 const strip=document.getElementById('breakingStrip');if(strip)strip.style.display=(onHome&&!strip.hidden)?'':'none';
 const head=document.getElementById('listingTitle');if(head)head.textContent=category==='Mind'?'Legfrissebb cikkek':category+(subcategory?' / '+subcategory:'');
 const empty=document.getElementById('noResults');if(empty)empty.hidden=!ready||matched!==0;
 if(count)count.textContent=matched+' találat';
 document.body.classList.toggle('category-view',category!=='Mind');
 document.body.classList.toggle('search-view',!!q);
 document.body.classList.toggle('home-view',onHome);
 filters.forEach(x=>{const active=x.dataset.filter===category;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});redrawSub();
 links?.querySelectorAll('a[data-category], a[href="./"]').forEach(a=>a.classList.toggle('selected',a.dataset.category?category===a.dataset.category:category==='Mind'));
}
moreButton?.addEventListener('click',()=>{visibleLimit+=PAGE_SIZE;update()});
function selectCategory(c,s=''){category=c;subcategory=s;visibleLimit=PAGE_SIZE;navigate();update()}
filters.forEach(b=>b.onclick=()=>selectCategory(b.dataset.filter));
links?.querySelectorAll('[data-category]').forEach(a=>a.addEventListener('click',e=>{if(a.dataset.category){e.preventDefault();selectCategory(a.dataset.category);links.classList.remove('open');menu?.setAttribute('aria-expanded','false')}}));
links?.querySelector('a[href="./"]')?.addEventListener('click',e=>{e.preventDefault();selectCategory('Mind');links.classList.remove('open')});
input?.addEventListener('input',()=>{visibleLimit=PAGE_SIZE;update()});toggle?.addEventListener('click',()=>{const show=panel.hidden;panel.hidden=!show;toggle.setAttribute('aria-expanded',String(show));if(show)input.focus();else{input.value='';visibleLimit=PAGE_SIZE;update()}});
function onReady(detail){cards=[...document.querySelectorAll('.article-card')];sections=detail.sections||{};ready=true;buildMenus();update()}document.addEventListener('sarkpont:articles-ready',e=>onReady(e.detail));if(window.SARKPONT_READY)onReady(window.SARKPONT_READY);
function buildMenus(){buildDropdowns();const holder=document.getElementById('subnavInner');if(!holder)return;const wrap=document.getElementById('subnavWrap');holder.replaceChildren();
 if(category==='Mind'){wrap.hidden=true;return}const subs=sections[category]||[];wrap.hidden=!subs.length;
 for(const sub of subs){const a=document.createElement('a');a.textContent=sub;a.href='?rovat='+encodeURIComponent(category)+'&alrovat='+encodeURIComponent(sub);a.onclick=e=>{e.preventDefault();selectCategory(category,sub)};holder.append(a)}
}
function buildDropdowns(){
 links?.querySelectorAll('.nav-group').forEach(group=>{const a=group.querySelector(':scope > a');if(a)group.replaceWith(a)});
 links?.querySelectorAll('a[data-category]').forEach(a=>{const subs=sections[a.dataset.category]||[];if(!subs.length)return;const group=document.createElement('div');group.className='nav-group';a.replaceWith(group);group.append(a);const dd=document.createElement('div');dd.className='nav-dropdown';for(const sub of subs){const link=document.createElement('a');link.textContent=sub;link.href='?rovat='+encodeURIComponent(a.dataset.category)+'&alrovat='+encodeURIComponent(sub);link.onclick=e=>{e.preventDefault();selectCategory(a.dataset.category,sub);links.classList.remove('open');menu?.setAttribute('aria-expanded','false')};dd.append(link)}group.append(dd)});
}
const originalUpdate=update; // update subnavigation whenever the category changes
// Rebuild the subnavigation for category changes by delegating through history updates.
const originalNavigate=navigate;navigate=function(){originalNavigate();buildMenus()};
window.addEventListener('popstate',()=>{const p=new URLSearchParams(location.search);category=p.get('rovat')||'Mind';subcategory=p.get('alrovat')||'';visibleLimit=PAGE_SIZE;buildMenus();update()});
document.getElementById('backTop')?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});
})();
