const SP={
 async get(){const r=await fetch('articles.json?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('Nem tölthetők be a cikkek');return r.json()},
 escape(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))},
 markup(s){return String(s||'').split(/\n\s*\n/).map(x=>{x=x.trim();if(!x)return '';if(x.startsWith('## '))return '<h2>'+SP.escape(x.slice(3))+'</h2>';if(x.startsWith('### '))return '<h3>'+SP.escape(x.slice(4))+'</h3>';return '<p>'+SP.escape(x).replace(/\n/g,'<br>')+'</p>'}).join('')},
 published(items){return items.filter(a=>a.status==='published').sort((a,b)=>String(b.date).localeCompare(String(a.date)))}
};
