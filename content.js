const SP={
 async get(){const r=await fetch('articles.json?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('Nem tölthetők be a cikkek');return r.json()},
 escape(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))},
 safeUrl(s){try{const u=new URL(String(s),location.href);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}},
 inline(s){let out=SP.escape(s);out=out.replace(/!\[([^\]\n]*)\]\((https?:\/\/[^\s)]+)\)/g,(_,caption,url)=>{const u=SP.safeUrl(url);return u?`<figure><img loading="lazy" src="${SP.escape(u)}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`:''});out=out.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,(_,label,url)=>{const u=SP.safeUrl(url);return u?`<a href="${SP.escape(u)}" rel="noopener noreferrer" target="_blank">${label}</a>`:label});out=out.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>');return out},
 markup(s){return String(s||'').split(/\n\s*\n/).map(x=>{x=x.trim();if(!x)return '';if(/^\$\$[\s\S]*\$\$$/.test(x)||/^\\\[[\s\S]*\\\]$/.test(x))return '<div class="math-block">'+SP.escape(x)+'</div>';if(x.startsWith('## '))return '<h2>'+SP.inline(x.slice(3))+'</h2>';if(x.startsWith('### '))return '<h3>'+SP.inline(x.slice(4))+'</h3>';return '<p>'+SP.inline(x).replace(/\n/g,'<br>')+'</p>'}).join('')},
 async sections(){try{const r=await fetch('sections.json?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('sections');const j=await r.json();return j&&typeof j==='object'&&!Array.isArray(j)?j:{} }catch(e){return {}}},
 async homepage(){try{const r=await fetch('homepage.json?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('homepage');const j=await r.json();return j&&typeof j==='object'?j:{} }catch(e){return {}}},
 active(slot,now=Date.now()){if(!slot||!slot.id)return false;const start=slot.start?Date.parse(slot.start):NaN;const end=slot.expires?Date.parse(slot.expires):NaN;return Number.isFinite(start)&&Number.isFinite(end)&&now>=start&&now<end},
 tagList(a){return Array.isArray(a.tags)?a.tags:typeof a.tags==='string'?a.tags.split(',').map(s=>s.trim()).filter(Boolean):[]},
 published(items){return items.filter(a=>a.status==='published').sort((a,b)=>String(b.date).localeCompare(String(a.date)))}
};
