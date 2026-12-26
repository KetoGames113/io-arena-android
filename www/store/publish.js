(function(){
var CSS='width:100%;box-sizing:border-box;margin:6px 0 12px';
function open(){
var o=document.createElement('div');o.dir='rtl';o.style.cssText='position:fixed;inset:0;z-index:99998;overflow:auto;padding:24px 14px;background:var(--bg,#060913)';
o.innerHTML='<button class="btn g sm" id="x">✕ رجوع</button>'
+'<div class="card"><h3>1 · اللعبة (إجباري)</h3><input class="inp" id="nm" placeholder="اسم اللعبة"><p class="muted">ملف HTML</p><input type="file" id="gm" accept=".html,.htm"></div>'
+'<div class="card"><h3>2 · التفاصيل</h3><label>الوضعية</label><select class="inp" id="or"><option>بأي وضعية</option><option>أفقي</option><option>عمودي</option></select><label>العمر المناسب</label><select class="inp" id="ag"><option>3+</option><option>7+</option><option>12+</option><option>16+</option></select><label>رابط تريلر YouTube (اختياري)</label><input class="inp" id="yt" type="url" dir="ltr"></div>'
+'<div class="card"><h3>3 · صور من داخل اللعبة (إجباري)</h3><p class="muted">الأولى هي الغلاف</p>'+['الغلاف','الصورة 2','الصورة 3'].map(function(t){return '<label>'+t+'</label><input type="file" accept="image/*" class="sh">'}).join('')+'</div>'
+'<div class="card"><h3>4 · فيديو من اللعب (اختياري)</h3><p class="muted">يُقص إلى 25 ثانية ويُضغط بدون صوت</p><input type="file" id="vd" accept="video/*"><label>ابدأ من الثانية</label><input class="inp" id="st" type="number" value="0" min="0"></div>'
+'<p id="ms"></p><button class="btn" id="go">إرسال للمراجعة</button>';
document.body.appendChild(o);o.querySelectorAll('input,select').forEach(function(e){e.style.cssText=CSS});
var $=function(i){return o.querySelector('#'+i)};$('x').onclick=function(){o.remove()};
$('go').onclick=function(){var g=$('gm').files[0],sh=[].map.call(o.querySelectorAll('.sh'),function(i){return i.files[0]}),n=$('nm').value.trim(),y=$('yt').value.trim();
if(!n||!g||!sh.every(Boolean))return $('ms').textContent='أكمل الاسم وملف اللعبة والصور الثلاث';
if(y&&!/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(y))return $('ms').textContent='رابط YouTube غير صحيح';
$('go').disabled=true;$('ms').textContent='جار تجهيز الملفات…';
Promise.all([g.text(),Promise.all(sh.map(shrink)),$('vd').files[0]?clip($('vd').files[0],+$('st').value||0):'']).then(function(r){
var pk={name:n,orient:$('or').value,age:$('ag').value,youtube:y,html:r[0],shots:r[1],video:r[2]};return send(pk)}).then(function(m){$('ms').textContent=m}).catch(function(){$('ms').textContent='تعذر الإرسال، جرّب ملفات أصغر';$('go').disabled=false})}}
function url(b){return new Promise(function(ok){var r=new FileReader();r.onload=function(){ok(r.result)};r.readAsDataURL(b)})}
function shrink(f){return createImageBitmap(f).then(function(i){var k=Math.min(1,720/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.75)})}
function clip(f,start){return new Promise(function(ok,no){var v=document.createElement('video');v.muted=true;v.playsInline=true;v.src=URL.createObjectURL(f);v.onerror=no;
v.onloadedmetadata=function(){v.currentTime=Math.min(start,Math.max(0,v.duration-1))};v.onseeked=function(){v.onseeked=null;var k=Math.min(1,480/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=v.videoWidth*k;c.height=v.videoHeight*k;var x=c.getContext('2d'),rec=new MediaRecorder(c.captureStream(24),{videoBitsPerSecond:700000}),parts=[],t0=v.currentTime,end=false;
rec.ondataavailable=function(e){parts.push(e.data)};rec.onstop=function(){url(new Blob(parts,{type:rec.mimeType.split(';')[0]})).then(ok)};
v.play().then(function(){rec.start();(function draw(){if(end)return;x.drawImage(v,0,0,c.width,c.height);if(v.ended||v.currentTime-t0>=25){end=true;rec.stop();v.pause()}else requestAnimationFrame(draw)})()}).catch(no)}})}
function send(pk){var body=JSON.stringify(pk);return fetch('store/api.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(c){
if(c.url)return fetch(c.url,{method:'POST',body:JSON.stringify({action:'submit',name:pk.name,html:body})}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw 0;return 'وصلت لعبتك وهي بانتظار المراجعة'});
var f=new File([body],'io-submit.json',{type:'application/json'}),C=window.Capacitor;
if(C&&C.isNativePlatform&&C.isNativePlatform())return url(f).then(function(u){return C.Plugins.Filesystem.writeFile({path:f.name,data:u.split(',')[1],directory:'CACHE'})}).then(function(w){return C.Plugins.Share.share({files:[w.uri]})}).then(function(){return 'أرسل الملف لمسؤول المنصة'});
var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();return 'نزل ملف io-submit.json، أرسله لمسؤول المنصة'})}
window.IOPublish=open;
})();
