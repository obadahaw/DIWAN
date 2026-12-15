/* ================= مفتاح الزمان — co-op 3D puzzle (stage 1: سرداب البتراء) ================= */
const QZ_SYMS=['شمس','هلال','نخلة','جمل','نجمة','عين','موجة','مفتاح'];
const QZ_SHAPES=['مثلث','دائرة','مربع','معيّن','نجمة','هلال'];
const QZ_COLORS=[{n:'الأحمر',c:'#D9483B'},{n:'الأزرق',c:'#2E86C1'},{n:'الأخضر',c:'#2FA35A'}];
const QZ_WORDS=['نبطي','الخزنة','السيق','الصخر','القافلة','الرقيم','البخور','الهلال'];
const QZ_RING_N=['الخارجية','الوسطى','الداخلية'];
const QZ_PETRA_ROLES={a:{n:'قارئ النقوش',d:'بقاعة النقوش: جدار منقوش، رافعات، وصندوق الكنز.'},b:{n:'حارس الآلات',d:'بقاعة الآلات: بوابة رموز، حلقات حجرية، والباب الأخير.'}};
const QZ_STAGES=[{id:'tent',n:'الخيمة العربية',lvl:'سهلة',t:'30 دقيقة',on:true},{id:'palmyra',n:'تدمر',lvl:'متوسطة',t:'ساعة'},{id:'sham',n:'البيت الشامي',lvl:'صعبة',t:'ساعة ونص لساعتين · 3 فصول'},{id:'petra',n:'سرداب البتراء',lvl:'صعبة جداً',t:'ساعتين لساعتين ونص · 4 فصول',on:true,pre:'نسخة أولية'}];
const QZ_DEFS={}; const QZD=()=>QZ_DEFS[QZ.stage];
function qzDeal(code){ const r=mulberry32(seedOf('q2:'+code)); const idx=QZ_SYMS.map((_,i)=>i); for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
  return {syms:idx.slice(0,4), jars:[0,1,2].map(()=>1+Math.floor(r()*4)), jarOrder:[0,1,2].sort(()=>r()-.5), rings:[0,1,2].map(()=>Math.floor(r()*6)), ringStart:[0,1,2].map(()=>Math.floor(r()*6)),
    digits:[0,1,2,3].map(()=>Math.floor(r()*10)), word:Math.floor(r()*QZ_WORDS.length)}; }
/* ---- glyph drawing (shared by 3D textures and UI) ---- */
function qzGlyph(c,kind,id,x,y,s,col){
  c.save(); c.translate(x,y); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=Math.max(2,s*.09); c.lineCap='round'; c.lineJoin='round'; const r=s/2;
  const star=(n,ro,ri)=>{ c.beginPath(); for(let i=0;i<n*2;i++){ const a=-Math.PI/2+i*Math.PI/n, rr=i%2?ri:ro; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);} c.closePath(); };
  if(kind==='sym'){
    switch(id){
      case 0: c.beginPath(); c.arc(0,0,r*.42,0,7); c.fill(); for(let i=0;i<8;i++){ const a=i*Math.PI/4; c.beginPath(); c.moveTo(Math.cos(a)*r*.58,Math.sin(a)*r*.58); c.lineTo(Math.cos(a)*r*.92,Math.sin(a)*r*.92); c.stroke(); } break;
      case 1: c.beginPath(); c.arc(0,0,r*.8,.6,Math.PI*2-.6,false); c.arc(r*.32,0,r*.62,Math.PI*2-.95,.95,true); c.closePath(); c.fill(); break;
      case 2: c.beginPath(); c.moveTo(0,r*.95); c.quadraticCurveTo(r*.12,r*.2,0,-r*.3); c.stroke(); for(const sgn of [-1,1]) for(const k of [0,1]){ c.beginPath(); c.moveTo(0,-r*.3); c.quadraticCurveTo(sgn*r*.55,-r*(.95-k*.3),sgn*r*(.95-k*.1),-r*(.15-k*.35)); c.stroke(); } break;
      case 3: c.beginPath(); c.moveTo(-r*.85,r*.1); c.quadraticCurveTo(-r*.55,-r*.7,-r*.15,-r*.05); c.quadraticCurveTo(r*.15,-r*.6,r*.45,-r*.05); c.lineTo(r*.6,-r*.5); c.lineTo(r*.9,-r*.45); c.moveTo(-r*.7,0); c.lineTo(-r*.7,r*.85); c.moveTo(-r*.35,0); c.lineTo(-r*.35,r*.85); c.moveTo(r*.15,0); c.lineTo(r*.15,r*.85); c.moveTo(r*.45,-.05*r); c.lineTo(r*.45,r*.85); c.stroke(); break;
      case 4: star(8,r*.95,r*.45); c.fill(); break;
      case 5: c.beginPath(); c.moveTo(-r*.95,0); c.quadraticCurveTo(0,-r*.85,r*.95,0); c.quadraticCurveTo(0,r*.85,-r*.95,0); c.stroke(); c.beginPath(); c.arc(0,0,r*.28,0,7); c.fill(); break;
      case 6: for(const yy of [-.45,0,.45]){ c.beginPath(); c.moveTo(-r*.9,yy*r); for(let k=0;k<4;k++){ c.quadraticCurveTo(-r*.9+r*(k*.45+.22),(yy-.25)*r,-r*.9+r*(k+1)*.45,yy*r); } c.stroke(); } break;
      case 7: c.beginPath(); c.arc(-r*.45,0,r*.35,0,7); c.stroke(); c.beginPath(); c.moveTo(-r*.1,0); c.lineTo(r*.92,0); c.moveTo(r*.55,0); c.lineTo(r*.55,r*.35); c.moveTo(r*.8,0); c.lineTo(r*.8,r*.3); c.stroke(); break;
    }
  } else {
    switch(id){
      case 0: c.beginPath(); c.moveTo(0,-r*.85); c.lineTo(r*.85,r*.7); c.lineTo(-r*.85,r*.7); c.closePath(); c.fill(); break;
      case 1: c.beginPath(); c.arc(0,0,r*.78,0,7); c.fill(); break;
      case 2: c.fillRect(-r*.7,-r*.7,r*1.4,r*1.4); break;
      case 3: c.beginPath(); c.moveTo(0,-r*.92); c.lineTo(r*.7,0); c.lineTo(0,r*.92); c.lineTo(-r*.7,0); c.closePath(); c.fill(); break;
      case 4: star(5,r*.92,r*.4); c.fill(); break;
      case 5: c.beginPath(); c.arc(0,0,r*.8,.6,Math.PI*2-.6,false); c.arc(r*.32,0,r*.62,Math.PI*2-.95,.95,true); c.closePath(); c.fill(); break;
    }
  }
  c.restore();
}
const qzIconCache={};
function qzIcon(kind,id,col,size){ const k=kind+id+col+(size||96); if(qzIconCache[k]) return qzIconCache[k];
  const cv=document.createElement('canvas'); cv.width=cv.height=size||96; qzGlyph(cv.getContext('2d'),kind,id,cv.width/2,cv.height/2,cv.width*.8,col); return qzIconCache[k]=cv.toDataURL(); }
/* ---- state ---- */
const QZ_STEPS={a:['ins','lev','tile','chest','word'],b:['gate','jars','rings','code','door']};
const QZ_OBJ={a:{ins:'اقرأ رموز الجدار لزميلك',lev:'ظبّط الرافعات حسب الجرار اللي بيوصفها زميلك',tile:'اوصف لوحة الحلقات اللي بالأرض',chest:'افتح الصندوق بالرقم اللي بيقرأه زميلك',word:'احكي كلمة الخلاص لزميلك'},
  b:{gate:'ظبّط رموز البوابة حسب كلام زميلك',jars:'اوصف الجرار لزميلك: اللون وعدد الخطوط',rings:'دوّر الحلقات حسب اللوحة اللي عند زميلك',code:'اقرأ الرقم المحفور لزميلك',door:'افتح الباب الأخير بكلمة الخلاص'}};
let QZ={stage:'tent',code:null,role:null,deal:null,st:null};
const qzKey=(role)=>'qz3:'+QZ.stage+':'+QZ.code+':'+(role||QZ.role);
function qzFresh(){ return Object.assign({done:[],hints:0,tries:0,hintTier:0,t0:Date.now()},QZD().init(QZ.deal)); }
function qzSave(){ store(qzKey(),JSON.stringify(QZ.st)); }
function qzStep(){ return QZD().steps[QZ.role].find(s=>!QZ.st.done.includes(s)); }
function qzDone(s){ if(!QZ.st.done.includes(s)){ QZ.st.done.push(s); QZ.st.hintTier=0; qzSave(); qzHud(); } }
/* ---- hints ---- */
function qzHints(step){ const d=QZ.deal, sn=d.syms.map(i=>QZ_SYMS[i]).join('، '), jr=QZ_COLORS.map((c,i)=>c.n+' '+d.jars[i]).join('، '), rg=QZ_RING_N.map((n,i)=>n+': '+QZ_SHAPES[d.rings[i]]).join('، '), dg=d.digits.join(' '), w=QZ_WORDS[d.word];
  return {ins:['زميلك عنده بوابة فيها 4 أقراص رموز، والجواب عندك عالجدار.','اقرأله الرموز بالترتيب من اليمين لليسار، كل رمز باسمه.','الترتيب: '+sn],
    gate:['زميلك عنده نقوش عالجدار فيها الرموز الصح.','اسأله عن الرموز بالترتيب من اليمين لليسار، وظبّط كل قرص.','الترتيب: '+sn],
    lev:['زميلك لما يفتح البوابة رح يلاقي جرار ملونة. اسأله عنها.','عدد الخطوط على كل جرة هو رقم الرافعة اللي بنفس لونها.','الحل: '+jr],
    jars:['ورا البوابة في 3 جرار. قرّب عليها وعدّ الخطوط.','احكي لزميلك لون كل جرة وعدد الخطوط عليها.','الجرار: '+jr],
    tile:['بعد الرافعات انفتحت بلاطة بالأرض. تطلّع عليها.','اللوحة بتوريك أي شكل لازم يكون فوق بكل حلقة. اوصفها لزميلك.',rg],
    rings:['زميلك رح يلاقي لوحة بتوريه الأشكال الصح.','دوّر كل حلقة لحد ما الشكل اللي بيحكيه يوقف تحت السهم الذهبي فوق.',rg],
    chest:['بعد ما يدوّر زميلك الحلقات، رح يطلعله رقم محفور.','الرقم 4 خانات. اكتبه عالصندوق بنفس الترتيب.','الرقم: '+dg],
    code:['بعد الحلقات انحفر رقم عالجدار تحتها.','اقرأ الرقم لزميلك خانة خانة.','الرقم: '+dg],
    word:['جوّا الصندوق في كلمة، وهي مفتاح الباب الأخير عند زميلك.','احكيله الكلمة بالضبط.','الكلمة: '+w],
    door:['زميلك رح يلاقي كلمة جوّا الصندوق.','اختار الكلمة اللي بيحكيها عالباب الأخير.','الكلمة: '+w]}[step]; }
/* ---- menu ---- */
let qzMenuRole='a', qzMenuStage='tent';
const qzSI=id=>QZ_STAGES.findIndex(x=>x.id===id);
function qzMenuInit(){
  const paintStages=()=>{ $('qzStages').innerHTML=QZ_STAGES.map((s,i)=>`<button type="button" class="qzStage ${s.on?'on':''}" data-s="${s.id}" aria-pressed="${s.id===qzMenuStage}" ${s.on?'':'disabled'}><b>${i+1}</b><span><strong>${s.n}</strong><small>${s.lvl} · ${s.t}</small></span>${s.on?(s.pre?`<em>${s.pre}</em>`:'<em>متاحة</em>'):'<em class="lock">قريباً</em>'}</button>`).join(''); };
  const paintRoles=()=>{ const R=QZ_DEFS[qzMenuStage].roles; $('qzRoles').innerHTML=Object.entries(R).map(([k,r])=>`<button type="button" class="qzRole" data-r="${k}" aria-pressed="${k===qzMenuRole}"><b>${r.n}</b><small>${r.d}</small></button>`).join(''); $('qzGo').textContent=QZ_DEFS[qzMenuStage].go||'ابدأوا'; };
  paintStages(); paintRoles();
  $('qzStages').onclick=e=>{ const b=e.target.closest('.qzStage'); if(!b||b.disabled) return; qzMenuStage=b.dataset.s; paintStages(); paintRoles(); fresh(); sfx('toggle'); };
  $('qzRoles').onclick=e=>{ const b=e.target.closest('.qzRole'); if(!b) return; qzMenuRole=b.dataset.r; $('qzRoles').querySelectorAll('.qzRole').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); sfx('toggle'); };
  const setMode=m=>{ qzMode=m; $('qzMode').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.m===m))); $('qzNewBox').hidden=m!=='new'; $('qzJoinBox').hidden=m!=='join'; $('qzWarn').textContent=m==='new'?'احكي هالكود لزميلك، وهو يختار "عندي كود" ويكتبه.':'اكتب الكود اللي حكالك ياه زميلك.'; if(m==='join') setTimeout(()=>$('qzCode').focus(),50); };
  $('qzMode').onclick=e=>{ const b=e.target.closest('button'); if(b){ setMode(b.dataset.m); sfx('toggle'); } };
  const fresh=()=>{ qzNewCode=qzGenCode(qzSI(qzMenuStage)); $('qzCodeShow').textContent=qzFmt(qzNewCode); };
  $('qzRe').onclick=()=>{ fresh(); sfx('unlock'); };
  $('qzCopy').onclick=()=>{ const t=qzFmt(qzNewCode); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{ $('qzCopy').textContent='انسخ ✓'; sfx('select'); },()=>{ const r=document.createRange(); r.selectNodeContents($('qzCodeShow')); getSelection().removeAllRanges(); getSelection().addRange(r); $('qzWarn').textContent='الكود محدّد، انسخه يدوياً.'; }); setTimeout(()=>$('qzCopy').textContent='نسخ',1600); };
  $('qzCode').oninput=e=>{ let v=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6); e.target.value=v.length>3?v.slice(0,3)+'-'+v.slice(3):v; };
  $('qzCode').onkeydown=e=>{ if(e.key==='Enter') $('qzGo').click(); };
  fresh(); setMode('new');
  $('qzGo').onclick=()=>{ let c;
    if(qzMode==='new'){ c=qzNewCode; qzMarkUsed(c); }
    else { c=$('qzCode').value.toUpperCase().replace(/[^A-Z0-9]/g,''); const bad=c.length!==6||[...c].some(ch=>!CODE_CH.includes(ch));
      if(bad){ sfx('error'); $('qzWarn').textContent='الكود 6 خانات (حروف إنجليزية وأرقام). تأكد منه.'; return; }
      if(!qzCodeOk(c,qzSI(qzMenuStage))){ const hit=QZ_STAGES.findIndex((x,i)=>x.on&&qzCodeOk(c,i));
        if(hit<0){ sfx('error'); $('qzWarn').textContent='في حرف غلط بالكود… اسأل زميلك يعيده.'; return; }
        qzMenuStage=QZ_STAGES[hit].id; paintStages(); paintRoles(); qzToast('هالكود لمرحلة "'+QZ_STAGES[hit].n+'"، فاخترناها إلك.'); } }
    QZ.stage=qzMenuStage; QZ.code=c; QZ.role=qzMenuRole; QZ.deal=QZD().deal(c); QZ.st=loadJSON(qzKey(),null)||qzFresh();
    sfx('swoosh'); show('qplay'); qzStart(); if(qzMode==='new') fresh(); };
  qzMenuReset=()=>{ fresh(); setMode('new'); };
}
/* room codes: 5 random chars + 1 checksum, never reused on this device */
let qzMode='new', qzNewCode='', qzMenuReset=()=>{};
const qzSum=(c,si)=>CODE_CH[([...c].reduce((a,ch,i)=>a+CODE_CH.indexOf(ch)*(i*2+3),7)+(si||0)*11)%CODE_CH.length];
const qzCodeOk=(c,si)=>c.length===6&&qzSum(c.slice(0,5),si)===c[5];
const qzFmt=c=>c.slice(0,3)+'-'+c.slice(3);
function qzUsed(){ return loadJSON('qzUsed',[])||[]; }
function qzMarkUsed(c){ const u=qzUsed(); if(!u.includes(c)){ u.push(c); store('qzUsed',JSON.stringify(u.slice(-400))); } }
function qzGenCode(si){ const used=qzUsed(); for(let t=0;t<50;t++){ const r=new Uint32Array(5); (crypto&&crypto.getRandomValues)?crypto.getRandomValues(r):r.forEach((_,i)=>r[i]=Math.random()*1e9); let c=''; r.forEach(v=>c+=CODE_CH[v%CODE_CH.length]); c+=qzSum(c,si); if(!used.includes(c)) return c; } return 'AAAAA'+qzSum('AAAAA',si); }
/* ---- 3D engine v2: PBR + shadows, rock siq, Nabataean hall, rigged eagle, spring camera ---- */
let Q3=null;
const QZ_NAMES={ins:'جدار النقوش',lev:'الرافعات',tile:'لوحة الحلقات',chest:'صندوق الكنز',word:'صندوق الكنز',gate:'بوابة الرموز',jars:'الجرار',rings:'الحلقات الحجرية',code:'الرقم المحفور',door:'الباب الأخير',story:'لوح الحكاية'};
const QZ_WALK=[[-5.5,5.5,-5.5,5.5],[-1.05,1.05,5.2,15.6]];
const QZ_LOW=matchMedia('(pointer:coarse)').matches;
function qzLoad3D(){ return window.THREE?Promise.resolve():new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); }
/* value noise */
function qzHash(x,y){ const s=Math.sin(x*127.1+y*311.7)*43758.5453; return s-Math.floor(s); }
function qzNoise(x,y){ const xi=Math.floor(x), yi=Math.floor(y), xf=x-xi, yf=y-yi, u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
  const a=qzHash(xi,yi), b=qzHash(xi+1,yi), c=qzHash(xi,yi+1), d=qzHash(xi+1,yi+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; }
function qzFbm(x,y){ let v=0,a=.5,f=1; for(let i=0;i<4;i++){ v+=a*qzNoise(x*f,y*f); f*=2.1; a*=.5; } return v; }
function qzTex(w,h,draw,srgb=true){ const cv=document.createElement('canvas'); cv.width=w; cv.height=h; draw(cv.getContext('2d'),w,h); const t=new THREE.CanvasTexture(cv); t.anisotropy=8; if(srgb) t.encoding=THREE.sRGBEncoding; return t; }
function qzStone(c,w,h,base,band,seed){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,base[0]); g.addColorStop(.5,base[1]); g.addColorStop(1,base[2]); c.fillStyle=g; c.fillRect(0,0,w,h);
  for(let i=0;i<16;i++){ c.fillStyle=band[i%band.length]; c.globalAlpha=.16+qzHash(i,seed||1)*.16; const y=qzHash(i*3,seed||2)*h, hh=6+qzHash(i,9)*26; c.beginPath(); c.moveTo(0,y); for(let x=0;x<=w;x+=24) c.lineTo(x,y+Math.sin(x/60+i)*9+qzNoise(x/40,i)*8); c.lineTo(w,y+hh); c.lineTo(0,y+hh); c.fill(); }
  c.globalAlpha=1; const img=c.getImageData(0,0,w,h),d=img.data; for(let y=0;y<h;y+=1) for(let x=0;x<w;x+=1){ const i=(y*w+x)*4, n=(qzFbm(x/22,y/22)-.5)*46+(Math.random()-.5)*14; d[i]+=n; d[i+1]+=n*.9; d[i+2]+=n*.85; } c.putImageData(img,0,0); }
function qzBump(w,h,sc){ return qzTex(w,h,(c,W,H)=>{ const img=c.createImageData(W,H),d=img.data; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const v=qzFbm(x/sc,y/sc)*255, i=(y*W+x)*4; d[i]=d[i+1]=d[i+2]=v; d[i+3]=255; } c.putImageData(img,0,0); },false); }
function qzPanelTex(draw,w=1024,h=512){ return qzTex(w,h,(c,W,H)=>{ qzStone(c,W,H,['#D29276','#C07C62','#A96650'],['#E9B094','#94553F'],7); c.strokeStyle='rgba(60,20,10,.55)'; c.lineWidth=14; c.strokeRect(18,18,W-36,H-36); draw(c,W,H); }); }
function qzLin(m){ if(!m||m.userData.lin) return m; if(m.color) m.color.convertSRGBToLinear(); if(m.emissive) m.emissive.convertSRGBToLinear(); m.userData.lin=1; return m; }
function qzMat(o){ return qzLin(new THREE.MeshStandardMaterial(Object.assign({roughness:.88,metalness:0},o))); }
function qzMesh(geo,mat,x,y,z,par,cast=true,recv=true){ const m=new THREE.Mesh(geo,mat); m.position.set(x||0,y||0,z||0); m.castShadow=cast; m.receiveShadow=recv; (par||Q3.S).add(m); return m; }
/* rock wall: displaced plane, pushes outward (+normal back) */
function qzRock(mat,len,hgt,amp,seed){ const g=new THREE.PlaneGeometry(len,hgt,Math.ceil(len*5),Math.ceil(hgt*5)), p=g.attributes.position;
  for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i); const n=qzFbm((x+seed)*.45,(y+seed*1.7)*.35); p.setZ(i,-n*amp-Math.abs(Math.sin(y*.6+seed))*amp*.25); } g.computeVertexNormals(); return new THREE.Mesh(g,mat); }
function qzBuild(){
  const cv=$('qzCanvas'), R=new THREE.WebGLRenderer({canvas:cv,antialias:!QZ_LOW,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,QZ_LOW?1.25:1.5)); R.outputEncoding=THREE.sRGBEncoding; R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.25;
  R.shadowMap.enabled=true; R.shadowMap.type=QZ_LOW?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
  const S=new THREE.Scene(); S.background=new THREE.Color('#1C0E0A'); S.fog=new THREE.FogExp2('#2A140E',.045);
  const cam=new THREE.PerspectiveCamera(60,1,.05,90);
  Q3={R,S,cam,fires:[],hot:[],objs:{},walls:[],obst:[],yaw:0,pitch:.28,dist:4.2,curDist:4.2,focus:null,lookAt:null,raf:0,keys:{},joy:{x:0,y:0},near:null,last:performance.now(),fov:60,stepT:0,dust:[]};
  QZD().world(S); Q3.walk=QZD().walk[QZ.role]; Q3.groundFn=QZD().ground||null;
  QZD().room[QZ.role]();
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,6,24,1,true),new THREE.MeshBasicMaterial({color:'#FFD36B',transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})); beam.position.y=3; S.add(beam); Q3.beam=beam;
  const ringM=new THREE.Mesh(new THREE.RingGeometry(.38,.52,40),new THREE.MeshBasicMaterial({color:'#FFD36B',transparent:true,opacity:.7,depthWrite:false})); ringM.rotation.x=-Math.PI/2; S.add(ringM); Q3.beamRing=ringM;
  qzAvatar(); S.traverse(o=>{ if(o.material) (Array.isArray(o.material)?o.material:[o.material]).forEach(qzLin); });
  qzResize(); qzBindControls(); qzLoop();
}
function qzPetraWorld(S){ Q3.R.toneMappingExposure=1.25; S.background=new THREE.Color('#1C0E0A'); S.fog=new THREE.FogExp2('#2A140E',.045);
  S.add(new THREE.HemisphereLight('#FFD7B5','#4A2014',.55));
  const sun=new THREE.DirectionalLight('#FFE3BC',2.1); sun.position.set(3.5,16,9); sun.target.position.set(0,0,4); S.add(sun); S.add(sun.target);
  sun.castShadow=true; sun.shadow.mapSize.set(QZ_LOW?1024:2048,QZ_LOW?1024:2048); Object.assign(sun.shadow.camera,{left:-9,right:9,top:14,bottom:-9,near:1,far:40}); sun.shadow.bias=-.0006; sun.shadow.normalBias=.02;
  const ocu=new THREE.SpotLight('#FFE0B0',2.4,14,.42,.6,1.4); ocu.position.set(0,9,0); ocu.target.position.set(0,0,0); ocu.castShadow=false; S.add(ocu); S.add(ocu.target);
  const wallT=qzTex(1024,512,(c,w,h)=>qzStone(c,w,h,['#C98068','#B4684F','#97513E'],['#E8A88A','#7E3F31','#D9937A'],3)); wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping; wallT.repeat.set(2,1);
  const rockT=qzTex(1024,1024,(c,w,h)=>qzStone(c,w,h,['#DA8F70','#C4745A','#A75C48'],['#F2B596','#8E4A3A','#CF8468','#B86650'],5)); rockT.wrapS=rockT.wrapT=THREE.RepeatWrapping; rockT.repeat.set(2,1.5);
  const bump=qzBump(256,256,18); bump.wrapS=bump.wrapT=THREE.RepeatWrapping; bump.repeat.set(4,2);
  const floorT=qzTex(1024,1024,(c,w,h)=>{ qzStone(c,w,h,['#7A4232','#69382A','#583022'],['#8E5040'],11); c.strokeStyle='rgba(20,6,2,.5)'; c.lineWidth=5;
    for(let r=0;r<8;r++){ const y=r*128; c.beginPath(); c.moveTo(0,y); c.lineTo(w,y); c.stroke(); for(let k=0;k<5;k++){ const x=(k*256+(r%2)*128)%w; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+128); c.stroke(); } } }); floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping; floorT.repeat.set(3,3);
  const sandT=qzTex(512,512,(c,w,h)=>qzStone(c,w,h,['#C08460','#B07452','#9E6446'],['#D29670'],13)); sandT.wrapS=sandT.wrapT=THREE.RepeatWrapping; sandT.repeat.set(1.6,4);
  const wallM=qzMat({map:wallT,bumpMap:bump,bumpScale:.06}), rockM=qzMat({map:rockT,bumpMap:bump,bumpScale:.035,side:THREE.DoubleSide}), H=5.2;
  const fl=qzMesh(new THREE.PlaneGeometry(12,12),qzMat({map:floorT,bumpMap:bump,bumpScale:.03}),0,0,0,null,false); fl.rotation.x=-Math.PI/2;
  const sf=qzMesh(new THREE.PlaneGeometry(5.6,10.8),qzMat({map:sandT,bumpMap:bump,bumpScale:.05}),0,.004,11.2,null,false); sf.rotation.x=-Math.PI/2;
  // ceiling with oculus
  const cs=new THREE.Shape(); cs.moveTo(-6,-6); cs.lineTo(6,-6); cs.lineTo(6,6); cs.lineTo(-6,6); cs.lineTo(-6,-6); const hole=new THREE.Path(); hole.absarc(0,0,1.1,0,Math.PI*2,true); cs.holes.push(hole);
  const ceil=qzMesh(new THREE.ShapeGeometry(cs,32),qzMat({color:'#3A1A12'}),0,H,0); ceil.rotation.x=Math.PI/2;
  const skyO=qzMesh(new THREE.CircleGeometry(1.15,32),new THREE.MeshBasicMaterial({color:'#9FC2E8'}),0,H+.8,0,null,false,false); skyO.rotation.x=Math.PI/2;
  // hall walls
  const wall=(x,z,len,h,ry,y0)=>{ const m=qzMesh(new THREE.PlaneGeometry(len,h,1,1),wallM,x,(y0||0)+h/2,z,null,false,true); m.rotation.y=ry; Q3.walls.push(m); return m; };
  wall(0,-6,12,H,0); wall(6,0,12,H,-Math.PI/2); wall(-6,0,12,H,Math.PI/2); wall(-3.8,6,4.4,H,Math.PI); wall(3.8,6,4.4,H,Math.PI); wall(0,6,3.2,H-3.4,Math.PI,3.4);
  // pilasters + cornice + stepped crenellations (Nabataean)
  const trimM=qzMat({color:'#D4957A',bumpMap:bump,bumpScale:.04});
  for(const [x,z,ry] of [[-3,-5.92,0],[3,-5.92,0],[5.92,-3,-Math.PI/2],[5.92,3,-Math.PI/2],[-5.92,-3,Math.PI/2],[-5.92,3,Math.PI/2]]){ const p=qzMesh(new THREE.BoxGeometry(.6,H-.6,.18),trimM,x,(H-.6)/2,z); p.rotation.y=ry; }
  const cren=[[],[],[]];
  for(const [x,z,len,ry] of [[0,-5.9,12,0],[5.9,0,12,-Math.PI/2],[-5.9,0,12,Math.PI/2],[-3.8,5.9,4.4,Math.PI],[3.8,5.9,4.4,Math.PI]]){ const c2=qzMesh(new THREE.BoxGeometry(len,.32,.3),trimM,x,H-.45,z); c2.rotation.y=ry;
    const n=Math.floor(len/.9); for(let i=0;i<n;i++){ const off=-len/2+.45+i*(len/n); for(let k=0;k<3;k++) cren[k].push([x+Math.cos(ry)*off,H-.29+k*.1+.05,z-Math.sin(ry)*off,ry]); } }
  cren.forEach((arr,k)=>{ const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.5-k*.14,.1,.16),trimM,arr.length), o=new THREE.Object3D(); arr.forEach((a,i)=>{ o.position.set(a[0],a[1],a[2]); o.rotation.set(0,a[3],0); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.receiveShadow=true; S.add(im); });
  // dais with two steps (north)
  const daisM=qzMat({color:'#8E4E3C',bumpMap:bump,bumpScale:.04});
  qzMesh(new THREE.BoxGeometry(6,.4,2.2),daisM,0,.2,-4.9); qzMesh(new THREE.BoxGeometry(6,.2,.5),daisM,0,.1,-3.55);
  // columns with capitals
  const colPts=[[.46,0],[.46,.22],[.36,.3],[.33,.5],[.3,H-.9],[.36,H-.8],[.52,H-.62],[.52,H-.5],[0,H-.5]].map(p=>new THREE.Vector2(p[0],p[1]));
  const colM=qzMat({color:'#D99A7E',bumpMap:bump,bumpScale:.05});
  for(const [x,z] of [[-4.3,-2.2],[4.3,-2.2],[-4.3,2.6],[4.3,2.6]]){ const c3=qzMesh(new THREE.LatheGeometry(colPts,20),colM,x,0,z); Q3.obst.push({c:[x,z],r:.55}); Q3.walls.push(c3);
    for(const k of [-1,1]) qzMesh(new THREE.SphereGeometry(.13,10,8),colM,x+k*.36,H-.58,z); }
  // siq rock walls
  for(const [x,ry,sd] of [[-1.55,Math.PI/2,2],[1.55,-Math.PI/2,7]]){ const r=qzRock(rockM,10.8,12,.9,sd); r.position.set(x,6,10.9); r.rotation.y=ry; r.castShadow=true; r.receiveShadow=true; S.add(r); Q3.walls.push(r); }
  const lin=qzRock(rockM,4.6,8.6,.3,9); lin.position.set(0,7.7,6.03); lin.receiveShadow=true; S.add(lin);
  const endR=qzRock(rockM,3.4,12,.6,4); endR.position.set(0,6,16.05); endR.rotation.y=Math.PI; endR.receiveShadow=true; S.add(endR); Q3.walls.push(endR);
  const skyS=qzMesh(new THREE.PlaneGeometry(3.2,11),new THREE.MeshBasicMaterial({color:'#8FB4DC'}),0,12.2,10.9,null,false,false); skyS.rotation.x=Math.PI/2;
  const dot=qzTex(64,64,(c,W)=>{ const g=c.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.4,'rgba(255,255,255,.5)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(0,0,64,64); });
  // torches with sparks
  const sparkG=new THREE.BufferGeometry(), N=QZ_LOW?60:140, sp=new Float32Array(N*3); sparkG.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const torchSpots=[[-1.8,-5.84,0],[1.8,-5.84,0],[5.84,.2,-Math.PI/2],[-5.84,.2,Math.PI/2],[-3.8,5.84,Math.PI],[3.8,5.84,Math.PI],[-1.38,9.2,Math.PI/2],[1.38,13,-Math.PI/2]];
  torchSpots.forEach(([x,z,ry],ti)=>{ const g=new THREE.Group(); g.position.set(x,2.45,z); g.rotation.y=ry; S.add(g);
    qzMesh(new THREE.CylinderGeometry(.05,.07,.6,8),qzMat({color:'#3A2010'}),0,0,.2,g).rotation.x=.55;
    qzMesh(new THREE.CylinderGeometry(.11,.08,.12,10),qzMat({color:'#5A3A20',metalness:.3,roughness:.6}),0,.27,.34,g);
    const fl2=new THREE.Mesh(new THREE.ConeGeometry(.12,.38,12),new THREE.MeshBasicMaterial({color:'#FFB347',transparent:true,opacity:.95})); fl2.position.set(0,.5,.34); g.add(fl2);
    const core=new THREE.Mesh(new THREE.ConeGeometry(.06,.22,10),new THREE.MeshBasicMaterial({color:'#FFF1B0'})); core.position.set(0,.44,.34); g.add(core);
    let li=null; if([0,1,2,3,6].includes(ti)&&!(QZ_LOW&&ti===1)){ li=new THREE.PointLight('#FF9A3C',ti===6?1.3:1.9,ti===6?7:9,2); li.position.set(0,.6,.6); g.add(li); } Q3.fires.push({fl:fl2,li,ph:ti*1.7,g}); });
  Q3.sparks={geo:sparkG,arr:sp,life:new Float32Array(N),vel:new Float32Array(N*3)};
  S.add(new THREE.Points(sparkG,new THREE.PointsMaterial({color:'#FFB760',map:dot,size:.07,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})));
  // light shaft + dust
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.6,H,24,1,true),new THREE.MeshBasicMaterial({color:'#FFE4B8',transparent:true,opacity:.06,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide})); shaft.position.y=H/2; S.add(shaft);
  const dG=new THREE.BufferGeometry(), DN=QZ_LOW?120:260, dp=new Float32Array(DN*3); for(let i=0;i<DN;i++){ const a=Math.random()*6.28, r=Math.random()*1.5; dp[i*3]=Math.cos(a)*r; dp[i*3+1]=Math.random()*H; dp[i*3+2]=Math.sin(a)*r; if(i%3===0){ dp[i*3]=(Math.random()-.5)*2.6; dp[i*3+2]=6.5+Math.random()*9; dp[i*3+1]=Math.random()*9; } }
  dG.setAttribute('position',new THREE.BufferAttribute(dp,3)); Q3.dustP=new THREE.Points(dG,new THREE.PointsMaterial({color:'#FFE9C8',map:dot,size:.035,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending})); S.add(Q3.dustP);
  // story slab in siq
  const storyT=qzPanelTex((c,W,Hh)=>{ c.fillStyle='#3A1208'; c.textAlign='center'; c.font='bold 54px Tajawal, sans-serif'; c.fillText('مفتاح الزمان',W/2,110); c.font='34px Tajawal, sans-serif';
    ['انكسر المفتاح 4 قطع، على طول درب القوافل.','وآخر قطعة هون، بسرداب الأنباط.','واحد بيقرأ النقوش، والثاني بيحرّك الآلات…','وما بينفتح الطريق إلا إذا حكيتوا لبعض.'].forEach((l,i)=>c.fillText(l,W/2,190+i*62)); });
  const story=qzMesh(new THREE.BoxGeometry(1.7,.9,.08),[qzMat({color:'#A86050'}),qzMat({color:'#A86050'}),qzMat({color:'#A86050'}),qzMat({color:'#A86050'}),qzMat({color:'#A86050'}),qzMat({map:storyT})],1.2,1.55,12.2); story.rotation.y=-Math.PI/2;
  qzHot('story',story,new THREE.Vector3(-.3,1.7,12.2),[.5,12.2]);
}
function qzGround(x,z){ return Q3&&Q3.groundFn?Q3.groundFn(x,z):0; }
function qzPetraGround(x,z){ if(x>-3&&x<3){ if(z<-3.8) return .4; if(z<-3.3) return .2; } return 0; }
function qzHot(id,mesh,lookFrom,stand){ mesh.userData.hot=id; Q3.hot.push(mesh); Q3.objs[id]={mesh,lookFrom,stand}; return mesh; }
function qzWallPanel(tex,w,h,pos,ry){ const m=qzMesh(new THREE.BoxGeometry(w,h,.06),[0,0,0,0,0,0].map((_,i)=>i===4?qzMat({map:tex}):qzMat({color:'#A8604C'})),pos.x,pos.y,pos.z); m.rotation.y=ry; return m; }
function qzRoomA(){
  const d=QZ.deal, S=Q3.S;
  const insT=qzPanelTex((c,W,Hh)=>{ c.fillStyle='rgba(60,20,10,.75)'; c.font='bold 44px Tajawal, sans-serif'; c.textAlign='center'; c.fillText('سرّ البوابة',W/2,86);
    d.syms.forEach((s,i)=>{ const x=W-150-i*(W-300)/3; qzGlyph(c,'sym',s,x,Hh/2+20,150,'#3A1208'); c.font='bold 40px Tajawal, sans-serif'; c.fillText(String(i+1),x,Hh-50); }); });
  qzHot('ins',qzWallPanel(insT,3.4,1.7,new THREE.Vector3(0,2.3,-5.94),0),new THREE.Vector3(0,2.3,-3.4),[0,-4.5]);
  const base=qzMesh(new THREE.BoxGeometry(2.2,1.1,.5),qzMat({color:'#8E5442',bumpMap:null}),5.7,.55,-.4); base.rotation.y=-Math.PI/2; Q3.obst.push({b:[5.3,6,-1.6,.8]});
  qzHot('lev',base,new THREE.Vector3(3.4,1.6,-.4),[4.3,-.4]);
  Q3.levers=QZ_COLORS.map((col,i)=>{ const g=new THREE.Group(); g.position.set(5.5,1.1,-.4+(i-1)*.6); S.add(g);
    qzMesh(new THREE.CylinderGeometry(.045,.045,.8,10),qzMat({color:'#4A3018',metalness:.4,roughness:.5}),0,.35,0,g);
    qzMesh(new THREE.SphereGeometry(.12,16,12),qzMat({color:col.c,roughness:.4,emissive:col.c,emissiveIntensity:.15}),0,.78,0,g); return g; });
  const slab=qzMesh(new THREE.BoxGeometry(1.6,.12,1.6),qzMat({color:'#7A4232'}),0,.06,1.4); Q3.slab=slab;
  const tileT=qzTex(512,512,(c,W,Hh)=>{ c.fillStyle='#E9C9A6'; c.fillRect(0,0,W,Hh); c.strokeStyle='#5A2A18'; c.lineWidth=8; [210,150,90].forEach((r,i)=>{ c.beginPath(); c.arc(W/2,Hh/2+20,r,0,7); c.stroke(); qzGlyph(c,'shape',d.rings[i],W/2,Hh/2+20-r+30,48,['#B03A2E','#1F6E9C','#2A7F46'][i]); });
    c.fillStyle='#5A2A18'; c.beginPath(); c.moveTo(W/2,24); c.lineTo(W/2-18,0); c.lineTo(W/2+18,0); c.fill(); c.font='bold 30px Tajawal, sans-serif'; c.textAlign='center'; c.fillText('فوق',W/2,58); });
  const pit=qzMesh(new THREE.PlaneGeometry(1.5,1.5),qzMat({map:tileT}),0,.012,1.4,null,false); pit.rotation.x=-Math.PI/2; qzHot('tile',pit,new THREE.Vector3(0,2.7,2.9),[0,2.6]);
  const chest=new THREE.Group(); chest.position.set(-5.05,0,-.4); chest.rotation.y=Math.PI/2; S.add(chest); const wood=qzMat({color:'#6B3A1E',roughness:.7}), brass=qzMat({color:'#D9A441',metalness:.8,roughness:.35});
  const cb=qzMesh(new THREE.BoxGeometry(1.4,.7,.8),wood,0,.35,0,chest);
  const lid=new THREE.Group(); lid.position.set(0,.7,-.4); chest.add(lid); qzMesh(new THREE.CylinderGeometry(.4,.4,1.4,16,1,false,0,Math.PI),wood,0,0,.4,lid).rotation.z=Math.PI/2;
  for(const x of [-.55,.55]) qzMesh(new THREE.BoxGeometry(.08,.72,.84),brass,x,.36,0,chest);
  qzMesh(new THREE.BoxGeometry(.2,.22,.06),brass,0,.55,.42,chest);
  const glow=new THREE.PointLight('#FFD36B',0,3.5); glow.position.set(0,1.1,0); chest.add(glow); Q3.lid=lid; Q3.chestGlow=glow; Q3.obst.push({b:[-5.6,-4.5,-1.2,.4]});
  qzHot('chest',cb,new THREE.Vector3(-3.1,1.6,-.4),[-3.8,-.4]);
  qzApplyA(true);
}
function qzRoomB(){
  const d=QZ.deal, S=Q3.S;
  const gate=new THREE.Group(); gate.position.set(0,.4,-5.3); S.add(gate);
  const door=qzMesh(new THREE.BoxGeometry(2.6,3,.25),qzMat({color:'#8B4E3C',bumpMap:null}),0,1.5,0,gate); Q3.door=door;
  const fr=qzMat({color:'#C27E64'}); for(const x of [-1.55,1.55]) qzMesh(new THREE.BoxGeometry(.5,3.5,.55),fr,x,1.75,0,gate); qzMesh(new THREE.BoxGeometry(3.6,.5,.55),fr,0,3.7,0,gate);
  for(let k=0;k<3;k++) qzMesh(new THREE.BoxGeometry(1.2-k*.35,.16,.4),fr,0,4.03+k*.16,0,gate);
  Q3.dials=[0,1,2,3].map(i=>{ const m=qzMesh(new THREE.CylinderGeometry(.24,.24,.08,28),qzMat({color:'#E7C3A2'}),.9-i*.6,.45,.16,door); m.rotation.x=Math.PI/2; return m; });
  Q3.obst.push({b:[-1.9,1.9,-6,-4.9]}); qzHot('gate',door,new THREE.Vector3(0,2.2,-2.6),[0,-4.1]);
  const niche=new THREE.Group(); niche.position.set(0,.4,-5.75); S.add(niche);
  d.jarOrder.forEach((ci,k)=>{ const col=QZ_COLORS[ci]; const jar=qzMesh(new THREE.LatheGeometry([[0,0],[.22,.02],[.3,.3],[.26,.6],[.12,.72],[.14,.82]].map(p=>new THREE.Vector2(p[0],p[1])),24),qzMat({color:col.c,roughness:.55}),(k-1)*.7,.3,0,niche);
    for(let s=0;s<d.jars[ci];s++){ const ring=qzMesh(new THREE.TorusGeometry(.285,.018,8,28),qzMat({color:'#FFF2D6',roughness:.5}),(k-1)*.7,.3+.18+s*.09,0,niche); ring.rotation.x=Math.PI/2; } });
  const shelf=qzMesh(new THREE.BoxGeometry(2.4,.3,.45),qzMat({color:'#7A4232'}),0,.15,0,niche); qzHot('jars',shelf,new THREE.Vector3(0,1.9,-3.1),[0,-4.3]);
  const rg=new THREE.Group(); rg.position.set(5.85,2.3,.6); rg.rotation.y=-Math.PI/2; S.add(rg); Q3.ringsG=[];
  [1.0,.7,.42].forEach((r,i)=>{ const tex=qzTex(512,512,(c,W,Hh)=>{ c.clearRect(0,0,W,Hh); for(let k=0;k<6;k++){ const a=-Math.PI/2+k*Math.PI/3; qzGlyph(c,'shape',k,W/2+Math.cos(a)*W*.4,Hh/2+Math.sin(a)*Hh*.4,64,['#B03A2E','#1F6E9C','#2A7F46'][i]); } });
    const g=new THREE.Group(); g.position.z=.05*i; rg.add(g);
    qzMesh(new THREE.CylinderGeometry(r,r,.08,48,1,true),qzMat({color:['#C98A70','#B87A60','#A86A50'][i]}),0,0,0,g).rotation.x=Math.PI/2;
    qzMesh(new THREE.RingGeometry(r-.27,r,48),qzMat({color:['#C98A70','#B87A60','#A86A50'][i],side:THREE.DoubleSide}),0,0,.04,g);
    const P=(r-.135)/.4; qzMesh(new THREE.PlaneGeometry(P,P),new THREE.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,roughness:.8}),0,0,.05,g,false); Q3.ringsG.push(g); });
  qzMesh(new THREE.ConeGeometry(.12,.25,4),qzMat({color:'#F6C453',metalness:.7,roughness:.3,emissive:'#9A6A10',emissiveIntensity:.5}),0,1.28,.12,rg).rotation.z=Math.PI;
  const back=qzMesh(new THREE.CylinderGeometry(1.18,1.18,.12,48),qzMat({color:'#5E3125'}),0,0,-.05,rg); back.rotation.x=Math.PI/2; qzHot('rings',back,new THREE.Vector3(3.3,2.2,.6),[4.4,.6]);
  const codeT=qzPanelTex((c,W,Hh)=>{ c.fillStyle='#3A1208'; c.font='bold 190px Lalezar, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.direction='ltr'; c.fillText(d.digits.join(' '),W/2,Hh/2+10); },1024,384);
  const codeP=qzWallPanel(codeT,1.9,.7,new THREE.Vector3(5.95,.75,.6),-Math.PI/2); codeP.visible=false; Q3.codeP=codeP; qzHot('code',codeP,new THREE.Vector3(3.9,1.3,.6),[4.4,.6]);
  const fd=new THREE.Group(); fd.position.set(-5.9,0,-.4); fd.rotation.y=Math.PI/2; S.add(fd); const fdoor=qzMesh(new THREE.BoxGeometry(1.8,2.8,.2),qzMat({color:'#5E2E20',roughness:.75}),0,1.4,0,fd);
  qzMesh(new THREE.TorusGeometry(.95,.14,10,28,Math.PI),qzMat({color:'#C27E64'}),0,2.8,0,fd); for(const x of [-.95,.95]) qzMesh(new THREE.BoxGeometry(.28,2.8,.3),qzMat({color:'#C27E64'}),x,1.4,0,fd);
  Q3.fdoor=fdoor; qzHot('door',fdoor,new THREE.Vector3(-3.4,1.7,-.4),[-4.4,-.4]);
  qzApplyB(true);
}
/* ---- rigged eagle ---- */
function qzAvatar(){
  const A=QZ.role==='a', S=Q3.S;
  const feather=qzMat({color:A?'#B5732A':'#A26636',roughness:.75}), featherD=qzMat({color:A?'#6E3F16':'#5E3A1C',roughness:.8}), cream=qzMat({color:'#F3E2BC',roughness:.8});
  const beakM=qzMat({color:'#F4C12E',roughness:.35}), beakT=qzMat({color:'#A87212',roughness:.4}), claw=qzMat({color:'#E9B43A',roughness:.5});
  const suit=qzMat({color:A?'#1E2A4C':'#3E6B3A',roughness:.65}), shirtB=qzMat({color:'#C9A878',roughness:.8}), suitD=qzMat({color:A?'#151E38':'#5A4630',roughness:.65}), shirt=qzMat({color:'#F5F1E6',roughness:.7}), shoe=qzMat({color:'#1A120C',roughness:.4,metalness:.1});
  const accent=qzMat({color:A?'#8A1E1E':'#7A5A30',roughness:.6}), gold=qzMat({color:'#E4B94A',metalness:.85,roughness:.3});
  const root=new THREE.Group(); S.add(root); const hips=new THREE.Group(); hips.position.y=.92; root.add(hips);
  const M=(geo,mat,x,y,z,par,rx,ry,rz)=>{ const m=new THREE.Mesh(geo,mat); m.position.set(x||0,y||0,z||0); if(rx) m.rotation.x=rx; if(ry) m.rotation.y=ry; if(rz) m.rotation.z=rz; m.castShadow=true; m.receiveShadow=true; par.add(m); return m; };
  const cap=(r,len)=>{ const g=new THREE.CylinderGeometry(r,r*.92,len,14,1); return g; };
  M(new THREE.SphereGeometry(.2,16,12),A?suit:suitD,0,0,0,hips).scale.set(1,.6,.78);
  const spine=new THREE.Group(); spine.position.y=.08; hips.add(spine);
  const jacket=M(new THREE.LatheGeometry([[.0,0],[.22,0],[.27,.18],[.29,.4],[.3,.55],[.22,.66],[.1,.7],[0,.7]].map(p=>new THREE.Vector2(p[0],p[1])),20),suit,0,0,0,spine); jacket.scale.set(1,1,.72);
  M(new THREE.BoxGeometry(.16,.42,.03),shirt,0,.42,-.205,spine);
  M(new THREE.BoxGeometry(.055,.3,.02),accent,0,.42,-.222,spine);
  for(const k of [-1,1]) M(new THREE.BoxGeometry(.1,.32,.02),suitD,k*.1,.44,-.214,spine,0,0,k*.25);
  M(new THREE.CylinderGeometry(.3,.27,.08,20),suitD,0,.04,0,spine).scale.set(1,1,.75);
  if(A){ const ch=M(new THREE.TorusGeometry(.1,.01,6,18,Math.PI),gold,.1,.18,-.21,spine); ch.rotation.z=Math.PI; M(new THREE.CylinderGeometry(.035,.035,.015,14),gold,.18,.16,-.215,spine,Math.PI/2); }
  else {  for(const k of [-1,1]) M(new THREE.BoxGeometry(.1,.08,.03),qzMat({color:'#2E5230'}),k*.14,.24,-.215,spine); }
  // neck & head
  const neck=new THREE.Group(); neck.position.y=.7; spine.add(neck); M(new THREE.CylinderGeometry(.09,.13,.14,12),feather,0,.03,0,neck);
  for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; const f=M(new THREE.ConeGeometry(.05,.16,5),feather,Math.cos(a)*.12,.02,Math.sin(a)*.1,neck); f.rotation.x=Math.PI+Math.sin(a)*.6; f.rotation.z=-Math.cos(a)*.6; }
  const head=new THREE.Group(); head.position.y=.2; neck.add(head);
  M(new THREE.SphereGeometry(.22,24,18),feather,0,.02,0,head).scale.set(1,1.05,1.12);
  M(new THREE.SphereGeometry(.16,18,14),cream,0,-.06,-.11,head).scale.set(1.05,.85,.8);
  M(new THREE.SphereGeometry(.205,20,14,0,Math.PI*2,0,Math.PI*.62),featherD,0,.035,.03,head).scale.set(1.03,1.06,1.14);
  for(const [x,y,rz,l] of [[0,-.02,0,.26],[-.08,0,.35,.2],[.08,0,-.35,.2],[-.04,-.1,.2,.18],[.04,-.1,-.2,.18]]){ const f=M(new THREE.ConeGeometry(.055,l,8),featherD,x,y,.2,head); f.scale.set(1,1,.45); f.rotation.x=2.05; f.rotation.z=rz; }
  const eyes=[]; for(const k of [-1,1]){ const eg=new THREE.Group(); eg.position.set(k*.1,.05,-.17); head.add(eg);
    M(new THREE.SphereGeometry(.068,16,12),qzMat({color:'#FFFFFF',roughness:.2}),0,0,0,eg).scale.set(1,1,.55);
    M(new THREE.SphereGeometry(.043,14,10),qzMat({color:'#E8A020',roughness:.3}),0,0,-.03,eg);
    M(new THREE.SphereGeometry(.024,10,8),new THREE.MeshBasicMaterial({color:'#120A04'}),0,0,-.058,eg);
    M(new THREE.SphereGeometry(.009,6,6),new THREE.MeshBasicMaterial({color:'#FFFFFF'}),.012*k,.014,-.075,eg);
    const lidm=M(new THREE.SphereGeometry(.072,16,8,0,Math.PI*2,0,Math.PI/2),feather,0,.005,0,eg); lidm.scale.set(1,.35,.6); eyes.push(lidm);
    M(new THREE.BoxGeometry(.13,.028,.05),featherD,0,.08,-.02,eg,0,0,k*.28); }
  const beak=new THREE.Group(); beak.position.set(0,-.02,-.2); head.add(beak);
  const bShape=new THREE.Shape(); bShape.moveTo(0,.06); bShape.quadraticCurveTo(.2,.07,.24,-.05); bShape.quadraticCurveTo(.22,-.09,.19,-.06); bShape.quadraticCurveTo(.12,-.02,0,-.05); bShape.lineTo(0,.06);
  const bGeo=new THREE.ExtrudeGeometry(bShape,{depth:.09,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:3}); bGeo.translate(0,0,-.045);
  M(bGeo,beakM,0,0,0,beak,0,Math.PI/2,0); beak.scale.set(.82,.9,.78);
  M(new THREE.SphereGeometry(.05,10,8),beakT,0,.03,.0,beak).scale.set(1.2,.7,1);
  if(A){ M(new THREE.CylinderGeometry(.12,.15,.2,20),qzMat({color:'#B01E1C',roughness:.6}),0,.27,0,head); M(new THREE.CylinderGeometry(.122,.122,.01,20),qzMat({color:'#7A1010'}),0,.37,0,head);
    const tas=new THREE.Group(); tas.position.set(0,.37,0); head.add(tas); M(new THREE.CylinderGeometry(.008,.008,.14,6),qzMat({color:'#111'}),.06,-.05,.05,tas,0,0,-.9); M(new THREE.ConeGeometry(.03,.09,8),qzMat({color:'#111'}),.12,-.1,.08,tas); Q3.tassel=tas; }
  else { const band=M(new THREE.TorusGeometry(.215,.022,8,24),qzMat({color:'#3A2A1A'}),0,.13,0,head,Math.PI/2); band.scale.set(1,1.1,1);
    for(const k of [-1,1]){ M(new THREE.CylinderGeometry(.06,.065,.06,16),qzMat({color:'#2A2A2A',metalness:.6,roughness:.3}),k*.08,.17,-.17,head,Math.PI/2+.4); M(new THREE.CircleGeometry(.045,16),qzMat({color:'#7FD3E8',metalness:.2,roughness:.1,emissive:'#2A6A7A',emissiveIntensity:.3}),k*.08,.18,-.205,head,-.4+Math.PI,0,0); } }
  // limbs: two-segment arms & legs
  const leg=(x)=>{ const thigh=new THREE.Group(); thigh.position.set(x,0,0); hips.add(thigh); M(cap(.095,.44),A?suit:suitD,0,-.22,0,thigh); const knee=new THREE.Group(); knee.position.y=-.44; thigh.add(knee);
    M(cap(.085,.42),A?suit:suitD,0,-.21,0,knee); const foot=new THREE.Group(); foot.position.y=-.43; knee.add(foot); M(new THREE.BoxGeometry(.15,.09,.3),shoe,0,-.02,-.06,foot); return {thigh,knee,foot}; };
  const arm=(x)=>{ const sh=new THREE.Group(); sh.position.set(x,.62,0); spine.add(sh); M(new THREE.SphereGeometry(.08,12,10),A?suit:shirtB,0,0,0,sh); M(cap(.07,.32),A?suit:shirtB,0,-.17,0,sh); const el=new THREE.Group(); el.position.y=-.32; sh.add(el);
    M(cap(.062,.28),A?suit:shirtB,0,-.14,0,el); M(new THREE.CylinderGeometry(.065,.065,.04,12),shirt,0,-.29,0,el); const hand=new THREE.Group(); hand.position.y=-.33; el.add(hand); M(new THREE.SphereGeometry(.065,12,10),claw,0,-.02,0,hand);
    for(const k of [-1,0,1]) M(new THREE.ConeGeometry(.016,.07,6),beakT,k*.028,-.08,-.03,hand,Math.PI+.3); return {sh,el,hand}; };
  const L=leg(-.12), Rg=leg(.12), LA=arm(-.31), RA=arm(.31);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.34,24),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.22,depthWrite:false})); shadow.rotation.x=-Math.PI/2; shadow.position.y=.012; root.add(shadow);
  const st=QZ.st.pos||QZD().start[QZ.role]; root.position.set(st[0],qzGround(st[0],st[1]),st[1]); root.rotation.y=st[2];
  Q3.av={root,hips,spine,neck,head,eyes,L,R:Rg,LA,RA,shadow,phase:0,speed:0,dir:1,vy:0,air:false,land:0,reach:0,blink:0,vel:new THREE.Vector2()}; Q3.yaw=st[2];
}
function qzAnimAv(dt,now,moveAmt,run,back,strafe){
  const a=Q3.av, sp=a.speed, cyc=run?11.5:back?7:8.5; a.phase+=dt*cyc*Math.max(.001,sp)*(back?-1:1);
  const s=Math.sin(a.phase), c=Math.cos(a.phase), amp=(run?.95:.55)*sp, air=a.air;
  const legSw=air?0:s*amp, lift=k=>Math.max(0,Math.sin(a.phase+k))*(run?1.1:.75)*sp;
  a.L.thigh.rotation.x=air?-.6:legSw; a.R.thigh.rotation.x=air?-.15:-legSw;
  a.L.knee.rotation.x=air?1.1:lift(Math.PI)+.05; a.R.knee.rotation.x=air?.4:lift(0)+.05;
  a.L.foot.rotation.x=-a.L.thigh.rotation.x*.35; a.R.foot.rotation.x=-a.R.thigh.rotation.x*.35;
  const armSw=air?0:-s*amp*.9; a.LA.sh.rotation.x=air?-2.4:armSw; a.RA.sh.rotation.x=air?-2.4:-armSw;
  a.LA.sh.rotation.z=air?-.3:.12; a.RA.sh.rotation.z=air?.3:-.12; a.LA.el.rotation.x=-(.25+sp*(run?.9:.4)); a.RA.el.rotation.x=-(.25+sp*(run?.9:.4));
  if(a.reach>0){ a.RA.sh.rotation.x=-1.25*a.reach; a.RA.el.rotation.x=-.2; }
  const bob=air?0:Math.abs(c)*(run?.07:.04)*sp, idle=1-sp;
  a.hips.position.y=.92+bob-a.land*.12+Math.sin(now/650)*.006*idle; a.hips.rotation.y=s*.12*sp; a.spine.rotation.y=-s*.18*sp;
  const lean=back?.05:-(run?.22:.1)*sp; a.spine.rotation.x+=(lean-a.spine.rotation.x)*Math.min(1,dt*8); a.spine.rotation.z+=((strafe||0)*-.08-a.spine.rotation.z)*Math.min(1,dt*8);
  a.head.rotation.y=Math.sin(now/1900)*.4*idle; a.head.rotation.x=-a.spine.rotation.x*.6+Math.sin(now/2600)*.05*idle; a.spine.scale.y=1+Math.sin(now/700)*.01*idle;
  a.blink-=dt; const bl=a.blink<.12&&a.blink>0; if(a.blink<0) a.blink=2.5+Math.random()*3; a.eyes.forEach(e=>e.scale.y=bl?.95:.35);
  if(Q3.tassel) Q3.tassel.rotation.z=Math.sin(now/220)*.25*sp+Math.sin(now/900)*.08;
  a.land=Math.max(0,a.land-dt*4); a.reach=Math.max(0,a.reach-dt*1.6);
}
function qzDialTex(i,sym){ const m=Q3.dials[i]; const t=qzTex(128,128,(c,W,H)=>{ c.fillStyle='#E7C3A2'; c.fillRect(0,0,W,H); qzGlyph(c,'sym',sym,W/2,H/2,92,'#3A1208'); }); const mats=[qzMat({color:'#C9A282'}),qzMat({map:t}),qzMat({color:'#C9A282'})]; if(Array.isArray(m.material)) m.material.forEach(x=>{ if(x.map) x.map.dispose(); }); m.material=mats; }
function qzApplyA(init){ const st=QZ.st; Q3.levers.forEach((g,i)=>{ qzTween(g.rotation,'z',-.5+st.lev[i]*.25,init); });
  qzTween(Q3.slab.position,'x',st.done.includes('lev')?1.7:0,init); const ch=st.done.includes('chest'); qzTween(Q3.lid.rotation,'x',ch?-1.9:0,init); Q3.chestGlow.intensity=ch?2:0; }
function qzApplyB(init){ const st=QZ.st; st.gate.forEach((s,i)=>qzDialTex(i,s)); qzTween(Q3.door.position,'y',st.done.includes('gate')?4.4:1.5,init);
  Q3.ringsG.forEach((g,i)=>qzTween(g.rotation,'z',st.ring[i]*Math.PI/3,init)); Q3.codeP.visible=st.done.includes('rings'); qzTween(Q3.fdoor.position,'x',st.done.includes('door')?-1.9:0,init); }
function qzTween(obj,key,to,instant){ if(instant||RM){ obj[key]=to; return; } const from=obj[key], t0=performance.now(), D=1100;
  (function f(){ const k=Math.min(1,(performance.now()-t0)/D), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; obj[key]=from+(to-from)*e; if(k<1) requestAnimationFrame(f); })(); }
function qzResize(){ if(!Q3) return; const c=$('qzCanvas'), w=c.clientWidth, h=c.clientHeight; if(!w||!h) return; Q3.R.setSize(w,h,false); Q3.cam.aspect=w/h; Q3.cam.updateProjectionMatrix(); }
addEventListener('resize',qzResize);
/* ---- controls ---- */
const QZ_KEYS={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',ShiftLeft:'run',ShiftRight:'run'};
addEventListener('keydown',e=>{ if(view!=='qplay'||!Q3) return; if(e.target.closest&&e.target.closest('input,textarea')) return; const k=QZ_KEYS[e.code]; if(k){ Q3.keys[k]=true; e.preventDefault(); }
  if(e.code==='Space'&&!Q3.focus){ e.preventDefault(); qzJump(); }
  if((e.code==='KeyE'||e.code==='KeyF'||e.code==='Enter')&&!Q3.focus&&Q3.near){ e.preventDefault(); qzInteract(Q3.near); }
  if(e.code==='KeyH'){ e.preventDefault(); qzHint(); } if(e.code==='KeyT'&&!Q3.focus){ e.preventDefault(); qzSwitchRole(); } if(e.code==='KeyQ'){ e.preventDefault(); const l=$('qzListWrap'); l.hidden=!l.hidden; } });
addEventListener('keyup',e=>{ if(!Q3) return; const k=QZ_KEYS[e.code]; if(k) Q3.keys[k]=false; });
function qzJump(){ const a=Q3&&Q3.av; if(!a||a.air||Q3.focus) return; a.vy=4.6; a.air=true; sfx('swoosh'); }
function qzBindControls(){
  const cv=$('qzCanvas'); let down=null, moved=0;
  const locked=()=>document.pointerLockElement===cv;
  document.addEventListener('pointerlockchange',()=>{ if(!Q3) return; const on=locked(); $('qzCross').hidden=true; $('qzLockHint').hidden=on||!!Q3.focus||Q3.lockFail||QZ_LOW; });
  document.addEventListener('pointerlockerror',()=>{ if(!Q3) return; Q3.lockFail=true; $('qzLockHint').hidden=true; qzToast('حرّك الماوس فوق الشاشة لتلف الكاميرا.'); });
  cv.onpointerdown=e=>{ if(e.pointerType==='mouse') return; down={x:e.clientX,y:e.clientY,yaw:Q3.yaw,pitch:Q3.pitch}; moved=0; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove=e=>{
    if(e.pointerType==='mouse'){ if(Q3.focus) return; if(locked()||Q3.lockFail){ Q3.yaw-=e.movementX*.0028; Q3.pitch=Math.max(-.15,Math.min(1,Q3.pitch+e.movementY*.0022)); } if(!locked()){ const id=qzRay(e); cv.style.cursor=id?'pointer':'default'; } return; }
    if(!down) return; const dx=e.clientX-down.x, dy=e.clientY-down.y; moved=Math.max(moved,Math.abs(dx)+Math.abs(dy)); if(Q3.focus) return;
    Q3.yaw=down.yaw-dx*.006; Q3.pitch=Math.max(-.15,Math.min(1,down.pitch+dy*.004)); };
  cv.onpointerup=e=>{
    if(e.pointerType==='mouse'){ if(Q3.focus) return; if(locked()){ qzPickAt(0,0); return; } if(Q3.lockFail){ qzPick(e); return; }
      try{ const r=cv.requestPointerLock(); if(r&&r.catch) r.catch(()=>{ Q3.lockFail=true; $('qzLockHint').hidden=true; }); }catch(err){ Q3.lockFail=true; $('qzLockHint').hidden=true; } return; }
    const was=down; down=null; if(was&&moved<8) qzPick(e); };
  cv.onwheel=e=>{ e.preventDefault(); if(Q3.focus) return; Q3.dist=Math.max(2.2,Math.min(Q3.distMax||6.5,Q3.dist+e.deltaY*.004)); };
  const pad=$('qzJoy'), knob=pad.querySelector('i'); let jid=null;
  const set=e=>{ const r=pad.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2; let x=(e.clientX-cx)/(r.width/2), y=(e.clientY-cy)/(r.height/2); const l=Math.hypot(x,y); if(l>1){x/=l;y/=l;} Q3.joy={x,y}; knob.style.transform=`translate(${x*36}px,${y*36}px)`; };
  pad.onpointerdown=e=>{ jid=e.pointerId; pad.setPointerCapture(jid); set(e); e.stopPropagation(); };
  pad.onpointermove=e=>{ if(e.pointerId===jid) set(e); };
  pad.onpointerup=pad.onpointercancel=e=>{ if(e.pointerId!==jid) return; jid=null; Q3.joy={x:0,y:0}; knob.style.transform=''; };
  $('qzAct').onclick=()=>{ if(Q3.near&&!Q3.focus) qzInteract(Q3.near); }; $('qzJump').onclick=qzJump;
  $('qzLockHint').onclick=()=>{ try{ cv.requestPointerLock(); }catch(err){ Q3.lockFail=true; } };
  $('qzLockHint').hidden=QZ_LOW;
}
function qzRay(e){ const r=$('qzCanvas').getBoundingClientRect(); return qzRayN(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1); }
function qzRayN(nx,ny){ const rc=new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx,ny),Q3.cam); const h=rc.intersectObjects(Q3.hot.filter(m=>m.visible),false)[0]; return h&&h.object.userData.hot; }
function qzAvail(id){ if(id==='story') return true; const steps=QZD().steps[QZ.role], cur=qzStep(); const i=steps.indexOf(id), ci=cur?steps.indexOf(cur):99; return i<=ci; }
function qzDistTo(id){ const o=Q3.objs[id]; if(!o) return 99; const p=Q3.av.root.position; return Math.hypot(p.x-o.stand[0],p.z-o.stand[1]); }
function qzTry(id){ if(!id){ if(Q3.near) qzInteract(Q3.near); return; } if(!qzAvail(id)){ sfx('toggleOff'); qzToast('لسا مسكّر… خلّص المهمة الحالية أول.'); return; }
  if(qzDistTo(id)>2.3){ sfx('toggleOff'); qzToast('اقترب أكثر من '+QZD().names[id]+'.'); return; } qzInteract(id); }
function qzPick(e){ if(Q3.focus) return; qzTry(qzRay(e)); }
function qzPickAt(nx,ny){ if(Q3.focus) return; qzTry(qzRayN(nx,ny)); }
function qzInteract(id){ if(!qzAvail(id)){ sfx('toggleOff'); qzToast('لسا مسكّر… خلّص المهمة الحالية أول.'); return; }
  const o=Q3.objs[id], p=Q3.av.root.position, tgt=new THREE.Vector3(); o.mesh.getWorldPosition(tgt); Q3.av.root.rotation.y=Math.atan2(p.x-tgt.x,p.z-tgt.z); Q3.av.reach=1; setTimeout(()=>qzFocus(id),RM?0:260); }
function qzCollide(x,z){ const r=.3; if(!Q3.walk.some(([a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d)) return false;
  for(const o of Q3.obst){ if(o.c){ if(Math.hypot(x-o.c[0],z-o.c[1])<o.r+r) return false; } else { const [a,b,c,d]=o.b; if(x>a-r&&x<b+r&&z>c-r&&z<d+r) return false; } } return true; }
const _v1=()=>new THREE.Vector3();
function qzFollowCam(dt,snap){ const av=Q3.av.root.position, y=Q3.yaw, p=Q3.pitch;
  const tgt=new THREE.Vector3(av.x,av.y+1.7,av.z), dir=new THREE.Vector3(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p)), side=new THREE.Vector3(Math.cos(y),0,-Math.sin(y));
  const pk=Q3.cam.aspect<1?1+(1-Q3.cam.aspect)*.8:1, D0=Q3.dist*pk; let want=D0; for(const off of [0,.25,-.25]){ const o=tgt.clone().add(side.clone().multiplyScalar(off)); const h=new THREE.Raycaster(o,dir,0,D0).intersectObjects(Q3.walls,false)[0]; if(h) want=Math.min(want,h.distance-.3); }
  want=Math.max(.9,want); Q3.curDist+=(want-Q3.curDist)*Math.min(1,dt*(want<Q3.curDist?18:4)); if(!Q3.focus&&Q3.av) Q3.av.root.visible=Q3.curDist>1.05;
  const pos=tgt.clone().add(dir.multiplyScalar(Q3.curDist)).add(side.multiplyScalar(.35)); pos.y=Math.max(.5,Math.min(pos.y,Q3.camYMax||4.8)); if(Q3.camBox){ const B=Q3.camBox; pos.x=Math.max(B[0],Math.min(B[1],pos.x)); pos.z=Math.max(B[2],Math.min(B[3],pos.z)); }
  if(snap) Q3.cam.position.copy(pos); else Q3.cam.position.lerp(pos,Math.min(1,dt*12));
  const look=tgt.clone().add(side.clone().multiplyScalar(.7)); look.y+=.05; Q3.cam.lookAt(look); }
function qzFocus(id){ const o=Q3.objs[id]; if(!o) return; sfx('select'); if(document.pointerLockElement) document.exitPointerLock(); $('qzLockHint').hidden=true; Q3.focus=id; Q3.keys={}; Q3.joy={x:0,y:0};
  const tgt=new THREE.Vector3(); o.mesh.getWorldPosition(tgt); if(id==='jars') tgt.y+=.5;
  const k0=Q3.cam.aspect<1?Math.min(2,1/Q3.cam.aspect):1, from=Q3.cam.position.clone(), fromLook=new THREE.Vector3(Q3.av.root.position.x,1.45,Q3.av.root.position.z), to=tgt.clone().add(o.lookFrom.clone().sub(tgt).multiplyScalar(k0)), t0=performance.now(), D=RM?1:800;
  Q3.lookAt=fromLook.clone(); (function f(){ if(!Q3||Q3.focus!==id||!Q3.lookAt) return; const k=Math.min(1,(performance.now()-t0)/D), e2=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; Q3.cam.position.lerpVectors(from,to,e2); Q3.lookAt.lerpVectors(fromLook,tgt,e2); if(k<.6) Q3.av.root.visible=true; else Q3.av.root.visible=false; if(k<1&&Q3.focus) requestAnimationFrame(f); })();
  $('qzPrompt').hidden=true; $('qzAct').hidden=true; qzOpenPanel(id); }
function qzUnfocus(){ if(!Q3||!Q3.focus) return; Q3.focus=null; Q3.lookAt=null; Q3.av.root.visible=true; $('qzPanel').hidden=true; sfx('back'); if(!QZ_LOW&&!Q3.lockFail) $('qzLockHint').hidden=false; }
function qzLoop(){ if(!Q3) return; Q3.raf=requestAnimationFrame(qzLoop); const now=performance.now(), dt=Math.min(.05,(now-Q3.last)/1000); Q3.last=now; if(view!=='qplay'||document.hidden) return;
  Q3.fires.forEach(f=>{ const k=.82+Math.sin(now/80+f.ph)*.1+Math.sin(now/31+f.ph*2)*.07; if(f.li) f.li.intensity=(f.base||(f.base=f.li.intensity))*k; f.fl.scale.set(1-.1*(k-.8),k,1-.1*(k-.8)); });
  const sp=Q3.sparks; if(sp) for(let i=0;i<sp.life.length;i++){ sp.life[i]-=dt; if(sp.life[i]<=0){ const f=Q3.fires[i%Q3.fires.length], wp=f.spk?f.spk.clone():new THREE.Vector3(0,.6,.34); f.g.localToWorld(wp); sp.arr[i*3]=wp.x; sp.arr[i*3+1]=wp.y; sp.arr[i*3+2]=wp.z; sp.vel[i*3]=(Math.random()-.5)*.3; sp.vel[i*3+1]=.6+Math.random()*.8; sp.vel[i*3+2]=(Math.random()-.5)*.3; sp.life[i]=.6+Math.random()*1.2; }
    else { sp.arr[i*3]+=sp.vel[i*3]*dt; sp.arr[i*3+1]+=sp.vel[i*3+1]*dt; sp.arr[i*3+2]+=sp.vel[i*3+2]*dt; } } if(sp) sp.geo.attributes.position.needsUpdate=true;
  if(Q3.dustP){ Q3.dustP.rotation.y+=dt*.02; Q3.dustP.position.y=Math.sin(now/4000)*.15; }
  if(Q3.tick) Q3.tick(dt,now);
  const cur=qzStep(); Q3.hot.forEach(m=>{ const mats=Array.isArray(m.material)?m.material:[m.material]; const on=m.userData.hot===cur&&!Q3.focus; mats.forEach(mt=>{ if(!mt.emissive) return; mt.emissive.set(on?'#FF9A3C':'#000000'); mt.emissiveIntensity=on?.12+.1*Math.sin(now/260):0; }); });
  const co=cur&&Q3.objs[QZD().beamFor?QZD().beamFor(cur):cur]; Q3.beam.visible=Q3.beamRing.visible=!!co&&!Q3.focus; if(co){ const gy=qzGround(co.stand[0],co.stand[1]); Q3.beam.position.set(co.stand[0],3+gy,co.stand[1]); Q3.beamRing.position.set(co.stand[0],gy+.02,co.stand[1]); Q3.beam.material.opacity=.09+.06*Math.sin(now/300); Q3.beamRing.scale.setScalar(1+.12*Math.sin(now/250)); }
  const a=Q3.av, root=a.root;
  if(!Q3.focus){
    const k=Q3.keys, joyL=Math.hypot(Q3.joy.x,Q3.joy.y), joy=joyL>.08; let fx=(k.r?1:0)-(k.l?1:0)+Q3.joy.x, fz=(k.b?1:0)-(k.f?1:0)+Q3.joy.y; const l=Math.min(1,Math.hypot(fx,fz));
    const run=(k.run&&!joy)||(joy&&joyL>.92), back=!joy&&fz>.1&&Math.abs(fx)<.5;
    const maxSp=back?1.9:run?5.4:2.9, target=new THREE.Vector2(0,0);
    if(l>.08){ const n=Math.hypot(fx,fz); fx/=n; fz/=n; const y=Q3.yaw; target.set((fx*Math.cos(y)+fz*Math.sin(y)),(-fx*Math.sin(y)+fz*Math.cos(y))).multiplyScalar(maxSp*l); }
    const acc=a.air?3:(l>.08?11:14); a.vel.x+=(target.x-a.vel.x)*Math.min(1,dt*acc); a.vel.y+=(target.y-a.vel.y)*Math.min(1,dt*acc);
    const wx=a.vel.x*dt, wz=a.vel.y*dt, p=root.position, g0=qzGround(p.x,p.z);
    const canStep=(nx,nz)=>qzCollide(nx,nz)&&(qzGround(nx,nz)-p.y<=.25||a.air&&qzGround(nx,nz)<=p.y+.05);
    if(canStep(p.x+wx,p.z)) p.x+=wx; else a.vel.x*=.2; if(canStep(p.x,p.z+wz)) p.z+=wz; else a.vel.y*=.2;
    const gnd=qzGround(p.x,p.z);
    if(a.air){ a.vy-=13*dt; p.y+=a.vy*dt; if(p.y<=gnd){ p.y=gnd; a.air=false; a.land=Math.min(1,Math.abs(a.vy)/6); a.vy=0; sfx('tek'); } }
    else { if(p.y>gnd+.02){ a.air=true; a.vy=0; } else p.y+=(gnd-p.y)*Math.min(1,dt*14); }
    const spd=Math.hypot(a.vel.x,a.vel.y); a.speed=Math.min(1,spd/2.9); a.shadow.position.y=gnd-p.y+.012; a.shadow.scale.setScalar(1-Math.min(.5,(p.y-gnd)*.6));
    if(spd>.15){ const face=joy?Math.atan2(a.vel.x,a.vel.y)+Math.PI:Q3.yaw+(back?0:0); let d2=face-root.rotation.y; d2=Math.atan2(Math.sin(d2),Math.cos(d2)); root.rotation.y+=d2*Math.min(1,dt*(joy?10:12)); }
    qzAnimAv(dt,now,l,run&&spd>3.2,back,joy?0:fx);
    if(!a.air&&spd>.4){ Q3.stepT-=dt*spd; if(Q3.stepT<=0){ Q3.stepT=run?.62:.75; if(prefs.snd.qz){ const c=actx(); if(c&&AC.state==='running'){ tek(c.currentTime,.035); } } } }
    const fb=Q3.cam.aspect<1?70:60, fovT=run&&spd>3.5?fb+8:fb; Q3.cam.fov+=(fovT-Q3.cam.fov)*Math.min(1,dt*4); Q3.cam.updateProjectionMatrix();
    qzFollowCam(dt,!Q3.started); Q3.started=true;
    let near=null, best=2.3; for(const id of Object.keys(Q3.objs)){ if(!qzAvail(id)) continue; if(QZD().skipNear&&QZD().skipNear(id)) continue; const dd=qzDistTo(id); if(dd<best){ best=dd; near=id; } }
    if(document.pointerLockElement&&now-(Q3.aimAt||0)>120){ Q3.aimAt=now; const id=qzRayN(0,0); $('qzCross').hidden=!(id&&qzAvail(id)); }
    Q3.near=near; $('qzPrompt').hidden=!near; $('qzAct').hidden=!near; if(near) $('qzPromptT').textContent=QZD().names[near];
    if(now-(Q3.savedAt||0)>2000){ Q3.savedAt=now; QZ.st.pos=[+p.x.toFixed(2),+p.z.toFixed(2),+root.rotation.y.toFixed(2)]; qzSave(); }
  } else { qzAnimAv(dt,now,0,false,false,0); if(Q3.lookAt) Q3.cam.lookAt(Q3.lookAt); }
  Q3.R.render(Q3.S,Q3.cam); }
/* ---- HUD + panels ---- */
function qzToast(t){ const el=$('qzToast'); el.textContent=t; el.hidden=false; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); clearTimeout(el._t); el._t=setTimeout(()=>el.hidden=true,2600); }
let qzClock=0;
function qzHud(){ const D=QZD(), steps=D.steps[QZ.role], cur=qzStep();
  $('qzRole').textContent=D.roles[QZ.role].n; $('qzStageN').textContent=D.n; $('qzSwapN').textContent=D.roles[QZ.role==='a'?'b':'a'].n; $('qzCodeLbl').textContent=qzFmt(QZ.code);
  $('qzList').innerHTML=steps.map((s,i)=>`<li class="${QZ.st.done.includes(s)?'ok':s===cur?'cur':''}"><i>${QZ.st.done.includes(s)?'✓':i+1}</i>${D.obj[QZ.role][s]}</li>`).join('');
  $('qzObj').textContent=cur?D.obj[QZ.role][cur]:'خلصت مهامك! 🎉'; $('qzHintN').textContent=QZ.st.hints; }
function qzTime(){ const s=Math.floor((Date.now()-QZ.st.t0)/1000); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; }
function qzStart(){
  $('qzLoading').textContent=QZD().loading||'عم نحضّر المكان…'; $('qzLoading').hidden=false; $('qzPanel').hidden=true; $('qzWin').hidden=true; qzHud();
  clearInterval(qzClock); qzClock=setInterval(()=>{ if(view==='qplay') $('qzClock').textContent=qzTime(); },1000); $('qzClock').textContent=qzTime();
  qzLoad3D().then(()=>{ if(Q3){ cancelAnimationFrame(Q3.raf); Q3.R.dispose(); Q3=null; } qzBuild(); $('qzLoading').hidden=true; qzToast(matchMedia('(pointer:coarse)').matches?'امشِ بالعصا (دفعة كاملة = ركض)، واسحب بإصبعك لتلف.':'اكبس عالشاشة وحرّك الماوس لتلف. W A S D للمشي، Shift للركض، Space للنط.'); if(!qzStep()) qzWin(); })
    .catch(()=>{ $('qzLoading').textContent='ما قدرنا نحمّل محرك الثلاثي الأبعاد. تأكد من النت وارجع جرّب.'; });
}
function qzHint(){ const cur=qzStep(); if(!cur) return; const h=QZD().hints(cur), t=Math.min(QZ.st.hintTier,2); QZ.st.hints++; QZ.st.hintTier=Math.min(t+1,2); qzSave(); qzHud(); sfx('select');
  $('qzHintBox').innerHTML=`<b>تلميح ${t+1} من 3</b><p>${esc(h[t])}</p>${t<2?'<small>اكبس كمان مرة لتلميح أوضح.</small>':''}`; $('qzHintBox').hidden=false; clearTimeout($('qzHintBox')._t); $('qzHintBox')._t=setTimeout(()=>$('qzHintBox').hidden=true,9000); }
function qzPanel(title,body,onMount){ const p=$('qzPanel'); p.innerHTML=`<div class="qzPHead"><b>${title}</b><button type="button" class="topIc backIc" id="qzPBack" aria-label="رجوع" title="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>${body}`; p.hidden=false; $('qzPBack').onclick=qzUnfocus; onMount&&onMount(p); }
const qzSym=(i,cls)=>`<img class="${cls||''}" src="${qzIcon('sym',i,'#3A1208')}" alt="${QZ_SYMS[i]}">`;
function qzOpenPanel(id){ if(id==='story'){ qzPanel(QZD().storyTitle||'الحكاية',`<div class="qzStory">${QZD().story(QZ.role)}</div>`); return; } QZD().panel(id); }
function qzPetraPanel(id){ const d=QZ.deal, st=QZ.st;
  if(id==='ins'){ qzPanel('جدار النقوش',`<p class="note">هاي الرموز محفورة بالترتيب (من اليمين لليسار). زميلك ما بيشوفها، اوصفها إله.</p><div class="qzSyms">${d.syms.map((s,i)=>`<figure>${qzSym(s)}<figcaption>${i+1}. ${QZ_SYMS[s]}</figcaption></figure>`).join('')}</div>`); qzDone('ins'); }
  if(id==='gate'){ const solved=st.done.includes('gate');
    qzPanel('بوابة الرموز',`<p class="note">${solved?'البوابة انفتحت ✓':'دوّر كل قرص للرمز الصح. الترتيب من اليمين لليسار.'}</p><div class="qzSyms dials">${st.gate.map((s,i)=>`<figure><button type="button" class="qzDial" data-i="${i}" ${solved?'disabled':''}>${qzSym(s)}</button><figcaption>${i+1}. <span>${QZ_SYMS[s]}</span></figcaption></figure>`).join('')}</div>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">جرّب البوابة</button></div>'}`,p=>{
      p.querySelectorAll('.qzDial').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; st.gate[i]=(st.gate[i]+1)%8; b.innerHTML=qzSym(st.gate[i]); b.parentNode.querySelector('span').textContent=QZ_SYMS[st.gate[i]]; qzDialTex(i,st.gate[i]); sfx('click'); qzSave(); });
      const t=$('qzTry'); if(t) t.onclick=()=>{ if(st.gate.every((s,i)=>s===d.syms[i])){ sfx('unlock'); qzDone('gate'); qzApplyB(); qzToast('البوابة انفتحت! شوف شو وراها.'); qzUnfocus(); } else { st.tries++; qzSave(); sfx('error'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); qzToast('مش هيك… اسأل زميلك كمان مرة.'); } }; }); }
  if(id==='jars'){ qzPanel('الجرار',`<p class="note">عدّ الخطوط البيضا على كل جرة، واحكي لزميلك اللون والعدد.</p><div class="qzJars">${d.jarOrder.map(ci=>`<div class="qzJar" style="--jc:${QZ_COLORS[ci].c}">${'<i></i>'.repeat(d.jars[ci])}<b>${QZ_COLORS[ci].n.replace('ال','')}</b></div>`).join('')}</div>`); qzDone('jars'); }
  if(id==='lev'){ const solved=st.done.includes('lev');
    qzPanel('الرافعات',`<p class="note">${solved?'الرافعات مظبوطة ✓ انفتحت بلاطة بالأرض.':'ظبّط كل رافعة على رقم من 1 لـ 4، حسب الجرار اللي بيوصفها زميلك.'}</p><div class="qzLevers">${QZ_COLORS.map((c,i)=>`<div class="qzLev" style="--lc:${c.c}"><b>${c.n.replace('ال','')}</b><div class="seg">${[1,2,3,4].map(v=>`<button type="button" data-i="${i}" data-v="${v}" aria-pressed="${st.lev[i]===v}" ${solved?'disabled':''}>${v}</button>`).join('')}</div></div>`).join('')}</div>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">اسحب الرافعات</button></div>'}`,p=>{
      p.querySelectorAll('.qzLev button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; st.lev[i]=+b.dataset.v; b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); qzApplyA(); sfx('tick'); qzSave(); });
      const t=$('qzTry'); if(t) t.onclick=()=>{ if(st.lev.every((v,i)=>v===d.jars[i])){ sfx('unlock'); qzDone('lev'); qzApplyA(); qzToast('سمعت صوت حجر بيتحرّك… تطلّع عالأرض!'); qzUnfocus(); } else { st.tries++; qzSave(); sfx('error'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); qzToast('ولا شي صار… في رافعة غلط.'); } }; }); }
  if(id==='tile'){ qzPanel('لوحة الحلقات',`<p class="note">اللوحة بتوريك أي شكل لازم يوقف فوق بكل حلقة. اوصفها لزميلك.</p><div class="qzRingsInfo">${QZ_RING_N.map((n,i)=>`<div><b>الحلقة ${n}</b><img src="${qzIcon('shape',d.rings[i],['#B03A2E','#1F6E9C','#2A7F46'][i])}" alt=""><span>${QZ_SHAPES[d.rings[i]]}</span></div>`).join('')}</div>`); qzDone('tile'); }
  if(id==='rings'){ const solved=st.done.includes('rings');
    qzPanel('الحلقات الحجرية',`<p class="note">${solved?'الحلقات مظبوطة ✓ انحفر رقم تحتها.':'دوّر كل حلقة لحد ما الشكل الصح يوقف فوق تحت السهم الذهبي.'}</p><div class="qzRingsInfo">${QZ_RING_N.map((n,i)=>`<div><b>الحلقة ${n}</b><img src="${qzIcon('shape',st.ring[i],['#B03A2E','#1F6E9C','#2A7F46'][i])}" alt=""><span>${QZ_SHAPES[st.ring[i]]}</span><div class="row center"><button type="button" class="btn" data-i="${i}" data-d="1" ${solved?'disabled':''} aria-label="دوّر لليمين">↻</button><button type="button" class="btn" data-i="${i}" data-d="-1" ${solved?'disabled':''} aria-label="دوّر لليسار">↺</button></div></div>`).join('')}</div>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">ثبّت الحلقات</button></div>'}`,p=>{
      p.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; st.ring[i]=(st.ring[i]+(+b.dataset.d)+6)%6; qzApplyB(); sfx('move'); qzSave(); const box=b.closest('div.row').parentNode; box.querySelector('img').src=qzIcon('shape',st.ring[i],['#B03A2E','#1F6E9C','#2A7F46'][i]); box.querySelector('span').textContent=QZ_SHAPES[st.ring[i]]; });
      const t=$('qzTry'); if(t) t.onclick=()=>{ if(st.ring.every((v,i)=>v===d.rings[i])){ sfx('unlock'); qzDone('rings'); qzApplyB(); qzToast('انحفر رقم تحت الحلقات!'); qzUnfocus(); } else { st.tries++; qzSave(); sfx('error'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); qzToast('الحلقات رجعت تدور… في وحدة غلط.'); } }; }); }
  if(id==='code'){ qzPanel('الرقم المحفور',`<p class="note">اقرأ الرقم لزميلك بالترتيب.</p><div class="qzDigits" dir="ltr">${d.digits.map(x=>`<b>${x}</b>`).join('')}</div>`); qzDone('code'); }
  if(id==='chest'){ const solved=st.done.includes('chest');
    if(solved){ qzPanel('صندوق الكنز',`<div class="qzWord"><small>جوّا الصندوق آخر قطعة من مفتاح الزمان، وعليها كلمة محفورة:</small><b>${QZ_WORDS[d.word]}</b><p class="note">احكي الكلمة لزميلك عشان يفتح الباب الأخير.</p></div>`); qzDone('word'); if(!qzStep()) setTimeout(qzWin,1400); return; }
    qzPanel('صندوق الكنز',`<p class="note">قفل بـ 4 أرقام. زميلك رح يقرألك الرقم.</p><div class="qzPad"><div class="qzDigits in" dir="ltr" id="qzPadV"><b>_</b><b>_</b><b>_</b><b>_</b></div><div class="qzKeys" dir="ltr">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button type="button" class="btn" data-k="${k}">${k}</button>`).join('')}</div></div>`,p=>{
      let v=''; const paint=()=>{ $('qzPadV').innerHTML=[0,1,2,3].map(i=>`<b>${v[i]??'_'}</b>`).join(''); };
      p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; if(k==='⌫') v=v.slice(0,-1); else if(k==='✓'){ if(v===d.digits.join('')){ sfx('fanfare'); qzDone('chest'); qzApplyA(); qzOpenPanel('chest'); } else { st.tries++; qzSave(); sfx('error'); v=''; paint(); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); } return; } else if(v.length<4) v+=k; sfx('tick'); paint(); }); }); }
  if(id==='door'){ const solved=st.done.includes('door');
    qzPanel('الباب الأخير',solved?'<p class="note">الباب مفتوح ✓</p>':`<p class="note">على الباب 8 كلمات محفورة. اختار كلمة الخلاص اللي بيحكيها زميلك.</p><div class="qzWords">${QZ_WORDS.map((w,i)=>`<button type="button" class="btn big" data-w="${i}">${w}</button>`).join('')}</div>`,p=>{
      p.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{ if(+b.dataset.w===d.word){ sfx('fanfare'); qzDone('door'); qzApplyB(); setTimeout(qzWin,1200); qzUnfocus(); } else { st.tries++; qzSave(); sfx('error'); b.disabled=true; qzToast('الباب ما تحرّك… مش هاي الكلمة.'); } }); }); }
}
function qzOtherDone(){ const o=QZ.role==='a'?'b':'a', st=loadJSON(qzKey(o),null); return !!(st&&QZD().steps[o].every(x=>st.done.includes(x))); }
function qzWin(){ const st=QZ.st, D=QZD(); if(!st.end){ st.end=Date.now(); qzSave(); } const mins=(st.end-st.t0)/60000, stars=st.hints<=2&&mins<=D.par?3:st.hints<=5?2:1;
  const s=Math.floor((st.end-st.t0)/1000), other=qzOtherDone(), nx=QZ_STAGES[QZ_STAGES.findIndex(x=>x.id===QZ.stage)+1];
  $('qzWin').innerHTML=`<div class="ocard"><span class="eyebrow">المرحلة ${D.num} · ${D.n}</span><h2>${D.win[QZ.role]}</h2>
    <div class="qzStars">${[1,2,3].map(i=>`<span class="${i<=stars?'on':''}">★</span>`).join('')}</div>
    <p>الوقت: <b>${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b> · التلميحات: <b>${st.hints}</b> · المحاولات الغلط: <b>${st.tries}</b></p>
    ${D.winNote?`<p class="note">${D.winNote(QZ.role)}</p>`:''}${other?'':`<p class="note">زميلك (${D.roles[QZ.role==='a'?'b':'a'].n}) لسا ما خلّص. إذا عم تلعب الطرفين، بدّل وكمّل.</p>`}
    ${nx?`<p class="note">المرحلة الجاية: ${nx.n}${nx.on?'':' (قريباً)'}.</p>`:''}
    <div class="row center">${other?'':'<button class="btn gold big" id="qzWinSwap">كمّل بالطرف الثاني</button>'}<button class="btn ${other?'gold ':''}big" id="qzAgain">العبوها بكود جديد</button><button class="btn big" id="qzMenuBack">رجوع للقائمة</button></div></div>`;
  $('qzWin').hidden=false; sfx('win'); $('qzAgain').onclick=()=>{ $('qzWin').hidden=true; show('qmenu'); qzMenuReset(); }; $('qzMenuBack').onclick=()=>{ $('qzWin').hidden=true; show('qmenu'); };
  if($('qzWinSwap')) $('qzWinSwap').onclick=()=>{ $('qzWin').hidden=true; qzSwitchRole(); }; }
function qzSwitchRole(){ if(!QZ.code) return; if(Q3&&Q3.focus) qzUnfocus(); if(document.pointerLockElement) document.exitPointerLock();
  if(Q3&&Q3.av){ const p=Q3.av.root.position; QZ.st.pos=[+p.x.toFixed(2),+p.z.toFixed(2),+Q3.av.root.rotation.y.toFixed(2)]; } qzSave();
  QZ.role=QZ.role==='a'?'b':'a'; QZ.st=loadJSON(qzKey(),null)||qzFresh(); qzSave(); sfx('swoosh'); qzStart(); setTimeout(()=>qzToast('صرت '+QZD().roles[QZ.role].n+'. الطرف الثاني محفوظ زي ما تركته.'),900); }
$('qzHintBtn').onclick=qzHint; $('qzSwap').onclick=qzSwitchRole; $('qzListBtn').onclick=()=>{ const l=$('qzListWrap'); l.hidden=!l.hidden; };
$('qzExit').onclick=()=>{ if(Q3&&Q3.focus) qzUnfocus(); show('qmenu'); };
