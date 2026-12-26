(function(){
function el(t,txt,p,f){var e=document.createElement(t);if(txt)e.textContent=txt;if(f)e.onclick=f;if(t==='button')e.style.cssText='display:block;width:100%;margin:8px 0;padding:14px;border-radius:12px;border:2px solid #2f2460;background:#141026;color:#fff';if(p)p.appendChild(e);return e}
function say(t){window.alert(t)}
function install(g){fetch('store/games/'+g.id+'.html',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){
var inp=document.querySelector('input[type=file][accept=".html,.htm,.zip"]'),d=new DataTransfer();d.items.add(new File([h],g.id+'.html',{type:'text/html'}));inp.files=d.files;inp.dispatchEvent(new Event('change',{bubbles:true}))}).catch(function(){say('تعذر تنزيل اللعبة')})}
function submit(){var i=document.createElement('input');i.type='file';i.accept='.html,.htm';i.onchange=function(){var f=i.files[0];if(!f)return;if(f.size>5e6)return say('الحد الأقصى 5 ميجابايت');
fetch('store/api.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(c){if(!c.url)return share(f);return f.text().then(function(h){return fetch(c.url,{method:'POST',body:JSON.stringify({action:'submit',name:f.name.replace(/\.html?$/i,''),html:h})})}).then(function(r){return r.json()}).then(function(j){say(j.ok?'وصلت لعبتك، وهي بانتظار المراجعة':'لم تُقبل اللعبة، حاول لاحقا')})}).catch(function(){say('تعذر الإرسال، تحقق من الاتصال')})};i.click()}
function share(f){var C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()){var P=C.Plugins,r=new FileReader();r.onload=function(){P.Filesystem.writeFile({path:f.name,data:r.result.split(',')[1],directory:'CACHE'}).then(function(w){return P.Share.share({title:'طلب نشر لعبة',files:[w.uri]})}).catch(function(){})};r.readAsDataURL(f)}
else if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'طلب نشر لعبة'}).catch(function(){});else say('أرسل ملف اللعبة إلى مسؤول المنصة للمراجعة')}
function load(){var m=document.getElementById('stMsg'),box=document.getElementById('stBox');m.textContent='جار التحميل…';
fetch('store/catalog.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(a){box.textContent='';m.textContent=a.length?'':'لا توجد ألعاب منشورة بعد';a.forEach(function(g){var c=el('div','',box);c.className='card';el('h3',g.name,c);var b=el('button','تنزيل',c,function(){install(g)});b.style.cssText='';b.className='btn sm'})}).catch(function(){m.textContent='تعذر فتح المتجر، تحقق من الاتصال'})}
var send=document.getElementById('stSend');send.onclick=submit;
document.getElementById('tabs').addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.t==='store')load()});
})();
