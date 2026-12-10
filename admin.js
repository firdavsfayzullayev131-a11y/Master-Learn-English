/* Boshqaruv markazi (faqat ega): AI sozlamalari, odamlar, bo'limlarni yashirish, zaxira */
(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const NAMES=['Flashcards','Articles','Idiom Clips','Word Games','Daily Quiz','Spelling Bee','Movie Clips','News Digest','Essay Bank','Pronunciation Lab','Free Speaking','Dictation','Shadowing','Speaking Club','Podcast','IELTS Preparation','Exam Practice'];
const apply=()=>{const h=get('cfg_hide',[]);document.querySelectorAll('.tile').forEach(t=>{const n=NAMES.find(n=>t.textContent.includes(n));if(n)t.style.display=h.includes(n)?'none':''})};
addEventListener('load',apply);
const css=document.createElement('style');css.textContent=`#ad{position:fixed;inset:0;z-index:10001;background:#0f0c24;color:#fff;overflow:auto;padding:16px 16px 70px;font:16px/1.5 system-ui,sans-serif;display:none}#ad>div{max-width:620px;margin:auto}
#ad button{font:inherit;border:0;border-radius:12px;padding:10px 14px;margin:3px 2px;background:#6d4aff;color:#fff;cursor:pointer}#ad .g{background:#2f2a57}#ad .d{background:#7f1d1d}
#ad input{width:100%;box-sizing:border-box;margin:5px 0;padding:11px;border-radius:12px;border:0;font:16px system-ui;background:#fff;color:#111}
#ad .c{background:linear-gradient(160deg,#2a2356,#1d1840);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:14px;margin:12px 0}#ad h3{margin:0 0 6px;font-size:16px}#ad .mut,#ad small{color:#a29dcc}
#ad .tg{display:inline-block;margin:3px;padding:7px 12px;border-radius:20px;background:#2f2a57;cursor:pointer;font-size:14px}#ad .tg.on{background:#16a34a}#ad .tg.off{background:#7f1d1d;text-decoration:line-through}`;
document.head.append(css);const root=document.createElement('div');root.id='ad';document.body.append(root);const $=s=>root.querySelector(s);
function open(){const h=get('cfg_hide',[]);root.style.display='block';root.scrollTop=0;
 root.innerHTML='<div><button id="x" class="g">✕ Yopish</button><h2 style="margin:10px 0 0">🛠 Boshqaruv markazi</h2><p class="mut" style="margin:0">Saytni to‘liq boshqarish (faqat ega uchun)</p>'
 +'<div class="c"><h3>🤖 AI (Gemini)</h3><small>Free Speaking tahlili va hujjatdan so‘z ajratish uchun.</small><input id="k" type="password" placeholder="API kalit" value="'+esc(localStorage.st_gkey||'')+'"><input id="m" placeholder="Model nomi" value="'+esc(localStorage.st_gmodel||'gemini-3.8-flash')+'"><button id="sk">Saqlash</button><button id="tk" class="g">🧪 Sinab ko‘rish</button><div id="tr" class="mut"></div></div>'
 +'<div class="c"><h3>🧩 Bo‘limlar</h3><small>Bosib yashiring yoki ko‘rsating (Learn va Home ekranlarida).</small><div>'+NAMES.map(n=>'<span class="tg '+(h.includes(n)?'off':'on')+'" data-n="'+n+'">'+n+'</span>').join('')+'</div></div>'
 +'<div class="c"><h3>📚 Kontent</h3><button class="g" data-o="mine">Mening mashqlarim</button><button class="g" data-o="lib">Library</button><button class="g" data-o="mv">Movie Clips</button><button class="g" data-o="st">🎓 Studio</button></div>'
 +'<div class="c"><h3>👥 Foydalanuvchilar</h3><button class="g" data-o="pp">Odamlar va parollar</button></div>'
 +'<div class="c"><h3>💾 Zaxira</h3><button id="ex">Hammasini yuklab olish</button><label class="g" style="display:inline-block;padding:10px 14px;border-radius:12px;background:#2f2a57;cursor:pointer;margin:3px 2px">Tiklash<input id="im" type="file" accept=".json" hidden></label><small style="display:block">AI kaliti zaxiraga kirmaydi.</small></div>'
 +'<div class="c"><h3>⚠️ Xavfli zona</h3><button id="wipe" class="d">Butun saytdagi progressni o‘chirish</button></div></div>';
 $('#x').onclick=()=>root.style.display='none';
 $('#sk').onclick=()=>{const k=$('#k').value.trim(),m=$('#m').value.trim();k?localStorage.st_gkey=k:localStorage.removeItem('st_gkey');m?localStorage.st_gmodel=m:localStorage.removeItem('st_gmodel');$('#tr').textContent='✅ Saqlandi'};
 $('#tk').onclick=async()=>{$('#sk').click();$('#tr').textContent='⏳ …';try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+(localStorage.st_gmodel||'gemini-3.8-flash')+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':localStorage.st_gkey||''},body:JSON.stringify({contents:[{parts:[{text:'Reply with: OK'}]}]})});const j=await r.json();$('#tr').textContent=r.ok?'✅ Ishlayapti':'❌ '+((j.error&&j.error.message)||r.status)}catch(e){$('#tr').textContent='❌ Internet yo‘q yoki xato'}};
 root.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{let a=get('cfg_hide',[]);a=a.includes(b.dataset.n)?a.filter(x=>x!==b.dataset.n):[...a,b.dataset.n];put('cfg_hide',a);apply();open()});
 const A=window.StudioAPI||{},O={mine:()=>openMine('article'),lib:()=>openLibrary(),mv:()=>openMovies(),st:()=>A.menu&&A.menu(),pp:()=>A.people&&A.people()};
 root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{root.style.display='none';O[b.dataset.o]()});
 $('#ex').onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(vocabMaster|dx_|spk_|pr_|eb_|pf_|mx_|cfg_)/.test(k))o[k]=localStorage.getItem(k)}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='sayt-zaxira.json';a.click()};
 $('#im').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());let n=0;for(const k in o)if(/^(vocabMaster|dx_|spk_|pr_|eb_|pf_|mx_|cfg_)/.test(k)&&typeof o[k]==='string'){localStorage.setItem(k,o[k]);n++}alert('Tiklandi ('+n+')');location.reload()}catch(x){alert('Fayl o‘qilmadi')}};
 $('#wipe').onclick=()=>{if(prompt('Tasdiqlash uchun DELETE deb yozing')==='DELETE'){Object.keys(localStorage).filter(k=>/^(vocabMaster|dx_|spk_|pr_|eb_|pf_|mx_)/.test(k)).forEach(k=>localStorage.removeItem(k));location.reload()}}}
window.openAdmin=open;
})();
