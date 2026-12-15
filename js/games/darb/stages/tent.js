/* ================= درب القوافل · المرحلة 1: الخيمة العربية ================= */
const TN_DALLAH=['المطباخ','المصفاة','المبهار'], TN_DSIZE=['أكبر وحدة','الوسط','أزغر وحدة'], TN_SLOT=['اليمين','النص','الشمال'];
const TN_WASM=['العصا','الهلال','الحلقة','المطرق','الثلاث','العين','المشعاب','الرّكاب'];
const TN_SADU=['الضرس','العين','المشط','النجمة','الشجرة','السلسلة'];
const TN_DIR=['الشمال','الشرق','الجنوب','الغرب'];
function tnDeal(code){ const r=mulberry32(seedOf('tent:'+code)), sh=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const beats=['د']; while(beats.length<7){ const last=beats[beats.length-1]; beats.push(last==='و'?'د':(r()<.35?'و':'د')); }
  if(beats.filter(b=>b==='و').length<2){ beats.splice(0,7,'د','د','و','د','د','و','د'); }
  return {dallah:sh([0,1,2]), beats, wasm:sh([0,1,2,3,4,5,6,7]).slice(0,4), depth:4+Math.floor(r()*5), steps:3+Math.floor(r()*5), sadu:sh([0,1,2,3,4,5]).slice(0,4)}; }
/* ---- 2D glyphs for the tent (canvas) ---- */
function tnGlyph(c,kind,id,x,y,s,col){ c.save(); c.translate(x,y); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=Math.max(3,s*.1); c.lineCap='round'; c.lineJoin='round'; const r=s/2;
  if(kind==='wasm'){ c.beginPath();
    switch(id){
      case 0: c.moveTo(0,-r*.85); c.lineTo(0,r*.85); break;
      case 1: c.arc(0,0,r*.7,-Math.PI*.8,Math.PI*.8,false); break;
      case 2: c.arc(0,0,r*.62,0,7); break;
      case 3: c.moveTo(-r*.3,-r*.8); c.lineTo(-r*.3,r*.8); c.moveTo(r*.3,-r*.8); c.lineTo(r*.3,r*.8); break;
      case 4: for(const k of [-.5,0,.5]){ c.moveTo(k*r,-r*.6); c.lineTo(k*r,r*.6); } break;
      case 5: c.arc(0,0,r*.65,0,7); c.stroke(); c.beginPath(); c.arc(0,0,r*.16,0,7); c.fill(); c.beginPath(); break;
      case 6: c.moveTo(0,r*.85); c.lineTo(0,-r*.3); c.arc(r*.3,-r*.3,r*.3,Math.PI,0,false); break;
      case 7: c.moveTo(-r*.7,r*.75); c.lineTo(0,-r*.75); c.lineTo(r*.7,r*.75); break;
    } c.stroke(); }
  else { // sadu motifs
    switch(id){
      case 0: c.beginPath(); for(let i=0;i<=6;i++){ c.lineTo(-r*.9+i*r*.3,i%2?-r*.45:r*.45); } c.stroke(); break;
      case 1: c.beginPath(); c.moveTo(0,-r*.85); c.lineTo(r*.6,0); c.lineTo(0,r*.85); c.lineTo(-r*.6,0); c.closePath(); c.stroke(); c.beginPath(); c.arc(0,0,r*.16,0,7); c.fill(); break;
      case 2: c.beginPath(); c.moveTo(-r*.8,-r*.5); c.lineTo(r*.8,-r*.5); for(let i=0;i<5;i++){ const xx=-r*.8+i*r*.4; c.moveTo(xx,-r*.5); c.lineTo(xx,r*.7); } c.stroke(); break;
      case 3: c.beginPath(); for(let i=0;i<16;i++){ const a=-Math.PI/2+i*Math.PI/8, rr=i%2?r*.38:r*.88; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); break;
      case 4: c.beginPath(); c.moveTo(0,r*.9); c.lineTo(0,-r*.9); for(const k of [-.55,-.1,.35]){ c.moveTo(0,k*r); c.lineTo(-r*.55,(k-.35)*r); c.moveTo(0,k*r); c.lineTo(r*.55,(k-.35)*r); } c.stroke(); break;
      case 5: for(const k of [-1,0,1]){ c.beginPath(); c.moveTo(k*r*.6,-r*.3); c.lineTo(k*r*.6+r*.3,0); c.lineTo(k*r*.6,r*.3); c.lineTo(k*r*.6-r*.3,0); c.closePath(); c.fill(); } break;
    } }
  c.restore(); }
function tnIcon(kind,id,col,size){ const k='tn'+kind+id+col+(size||96); if(qzIconCache[k]) return qzIconCache[k]; const cv=document.createElement('canvas'); cv.width=cv.height=size||96; tnGlyph(cv.getContext('2d'),kind,id,cv.width/2,cv.height/2,cv.width*.8,col); return qzIconCache[k]=cv.toDataURL(); }
function tnDallahSvg(i,h){ const sc=[1,.8,.62][i]; return `<svg viewBox="0 0 80 100" style="height:${h||70}px" aria-hidden="true"><g transform="translate(40 96) scale(${sc}) translate(-40 -96)"><path d="M28 96h24l4-8c6-10 4-22-6-28l-2-14h-16l-2 14c-10 6-12 18-6 28z" fill="#D9A441" stroke="#7A5310" stroke-width="2.5"/><path d="M32 46l-2-10h20l-2 10z" fill="#E9BE5B" stroke="#7A5310" stroke-width="2"/><path d="M36 36l4-14 4 14z" fill="#E9BE5B" stroke="#7A5310" stroke-width="2"/><path d="M52 62c10-4 16-14 22-30" fill="none" stroke="#B8862A" stroke-width="5" stroke-linecap="round"/></g></svg>`; }
/* ---- objectives / hints ---- */
const TN_STEPS={a:['dallah','mihbash','sadu','msg','will','pole'],b:['poem','rhythm','camels','well','star','chest']};
const TN_OBJ={a:{dallah:'رتّب الدلال عالنار حسب الشعر اللي بيقرأه زميلك',mihbash:'دق المهباش بنفس إيقاع الجيران',sadu:'اقرأ وسوم الإبل المنسوجة بالقاطع لزميلك',msg:'اقرأ رسالة الشيخ لزميلك',will:'اقرأ وصية الشيخ لزميلك',pole:'افتح خزنة العمود برموز الصندوق'},
  b:{poem:'اقرأ الشعر المحفور عالشداد لزميلك',rhythm:'اسمع إيقاع خيمة الجيران واحكيه لزميلك',camels:'اربط الإبل عالمرابط بترتيب السدو',well:'نزّل الدلو للعمق الصح',star:'لاقي الجدي بالسما وامشِ للكنز',chest:'اوصف رموز صندوق المهر لزميلك'}};
const TN_NAMES={dallah:'دلال القهوة',mihbash:'المهباش',sadu:'قاطع السدو',msg:'رسالة الشيخ',will:'وصية الشيخ',pole:'عمود البيت',poem:'الشداد',rhythm:'طرف المخيّم',camels:'مرابط الإبل',well:'البير',star:'حجر الدليل',chest:'صندوق المهر',story:'لوح الحكاية'};
const tnBeatsTxt=b=>b.map(x=>x==='د'?'دقّة':'وقفة').join('، ');
function tnHints(step){ const d=QZ.deal, ord=d.dallah.map((di,si)=>TN_DALLAH[di]+' '+(si===0?'عاليمين':si===1?'بالنص':'عالشمال')).join('، '), w=d.wasm.map(i=>TN_WASM[i]).join('، '), sd=d.sadu.map(i=>TN_SADU[i]).join('، ');
  return {poem:['الشداد (سرج الجمل) جنب الإبل، ومحفور عليه شعر.','اقرأ الشعر لزميلك: كل دلّة وين مكانها.',ord],
    dallah:['زميلك برّا عنده شعر عن ترتيب الدلال.','المطباخ أكبر دلّة، والمصفاة الوسط، والمبهار أزغر وحدة.',ord],
    rhythm:['روح لطرف المخيّم الغربي، واسمع صوت المهباش من خيمة الجيران.','احكي الإيقاع لزميلك بالترتيب: الدقّات والوقفات.',tnBeatsTxt(d.beats)],
    mihbash:['زميلك برّا رح يسمع إيقاع مهباش الجيران.','دق بنفس الترتيب بالضبط، والوقفة إلها زر لحالها.',tnBeatsTxt(d.beats)],
    sadu:['قاطع السدو منسوج عليه وسوم إبل.','اقرأها لزميلك بالترتيب من اليمين للشمال.',w],
    camels:['زميلك جوّا عنده نسيج فيه ترتيب الوسوم.','كل جمل عليه وسم. اربطهم عالمرابط بالترتيب من اليمين.',w],
    msg:['في رسالة عالمسند اللي ورا.','اقرأ عمق الميّ لزميلك.',`عمق الميّ ${d.depth} باع`],
    well:['زميلك جوّا عنده رسالة فيها عمق الميّ.','على خشبة البير مكتوب: كل عقدتين = باع واحد.',`${d.depth*2} عقدة`],
    will:['وصية الشيخ بالصندوقة الخشب.','اقرأها لزميلك كاملة، وخصوصاً "الجدي ورا ظهرك".',`من البير ${d.steps} خطوات، والجدي ورا الظهر (يعني لجهة الجنوب)`],
    star:['زميلك عنده وصية فيها طريق الكنز.','الجدي آخر نجمة بذيل بنات نعش الزغرى، ودايماً بالشمال. إذا كان ورا ظهرك، إنت ماشي للجنوب.',`الجنوب، ${d.steps} خطوات`],
    chest:['الصندوق بيطلع من الرمل بعد ما تحفر.','اوصف الرموز الأربعة على غطاه لزميلك بالترتيب من اليمين.',sd],
    pole:['زميلك رح يلاقي صندوق عليه رموز سدو.','ظبّط أقراص العمود بنفس الترتيب من اليمين.',sd]}[step]; }
/* ---- 3D world ---- */
function tnSand(c,w,h){ c.fillStyle='#C9A271'; c.fillRect(0,0,w,h); const img=c.getImageData(0,0,w,h), d=img.data;
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=(y*w+x)*4, n=(qzFbm(x/40,y/40)-.5)*40+(Math.sin((x+y*.4)/9+qzNoise(x/30,y/30)*4)*6)+(Math.random()-.5)*12; d[i]+=n; d[i+1]+=n*.9; d[i+2]+=n*.75; } c.putImageData(img,0,0); }
function tnSaduTex(w,h,bands){ return qzTex(w,h,(c,W,H)=>{ const cols=['#8E1B1B','#F0E6D0','#1A1410','#C9762A','#2E4A6A'];
  c.fillStyle='#7A1616'; c.fillRect(0,0,W,H); const n=bands||6, bh=H/n;
  for(let b=0;b<n;b++){ const y0=b*bh; c.fillStyle=cols[b%cols.length]; c.fillRect(0,y0,W,bh*.18); c.fillStyle=cols[(b+2)%cols.length]; c.fillRect(0,y0+bh*.82,W,bh*.18);
    c.fillStyle=cols[(b+1)%cols.length]; for(let x=0;x<W;x+=bh*.7){ c.beginPath(); c.moveTo(x,y0+bh*.5); c.lineTo(x+bh*.35,y0+bh*.22); c.lineTo(x+bh*.7,y0+bh*.5); c.lineTo(x+bh*.35,y0+bh*.78); c.closePath(); c.fill(); } }
  const img=c.getImageData(0,0,W,H), d=img.data; for(let i=0;i<d.length;i+=4){ const n=(Math.random()-.5)*22; d[i]+=n; d[i+1]+=n; d[i+2]+=n; } c.putImageData(img,0,0); }); }
function tnWorld(S){
  Q3.R.toneMappingExposure=1.12; S.background=new THREE.Color('#0A1030'); S.fog=new THREE.FogExp2('#121A3A',.022);
  S.add(new THREE.HemisphereLight('#8A9CE0','#3A2414',.48));
  const moon=new THREE.DirectionalLight('#B9CBFF',1.15); moon.position.set(-14,26,-12); moon.target.position.set(0,0,3); S.add(moon); S.add(moon.target);
  moon.castShadow=true; moon.shadow.mapSize.set(QZ_LOW?1024:2048,QZ_LOW?1024:2048); Object.assign(moon.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70}); moon.shadow.bias=-.0006; moon.shadow.normalBias=.03;
  // sky dome with stars
  const skyT=qzTex(1024,512,(c,W,H)=>{ const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#03061A'); g.addColorStop(.45,'#0B1640'); g.addColorStop(.52,'#27306A'); g.addColorStop(1,'#151A38'); c.fillStyle=g; c.fillRect(0,0,W,H);
    const mw=c.createLinearGradient(0,H*.1,W,H*.45); mw.addColorStop(0,'rgba(255,255,255,0)'); mw.addColorStop(.5,'rgba(190,200,255,.08)'); mw.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=mw; c.fillRect(0,0,W,H*.5);
    for(let i=0;i<1400;i++){ const y=Math.pow(Math.random(),1.6)*H*.5, a=Math.random()*.8+.2; c.fillStyle=`rgba(255,255,${220+Math.random()*35|0},${a})`; c.fillRect(Math.random()*W,y,Math.random()<.06?2:1,Math.random()<.06?2:1); } });
  const sky=new THREE.Mesh(new THREE.SphereGeometry(80,48,24),new THREE.MeshBasicMaterial({map:skyT,side:THREE.BackSide,fog:false})); sky.material.userData.lin=1; S.add(sky);
  const moonM=new THREE.Mesh(new THREE.CircleGeometry(2.2,32),new THREE.MeshBasicMaterial({color:'#FFF6D8',fog:false})); moonM.position.set(-34,40,-30); moonM.lookAt(0,0,0); S.add(moonM);
  // little dipper + polaris in the north (for the eye)
  const starG=new THREE.BufferGeometry(), sp=[]; [[0,30],[3,29],[6,27.5],[8.5,26],[10,24],[13,24.5],[12.5,22]].forEach(([x,y])=>sp.push(x-2,y+4,-70)); starG.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  S.add(new THREE.Points(starG,new THREE.PointsMaterial({color:'#FFFFFF',size:1.6,sizeAttenuation:true,fog:false})));
  // ground + dunes
  const sandT=qzTex(1024,1024,tnSand); sandT.wrapS=sandT.wrapT=THREE.RepeatWrapping; sandT.repeat.set(14,14);
  const bump=qzBump(256,256,14); bump.wrapS=bump.wrapT=THREE.RepeatWrapping; bump.repeat.set(30,30);
  const gG=new THREE.PlaneGeometry(170,170,80,80), gp=gG.attributes.position; for(let i=0;i<gp.count;i++){ const x=gp.getX(i), y=gp.getY(i), dd=Math.hypot(x,y-3); const f=Math.max(0,Math.min(1,(dd-19)/18)); gp.setZ(i,f*(qzFbm(x*.035+3,y*.035)*9+Math.sin(x*.06)*2)); } gG.computeVertexNormals();
  const gr=qzMesh(gG,qzMat({map:sandT,bumpMap:bump,bumpScale:.04,roughness:.95}),0,0,3,null,false); gr.rotation.x=-Math.PI/2;
  // the tent (bayt al-sha'r)
  const hairT=qzTex(512,512,(c,W,H)=>{ c.fillStyle='#1B1612'; c.fillRect(0,0,W,H); for(let x=0;x<W;x+=64){ c.fillStyle='rgba(120,100,80,.18)'; c.fillRect(x,0,3,H); c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(x+30,0,6,H); }
    const img=c.getImageData(0,0,W,H), d=img.data; for(let i=0;i<d.length;i+=4){ const n=(Math.random()-.5)*30; d[i]+=n; d[i+1]+=n; d[i+2]+=n; } c.putImageData(img,0,0); }); hairT.wrapS=hairT.wrapT=THREE.RepeatWrapping; hairT.repeat.set(5,1);
  const hairM=qzMat({map:hairT,roughness:1,side:THREE.DoubleSide});
  const roofG=new THREE.PlaneGeometry(11,6,44,24), rp=roofG.attributes.position;
  for(let i=0;i<rp.count;i++){ const x=rp.getX(i), z=rp.getY(i); const ridge=2.55-Math.abs(z)*.32, sag=Math.pow(Math.abs(Math.sin((x/2.75)*Math.PI/2*2)),1.4)*.0+Math.abs(Math.sin(x/2.75*Math.PI))*.16; rp.setZ(i,ridge-sag*(1-Math.abs(z)/3.2)); }
  roofG.computeVertexNormals(); const roofM=qzMat({map:hairT,roughness:1,side:THREE.DoubleSide,transparent:true}); const roof=new THREE.Mesh(roofG,roofM); Q3.roof=roof; roof.rotation.x=-Math.PI/2; roof.scale.set(1,1,1); roof.position.set(0,0,0); roof.rotation.x=Math.PI/2; roof.scale.z=-1; roof.castShadow=true; roof.receiveShadow=true; S.add(roof); if(QZ.role!=='a') Q3.walls.push(roof);
  const curtain=(w,h,x,y,z,ry)=>{ const m=qzMesh(new THREE.PlaneGeometry(w,h,1,1),hairM,x,y,z,null,true,true); m.rotation.y=ry; Q3.walls.push(m); return m; };
  curtain(11,1.6,0,.8,-2.95,0); curtain(5.9,1.65,-5.5,.82,0,Math.PI/2); curtain(5.9,1.65,5.5,.82,0,-Math.PI/2);
  const pole=qzMat({color:'#6B4A2A',roughness:.8});
  for(const x of [-2.75,0,2.75]){ qzMesh(new THREE.CylinderGeometry(.06,.07,2.55,10),pole,x,1.27,0); Q3.obst.push({c:[x,0],r:.12}); }
  for(const x of [-5.4,-2.75,0,2.75,5.4]) for(const z of [-2.95,2.95]) qzMesh(new THREE.CylinderGeometry(.045,.05,1.7,8),pole,x,.85,z);
  // guy ropes and stakes
  const ropeM=qzMat({color:'#8A7558',roughness:1});
  for(const x of [-5,-2.5,0,2.5,5]) for(const sgn of [-1,1]){ const a=new THREE.Vector3(x,1.68,sgn*2.95), b=new THREE.Vector3(x*1.08,0,sgn*5.4); const mid=a.clone().add(b).multiplyScalar(.5), len=a.distanceTo(b);
    const rope=qzMesh(new THREE.CylinderGeometry(.012,.012,len,5),ropeM,mid.x,mid.y,mid.z,null,false,false); rope.lookAt(b); rope.rotateX(Math.PI/2); qzMesh(new THREE.CylinderGeometry(.03,.02,.3,6),pole,b.x,.1,b.z); }
  // floor rugs (sadu) inside
  const rugT=tnSaduTex(512,1024,8), rug=qzMesh(new THREE.PlaneGeometry(9.4,5.2),qzMat({map:rugT,roughness:1}),0,.012,0,null,false); rug.rotation.x=-Math.PI/2; rug.rotation.z=Math.PI/2;
  // cushions along the back and sides
  const cushT=tnSaduTex(256,256,3), cush=qzMat({map:cushT,roughness:1});
  for(let x=-2.4;x<=4.8;x+=1.2){ const c1=qzMesh(new THREE.BoxGeometry(1.1,.28,.7),cush,x,.14,-2.5); const c2=qzMesh(new THREE.CylinderGeometry(.2,.2,1,14),cush,x,.42,-2.72); c2.rotation.z=Math.PI/2; }
  // front barrier (saddle bags + rolled rugs) so the guest stays in and the herder stays out
  for(let x=-4.6;x<=4.6;x+=.92){ const b=qzMesh(new THREE.CylinderGeometry(.2,.2,.88,12),qzMat({map:tnSaduTex(128,128,2),roughness:1}),x,.2,2.65); b.rotation.z=Math.PI/2; }
  // divider (القاطع) closing the family side
  // hearth (inside) + campfire (outside)
  const fire=(x,z,scale,withLight)=>{ const g=new THREE.Group(); g.position.set(x,0,z); S.add(g); const stoneM=qzMat({color:'#5A4A3E'});
    for(let i=0;i<9;i++){ const a=i/9*Math.PI*2; qzMesh(new THREE.DodecahedronGeometry(.13*scale,0),stoneM,Math.cos(a)*.42*scale,.08*scale,Math.sin(a)*.42*scale,g); }
    for(let i=0;i<4;i++){ const lg=qzMesh(new THREE.CylinderGeometry(.04*scale,.05*scale,.6*scale,6),qzMat({color:'#3A2414'}),0,.07*scale,0,g); lg.rotation.z=Math.PI/2; lg.rotation.y=i*Math.PI/4; }
    const fl=new THREE.Mesh(new THREE.ConeGeometry(.2*scale,.6*scale,12),new THREE.MeshBasicMaterial({color:'#FFA23A',transparent:true,opacity:.95})); fl.position.y=.35*scale; g.add(fl);
    const core=new THREE.Mesh(new THREE.ConeGeometry(.1*scale,.35*scale,10),new THREE.MeshBasicMaterial({color:'#FFF1B0'})); core.position.y=.25*scale; g.add(core);
    const li=new THREE.PointLight('#FF9A3C',withLight,8*scale,2); li.position.y=.7*scale; g.add(li); Q3.fires.push({fl,li,ph:x,g,spk:new THREE.Vector3(0,.5*scale,0)}); return g; };
  fire(0,1.1,1,2.2); fire(3.5,7,1.4,2.8); Q3.obst.push({c:[3.5,7],r:1.0},{c:[0,1.1],r:.45});
  const sparkG=new THREE.BufferGeometry(), N=QZ_LOW?50:110, spA=new Float32Array(N*3); sparkG.setAttribute('position',new THREE.BufferAttribute(spA,3));
  Q3.sparks={geo:sparkG,arr:spA,life:new Float32Array(N),vel:new Float32Array(N*3)};
  const dot=qzTex(64,64,(c)=>{ const g=c.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.4,'rgba(255,255,255,.5)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(0,0,64,64); });
  S.add(new THREE.Points(sparkG,new THREE.PointsMaterial({color:'#FFB760',map:dot,size:.07,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})));
  // hanging lantern
  const lan=new THREE.Group(); lan.position.set(-1.4,1.85,-.6); S.add(lan); qzMesh(new THREE.CylinderGeometry(.09,.11,.22,6),qzMat({color:'#C8A048',metalness:.6,roughness:.4,emissive:'#FFB050',emissiveIntensity:.6}),0,0,0,lan);
  const ll=new THREE.PointLight('#FFC070',1.1,6,2); lan.add(ll);
  // neighbour tent far away
  const nt=new THREE.Group(); nt.position.set(-30,0,26); nt.rotation.y=.5; S.add(nt); const ntr=new THREE.Mesh(new THREE.ConeGeometry(3.4,2.2,4,1,true),hairM); ntr.scale.set(1.6,1,.8); ntr.position.y=1.1; ntr.rotation.y=Math.PI/4; nt.add(ntr);
  const ntl=new THREE.PointLight('#FFB060',1.4,10,2); ntl.position.set(0,.8,2.4); nt.add(ntl); const ntg=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:'#FFD08A'})); ntg.position.set(0,.8,2.4); nt.add(ntg);
  // shrubs
  const shrubM=qzMat({color:'#5E6B3A',roughness:1}); for(const [x,z,s] of [[-13,-6,1.2],[14,-4,1],[-15,13,1.4],[13,14,1.1],[-4,-9,.9],[8,-9,1.3]]){ const sh=qzMesh(new THREE.IcosahedronGeometry(.6*s,0),shrubM,x,.35*s,z); sh.scale.y=.6; }
  Q3.tick=(dt,now)=>{ if(QZ.role==='a'&&Q3.roof){ const m=Q3.roof.material, to=Q3.cam.position.y>1.7&&!Q3.focus?.22:1; m.opacity+=(to-m.opacity)*Math.min(1,dt*6); m.depthWrite=m.opacity>.9; } if(Q3.camels) Q3.camels.forEach((c,i)=>{ c.head.rotation.x=Math.sin(now/1300+i*2)*.12; c.head.rotation.y=Math.sin(now/2100+i)*.25; }); if(Q3.bucket&&Q3.bucket.userData.to!==undefined){ const b=Q3.bucket; b.position.y+=(b.userData.to-b.position.y)*Math.min(1,dt*3); } };
}
/* ---- camels ---- */
function tnCamel(x,z,ry,brand,shade){ const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=ry; Q3.S.add(g); const fur=qzMat({color:shade,roughness:.95}), dark=qzMat({color:'#4A3424'});
  const body=qzMesh(new THREE.SphereGeometry(.62,20,14),fur,0,.52,0,g); body.scale.set(1,.72,1.75);
  qzMesh(new THREE.SphereGeometry(.42,16,12),fur,0,.98,-.1,g).scale.set(1,.85,1.2);
  const blanket=qzMesh(new THREE.BoxGeometry(1.15,.04,1.1),qzMat({map:tnSaduTex(128,128,3)}),0,.9,.35,g); blanket.rotation.x=.15;
  for(const sx of [-1,1]) for(const sz of [-1,1]){ const lg=qzMesh(new THREE.BoxGeometry(.22,.16,.7),fur,sx*.45,.1,sz*.55,g); }
  const neck=new THREE.Group(); neck.position.set(0,.65,-.95); g.add(neck); const nk=qzMesh(new THREE.CylinderGeometry(.13,.2,.95,12),fur,0,.38,-.12,neck); nk.rotation.x=-.45;
  const head=new THREE.Group(); head.position.set(0,.85,-.38); neck.add(head); qzMesh(new THREE.SphereGeometry(.17,14,10),fur,0,0,-.06,head).scale.set(.9,.9,1.5);
  qzMesh(new THREE.SphereGeometry(.11,12,8),fur,0,-.05,-.3,head).scale.set(1,.8,1.2); for(const sx of [-1,1]){ qzMesh(new THREE.SphereGeometry(.03,8,6),dark,sx*.11,.06,-.12,head); qzMesh(new THREE.ConeGeometry(.04,.1,6),fur,sx*.1,.16,.05,head); }
  qzMesh(new THREE.CylinderGeometry(.06,.02,.5,6),fur,0,.45,.95,g).rotation.x=.9;
  const bt=qzTex(128,128,(c,W,H)=>{ c.clearRect(0,0,W,H); tnGlyph(c,'wasm',brand,W/2,H/2,W*.8,'#2A160A'); });
  for(const sx of [-1,1]){ const dec=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),new THREE.MeshStandardMaterial({map:bt,transparent:true,depthWrite:false,roughness:1})); dec.material.userData.lin=1; dec.position.set(sx*.63,.62,.3); dec.rotation.y=sx*Math.PI/2; g.add(dec); }
  Q3.obst.push({c:[x,z],r:1.15}); return {g,head}; }
/* ---- role A: inside the tent ---- */
function tnRoomA(){ const d=QZ.deal, S=Q3.S; Q3.dist=Q3.curDist=3.4; Q3.distMax=4.2; Q3.pitch=.5; Q3.camYMax=3.8; Q3.camBox=[-3.3,5.4,-2.9,2.6];
  // hearth items: 3 dallahs (on the stones), sized by type
  Q3.dallahs=[0,1,2].map(i=>{ const sc=[1,.8,.62][i], g=new THREE.Group(); S.add(g); const brass=qzMat({color:'#D9A441',metalness:.85,roughness:.32});
    const body=qzMesh(new THREE.LatheGeometry([[0,0],[.13,0],[.16,.06],[.15,.16],[.09,.24],[.07,.34],[.1,.36],[0,.38]].map(p=>new THREE.Vector2(p[0]*sc*1.2,p[1]*sc*1.2)),20),brass,0,0,0,g);
    const spout=qzMesh(new THREE.CylinderGeometry(.012*sc,.03*sc,.32*sc,8),brass,.17*sc,.26*sc,0,g); spout.rotation.z=-.9;
    qzMesh(new THREE.ConeGeometry(.04*sc,.12*sc,10),brass,0,.5*sc,0,g); return g; });
  const slotPos=[[.42,1.1],[0,1.1],[-.42,1.1]]; // slots: right, middle, left — as seen from inside looking at the opening (facing +z)
  Q3.dSlot=slotPos;
  const hearthHot=qzMesh(new THREE.CylinderGeometry(.6,.6,.06,20),qzMat({color:'#2A2018',transparent:true,opacity:.0}),0,.03,1.1,null,false,false);
  hearthHot.material.depthWrite=false; qzHot('dallah',hearthHot,new THREE.Vector3(.2,1.5,-.2),[.5,.2]);
  // mihbash (wooden mortar) + pestle
  const wood=qzMat({color:'#7A4E2A',roughness:.7}); const mb=new THREE.Group(); mb.position.set(1.9,0,.9); S.add(mb);
  const mort=qzMesh(new THREE.LatheGeometry([[0,0],[.16,0],[.18,.05],[.14,.12],[.17,.35],[.19,.42],[.15,.44],[.12,.2],[0,.2]].map(p=>new THREE.Vector2(p[0],p[1])),20),wood,0,0,0,mb);
  for(const y of [.1,.3]) qzMesh(new THREE.TorusGeometry(.165,.01,6,24),qzMat({color:'#D9A441',metalness:.7,roughness:.35}),0,y,0,mb).rotation.x=Math.PI/2;
  const pestle=qzMesh(new THREE.CylinderGeometry(.03,.04,.7,8),wood,.05,.6,0,mb); pestle.rotation.z=-.3; Q3.pestle=pestle; Q3.obst.push({c:[1.9,.9],r:.3});
  qzHot('mihbash',mort,new THREE.Vector3(1.9,1.4,-.3),[1.9,.0]);
  // the divider (al-qati') with woven camel brands
  const qT=qzTex(1024,512,(c,W,H)=>{ const cols=['#8E1B1B','#F0E6D0','#1A1410','#C9762A']; c.fillStyle='#7A1616'; c.fillRect(0,0,W,H);
    for(let b=0;b<4;b++){ c.fillStyle=cols[(b+1)%4]; c.fillRect(0,b*H/4,W,10); }
    c.fillStyle='#F0E6D0'; c.fillRect(60,H*.3,W-120,H*.42); c.strokeStyle='#1A1410'; c.lineWidth=8; c.strokeRect(60,H*.3,W-120,H*.42);
    d.wasm.forEach((w,i)=>{ const x=W-160-i*(W-320)/3; tnGlyph(c,'wasm',w,x,H*.51,120,'#1A1410'); });
    for(let x=0;x<W;x+=40){ c.fillStyle=cols[(x/40)%4|0]; c.beginPath(); c.moveTo(x,H*.86); c.lineTo(x+20,H*.8); c.lineTo(x+40,H*.86); c.lineTo(x+20,H*.92); c.fill(); }
    const img=c.getImageData(0,0,W,H), dd=img.data; for(let i=0;i<dd.length;i+=4){ const n=(Math.random()-.5)*20; dd[i]+=n; dd[i+1]+=n; dd[i+2]+=n; } c.putImageData(img,0,0); });
  const qati=qzMesh(new THREE.PlaneGeometry(5.8,2.1),qzMat({map:qT,roughness:1,side:THREE.DoubleSide}),-3.15,1.05,0,null,false,true); qati.rotation.y=Math.PI/2; Q3.walls.push(qati);
  qzHot('sadu',qati,new THREE.Vector3(-.9,1.4,0),[-2.2,0]);
  // the sheikh's letter (on a cushion at the back) and the will (wooden box by the side)
  const letter=qzMesh(new THREE.BoxGeometry(.32,.02,.24),qzMat({color:'#EADBB8'}),3.4,.32,-2.35); letter.rotation.y=.3; qzHot('msg',letter,new THREE.Vector3(3.4,1.3,-1.2),[3.4,-1.4]);
  const box=new THREE.Group(); box.position.set(-2.4,0,1.9); S.add(box); const bx=qzMesh(new THREE.BoxGeometry(.5,.3,.36),qzMat({color:'#5A341C'}),0,.15,0,box);
  for(const z of [-.18,.18]) qzMesh(new THREE.BoxGeometry(.52,.04,.02),qzMat({color:'#D9A441',metalness:.7,roughness:.35}),0,.22,z,box); Q3.obst.push({b:[-2.7,-2.1,1.7,2.1]});
  qzHot('will',bx,new THREE.Vector3(-2.4,1.3,.6),[-2.4,.9]);
  // the centre pole's secret compartment (4 dials)
  const comp=new THREE.Group(); comp.position.set(0,1.15,.075); S.add(comp); qzMesh(new THREE.BoxGeometry(.34,.5,.06),qzMat({color:'#5A341C'}),0,0,0,comp);
  Q3.poleDials=[0,1,2,3].map(i=>{ const m=qzMesh(new THREE.CylinderGeometry(.045,.045,.03,16),qzMat({color:'#E7C3A2'}),0,.17-i*.11,.04,comp); m.rotation.x=Math.PI/2; return m; });
  const glow=new THREE.PointLight('#FFD36B',0,2); glow.position.set(0,0,.3); comp.add(glow); Q3.poleGlow=glow; Q3.poleComp=comp;
  qzHot('pole',comp.children[0],new THREE.Vector3(.5,1.35,.95),[.5,.45]);
  // story board on the back curtain
  const storyT=qzPanelTex((c,W,H)=>{ c.fillStyle='#3A1208'; c.textAlign='center'; c.font='bold 54px Tajawal, sans-serif'; c.fillText('درب القوافل',W/2,110); c.font='34px Tajawal, sans-serif'; ['مفتاح الزمان انكسر 4 قطع.','أول قطعة خبّاها شيخ البادية هون.','إنت الضيف جوّا، وزميلك ابن البادية برّا.','احكوا لبعض… وبتلاقوها.'].forEach((l,i)=>c.fillText(l,W/2,190+i*62)); });
  const sb=qzWallPanel(storyT,1.3,.65,new THREE.Vector3(2.2,1.15,-2.9),0); qzHot('story',sb,new THREE.Vector3(2.2,1.3,-.9),[2.2,-1.6]);
  tnApplyA(true); }
function tnApplyA(init){ const st=QZ.st; if(!Q3||!Q3.dallahs) return; st.dslot.forEach((di,si)=>{ const g=Q3.dallahs[di], p=Q3.dSlot[si]; if(init){ g.position.set(p[0],.12,p[1]); } else { qzTween(g.position,'x',p[0]); } g.position.z=p[1]; g.position.y=.12; });
  st.pole.forEach((s,i)=>{ const m=Q3.poleDials[i]; const t=qzTex(64,64,(c,W,H)=>{ c.fillStyle='#E7C3A2'; c.fillRect(0,0,W,H); tnGlyph(c,'sadu',s,W/2,H/2,W*.8,'#3A1208'); }); m.material=[qzMat({color:'#C9A282'}),qzMat({map:t}),qzMat({color:'#C9A282'})]; });
  const open=st.done.includes('pole'); Q3.poleGlow.intensity=open?1.6:0; qzTween(Q3.poleComp.position,'z',open?.22:.075,init); }
/* ---- role B: outside ---- */
function tnRoomB(){ const d=QZ.deal, S=Q3.S; Q3.obst.push({b:[-5.6,5.6,-3.1,2.9]});
  // saddle (shdad) with a carved poem
  const sd=new THREE.Group(); sd.position.set(6,0,3.2); sd.rotation.y=-.6; S.add(sd); const wood=qzMat({color:'#7A4E2A',roughness:.7});
  qzMesh(new THREE.BoxGeometry(1.1,.08,.7),qzMat({map:tnSaduTex(128,128,3)}),0,.05,0,sd);
  for(const z of [-.25,.25]){ const arch=qzMesh(new THREE.TorusGeometry(.32,.04,8,16,Math.PI),wood,0,.1,z,sd); }
  qzMesh(new THREE.BoxGeometry(.9,.05,.08),wood,0,.42,0,sd); Q3.obst.push({c:[6,3.2],r:.7});
  qzHot('poem',sd.children[0],new THREE.Vector3(5,1.4,4.6),[5.1,4.4]);
  // listening rock at the west edge of the camp
  const rock=qzMesh(new THREE.DodecahedronGeometry(.6,0),qzMat({color:'#8A6E52'}),-12,.35,11); rock.scale.y=.6; Q3.obst.push({c:[-12,11],r:.6});
  qzHot('rhythm',rock,new THREE.Vector3(-9.5,1.8,8.5),[-10.8,10.1]);
  // camels (kneeling) and hitching posts
  const shades=['#A8723E','#9C6634','#B88550','#8E5C30'], spots=[[8,1.5,-.4],[9.6,4.2,.3],[8.4,7.3,-.2],[10.2,10,.5]];
  Q3.camels=d.wasm.map((w,i)=>{ const order=[2,0,3,1][i]; const [x,z,ry]=spots[order]; return Object.assign(tnCamel(x,z,ry,w,shades[i]),{brand:w}); });
  const postM=qzMat({color:'#5E3E20',roughness:.8}); Q3.posts=[0,1,2,3].map(i=>{ const p=qzMesh(new THREE.CylinderGeometry(.06,.07,1,8),postM,13,.5,1.5+i*2.6); Q3.obst.push({c:[13,1.5+i*2.6],r:.15}); return p; });
  const sign=qzMesh(new THREE.BoxGeometry(.06,.5,8.4),qzMat({color:'#4A2E18'}),13.15,.25,5.4); qzHot('camels',sign,new THREE.Vector3(10.4,1.9,5.4),[11.6,5.4]);
  // the well
  const wl=new THREE.Group(); wl.position.set(-7,0,6); S.add(wl); const stone=qzMat({color:'#8C7A66',roughness:.95});
  const ring=qzMesh(new THREE.CylinderGeometry(.8,.85,.7,20,1,true),stone,0,.35,0,wl); ring.material.side=THREE.DoubleSide; qzMesh(new THREE.TorusGeometry(.82,.09,8,24),stone,0,.7,0,wl).rotation.x=Math.PI/2;
  qzMesh(new THREE.CircleGeometry(.78,20),qzMat({color:'#0A0A12'}),0,.05,0,wl).rotation.x=-Math.PI/2;
  for(const x of [-.75,.75]) qzMesh(new THREE.CylinderGeometry(.05,.06,1.7,8),wood,x,.85,0,wl); qzMesh(new THREE.CylinderGeometry(.04,.04,1.6,8),wood,0,1.65,0,wl).rotation.z=Math.PI/2;
  qzMesh(new THREE.CylinderGeometry(.08,.08,.08,16),wood,0,1.65,0,wl).rotation.z=Math.PI/2;
  const bucket=new THREE.Group(); bucket.position.set(0,1.1,0); wl.add(bucket); qzMesh(new THREE.CylinderGeometry(.14,.1,.22,12,1,true),qzMat({color:'#4A3424',side:THREE.DoubleSide}),0,0,0,bucket); qzMesh(new THREE.CylinderGeometry(.006,.006,.55,4),ropeMat(),0,.32,0,bucket);
  Q3.bucket=bucket; bucket.userData.to=1.1; Q3.obst.push({c:[-7,6],r:1.0});
  qzHot('well',ring,new THREE.Vector3(-5.2,2,7.6),[-5.8,7.2]);
  // guiding stone next to the well (star puzzle)
  const gs=qzMesh(new THREE.BoxGeometry(.4,.8,.25),qzMat({color:'#A08870'}),-8.6,.4,6.6); gs.rotation.y=.4; Q3.obst.push({c:[-8.6,6.6],r:.35});
  qzHot('star',gs,new THREE.Vector3(-7.4,1.8,9.2),[-8.2,8]);
  // buried chest (appears after the star puzzle)
  const cz=6+d.steps*.8; const ch=new THREE.Group(); ch.position.set(-7,0,cz); S.add(ch); const mound=qzMesh(new THREE.SphereGeometry(.7,16,10),qzMat({color:'#B88E5E'}),0,-.2,0,ch); mound.scale.y=.45;
  const cw=qzMat({color:'#6B3A1E',roughness:.7}), brass=qzMat({color:'#D9A441',metalness:.8,roughness:.35});
  const cb=qzMesh(new THREE.BoxGeometry(.8,.4,.5),cw,0,.22,0,ch); const lid=new THREE.Group(); lid.position.set(0,.42,-.25); ch.add(lid);
  const lidT=qzTex(256,128,(c,W,H)=>{ c.fillStyle='#6B3A1E'; c.fillRect(0,0,W,H); c.fillStyle='#E7C3A2'; c.fillRect(8,8,W-16,H-16); d.sadu.forEach((m,i)=>tnGlyph(c,'sadu',m,W-36-i*61,H/2,48,'#3A1208')); });
  qzMesh(new THREE.BoxGeometry(.82,.06,.52),[cw,cw,qzMat({map:lidT}),cw,cw,cw],0,0,.25,lid); for(const x of [-.3,.3]) qzMesh(new THREE.BoxGeometry(.05,.42,.52),brass,x,.22,0,ch);
  Q3.chest=ch; Q3.chestLid=lid; Q3.obst.push({c:[-7,cz],r:.55});
  qzHot('chest',cb,new THREE.Vector3(-7,1.6,cz+1.6),[-7,cz+1]);
  // story sign at the camp entrance
  const storyT=qzPanelTex((c,W,H)=>{ c.fillStyle='#3A1208'; c.textAlign='center'; c.font='bold 54px Tajawal, sans-serif'; c.fillText('درب القوافل',W/2,110); c.font='34px Tajawal, sans-serif'; ['مفتاح الزمان انكسر 4 قطع.','أول قطعة خبّاها شيخ البادية هون.','إنت ابن البادية برّا، وزميلك الضيف جوّا.','احكوا لبعض… وبتلاقوها.'].forEach((l,i)=>c.fillText(l,W/2,190+i*62)); });
  qzMesh(new THREE.CylinderGeometry(.05,.05,1.4,8),wood,2.6,.7,10.42); const sb=qzWallPanel(storyT,1.2,.6,new THREE.Vector3(2.6,1.3,10.5),0); qzHot('story',sb,new THREE.Vector3(2.6,1.4,12.2),[2.6,11.4]);
  tnApplyB(true); }
function ropeMat(){ return qzMat({color:'#8A7558',roughness:1}); }
function tnApplyB(init){ const st=QZ.st; if(!Q3||!Q3.camels) return;
  if(st.done.includes('camels')){ QZ.deal.wasm.forEach((w,k)=>{ const c=Q3.camels.find(x=>x.brand===w), p=Q3.posts[k].position; if(init){ c.g.position.set(p.x-1.6,0,p.z); } else { qzTween(c.g.position,'x',p.x-1.6); qzTween(c.g.position,'z',p.z); } c.g.rotation.y=-Math.PI/2; }); }
  Q3.bucket.userData.to=st.done.includes('well')?1.25:(st.knots>0?Math.max(-1.5,1.1-st.knots*.12):1.1);
  const found=st.done.includes('star'); Q3.chest.visible=found; Q3.chest.children[0].visible=found; Q3.objs.chest&&(Q3.objs.chest.mesh.visible=found);
  qzTween(Q3.chestLid.rotation,'x',st.done.includes('chest')?-1.6:0,init); }
/* ---- puzzle panels ---- */
function tnSkyCanvas(cv,onPick){ const c=cv.getContext('2d'), W=cv.width, H=cv.height; const stars=[], rr=mulberry32(seedOf('sky'));
  for(let i=0;i<70;i++) stars.push({x:rr()*W,y:rr()*H,m:rr()*1.4+.5});
  const big=[[.18,.62],[.27,.6],[.34,.66],[.42,.68],[.46,.8],[.56,.79],[.58,.68]].map(([x,y])=>({x:x*W,y:y*H,m:2.6,g:'big'}));
  const little=[[.62,.18],[.66,.27],[.69,.35],[.74,.4],[.79,.36],[.83,.43],[.78,.47]].map(([x,y],i)=>({x:x*W,y:y*H,m:i===0?3.4:2.1,g:'little',pole:i===0}));
  const cas=[[.08,.2],[.14,.12],[.2,.2],[.26,.1],[.32,.18]].map(([x,y])=>({x:x*W,y:y*H,m:2.4,g:'cas'}));
  const all=stars.concat(big,little,cas);
  let picked=null; const draw=()=>{ const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#050A22'); g.addColorStop(1,'#16204A'); c.fillStyle=g; c.fillRect(0,0,W,H);
    c.fillStyle='#2A2010'; c.beginPath(); c.moveTo(0,H); for(let x=0;x<=W;x+=20) c.lineTo(x,H-18-Math.sin(x/60)*8); c.lineTo(W,H); c.fill();
    all.forEach(s=>{ c.fillStyle=s===picked?'#FFD36B':'#FFFFFF'; c.globalAlpha=s.g?1:.55; c.beginPath(); c.arc(s.x,s.y,s.m*(s===picked?1.8:1),0,7); c.fill(); }); c.globalAlpha=1;
    if(picked){ c.strokeStyle='#FFD36B'; c.lineWidth=2; c.beginPath(); c.arc(picked.x,picked.y,14,0,7); c.stroke(); } };
  draw(); cv.onclick=e=>{ const r=cv.getBoundingClientRect(), x=(e.clientX-r.left)*W/r.width, y=(e.clientY-r.top)*H/r.height; let best=null,bd=22; all.forEach(s=>{ const dd=Math.hypot(s.x-x,s.y-y); if(dd<bd){ bd=dd; best=s; } }); if(best){ picked=best; draw(); onPick(best); } }; }
function tnPanel(id){ const d=QZ.deal, st=QZ.st, solved=st.done.includes(id);
  const fail=(p,msg)=>{ st.tries++; qzSave(); sfx('error'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); qzToast(msg); };
  if(id==='poem'){ const L=d.dallah.map(i=>TN_DALLAH[i]);
    qzPanel('الشداد',`<p class="note">محفور على خشب الشداد شعر قديم. زميلك جوّا ما بيشوفه، اقرأه إله.</p><div class="qzStory tnPoem"><p>يا ضيفنا، رتّب دلالك عالنار:</p><p><b>${L[0]}</b> عاليمين، أوّل ما يغلي البن،</p><p>و<b>${L[1]}</b> بالنص، بين الجمر والدار،</p><p>و<b>${L[2]}</b> عالشمال، للهيل والفنجان.</p></div>`); qzDone('poem'); }
  if(id==='dallah'){ qzPanel('دلال القهوة',`<p class="note">${solved?'الدلال مرتّبة ✓':'كبسة على أي خانة بتبدّل الدلّة اللي فيها. زميلك برّا عنده الترتيب.'}</p><div class="tnSlots">${st.dslot.map((di,si)=>`<button type="button" class="tnSlot" data-s="${si}" ${solved?'disabled':''}>${tnDallahSvg(di,80)}<b>${TN_DALLAH[di]}</b><small>${TN_SLOT[si]}</small></button>`).join('')}</div><p class="note">بطاقة جنب النار: المطباخ أكبر دلّة، والمصفاة الوسط، والمبهار أزغرهم.</p>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">صبّ القهوة</button></div>'}`,p=>{
      p.querySelectorAll('.tnSlot').forEach(b=>b.onclick=()=>{ const si=+b.dataset.s, nx=(si+1)%3; [st.dslot[si],st.dslot[nx]]=[st.dslot[nx],st.dslot[si]]; qzSave(); tnApplyA(); sfx('click'); tnPanel('dallah'); });
      const t=$('qzTry'); if(t) t.onclick=()=>{ if(st.dslot.every((v,i)=>v===d.dallah[i])){ sfx('unlock'); qzDone('dallah'); qzToast('ريحة القهوة طلعت… والهيل فاح!'); qzUnfocus(); } else fail(p,'القهوة ما طابت… الترتيب غلط.'); }; }); }
  if(id==='rhythm'){ qzPanel('طرف المخيّم',`<p class="note">من خيمة الجيران جاي صوت مهباش. اسمعه واحكي الإيقاع لزميلك: الدقّات والوقفات بالترتيب.</p><div class="tnBeats" id="tnBeats">${d.beats.map(b=>`<i class="${b==='د'?'on':'gap'}"></i>`).join('')}</div><div class="row center"><button class="btn gold big" id="tnPlay">▶ اسمع</button></div>`,p=>{
      $('tnPlay').onclick=()=>tnPlayBeats(d.beats,$('tnBeats')); setTimeout(()=>tnPlayBeats(d.beats,$('tnBeats')),500); }); qzDone('rhythm'); }
  if(id==='mihbash'){ const draw=()=>st.beats.map(b=>`<i class="${b==='د'?'on':'gap'}"></i>`).join('')||'<small>دق لتبلّش…</small>';
    qzPanel('المهباش',`<p class="note">${solved?'الجيران سمعوا الدعوة ✓':'دق المهباش بنفس إيقاع الجيران. زميلك برّا بيسمعه.'}</p><div class="tnBeats in" id="tnMine">${draw()}</div>${solved?'':`<div class="row center"><button class="btn big" id="tnHit">دقّة</button><button class="btn big" id="tnGap">وقفة</button><button class="btn" id="tnClr">امسح</button></div><div class="row center"><button class="btn gold big" id="qzTry">خلصت</button></div>`}`,p=>{
      if(solved) return; const upd=()=>{ $('tnMine').innerHTML=draw(); qzSave(); };
      $('tnHit').onclick=()=>{ if(st.beats.length<10){ st.beats.push('د'); tnThump(); upd(); } }; $('tnGap').onclick=()=>{ if(st.beats.length<10){ st.beats.push('و'); sfx('tick'); upd(); } }; $('tnClr').onclick=()=>{ st.beats=[]; upd(); };
      $('qzTry').onclick=()=>{ if(st.beats.join('')===d.beats.join('')){ sfx('unlock'); qzDone('mihbash'); qzToast('الجيران ردّوا بنفس الإيقاع!'); qzUnfocus(); } else { st.beats=[]; upd(); fail(p,'مش نفس الإيقاع… اسأل زميلك كمان مرة.'); } }; }); }
  if(id==='sadu'){ qzPanel('قاطع السدو',`<p class="note">منسوج بالقاطع 4 وسوم إبل بالترتيب، من اليمين للشمال. اقرأها لزميلك.</p><div class="qzSyms">${d.wasm.map((w,i)=>`<figure><img src="${tnIcon('wasm',w,'#3A1208')}" alt="${TN_WASM[w]}"><figcaption>${i+1}. ${TN_WASM[w]}</figcaption></figure>`).join('')}</div>`); qzDone('sadu'); }
  if(id==='camels'){ qzPanel('مرابط الإبل',`<p class="note">${solved?'الإبل مربوطة ✓':'كل مربط إله جمل. كبسة على المربط بتبدّل الجمل حسب وسمه. الترتيب من اليمين.'}</p><div class="qzSyms dials">${st.pick.map((ci,i)=>{ const w=QZ.deal.wasm[ci]; return `<figure><button type="button" class="qzDial" data-i="${i}" ${solved?'disabled':''}><img src="${tnIcon('wasm',w,'#3A1208')}" alt=""></button><figcaption>المربط ${i+1}: <span>${TN_WASM[w]}</span></figcaption></figure>`; }).join('')}</div>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">اربط الإبل</button></div>'}`,p=>{
      p.querySelectorAll('.qzDial').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; st.pick[i]=(st.pick[i]+1)%4; qzSave(); sfx('click'); b.innerHTML=`<img src="${tnIcon('wasm',QZ.deal.wasm[st.pick[i]],'#3A1208')}" alt="">`; b.parentNode.querySelector('span').textContent=TN_WASM[QZ.deal.wasm[st.pick[i]]]; });
      const t=$('qzTry'); if(t) t.onclick=()=>{ if(st.pick.every((ci,i)=>ci===i)){ sfx('unlock'); qzDone('camels'); tnApplyB(); qzToast('الإبل ارتاحت عالمرابط… والبير صار قريب.'); qzUnfocus(); } else fail(p,'الإبل ما رضيت… في جمل بغير مربطه.'); }; }); }
  if(id==='msg'){ qzPanel('رسالة الشيخ',`<div class="qzWord"><small>بخط الشيخ:</small><p>"الميّ بالبير على عمق <b>${d.depth}</b> باع. لا تنزّل الدلو أقل ولا أكثر، بتنقطع الحبلة."</p><p class="note">اقرأها لزميلك برّا.</p></div>`); qzDone('msg'); }
  if(id==='well'){ qzPanel('البير',`<p class="note">${solved?'الدلو طلع مليان ✓':'على خشبة البير محفور: <b>كل عقدتين = باع واحد</b>. نزّل الحبل بعدد العُقَد الصح.'}</p><div class="tnKnots"><button class="btn" id="tnLess" ${solved?'disabled':''}>−</button><b id="tnK" dir="ltr">${st.knots}</b><button class="btn" id="tnMore" ${solved?'disabled':''}>+</button><small>عقدة</small></div>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">اسحب الدلو</button></div>'}`,p=>{
      if(solved) return; const set=v=>{ st.knots=Math.max(0,Math.min(24,v)); $('tnK').textContent=st.knots; tnApplyB(); qzSave(); sfx('tick'); };
      $('tnLess').onclick=()=>set(st.knots-1); $('tnMore').onclick=()=>set(st.knots+1);
      $('qzTry').onclick=()=>{ if(st.knots===d.depth*2){ sfx('unlock'); qzDone('well'); tnApplyB(); qzToast('الدلو طلع مليان ميّ!'); qzUnfocus(); } else fail(p,st.knots<d.depth*2?'الدلو طلع فاضي… لسا ما وصل للميّ.':'الحبلة شدّت كثير… نزّلته أعمق من اللازم.'); }; }); }
  if(id==='will'){ qzPanel('وصية الشيخ',`<div class="qzWord"><small>جوّا الصندوقة ورقة مطوية:</small><p>"إذا ضاع الدرب، الجدي ما بيضيع. هو آخر نجمة بذيل <b>بنات نعش الزغرى</b>، ثابت بمكانه طول الليل.</p><p>من البير، خلّي الجدي <b>ورا ظهرك</b> وامشِ <b>${d.steps}</b> خطوات، واحفر."</p><p class="note">اقرأها لزميلك كاملة.</p></div>`); qzDone('will'); }
  if(id==='star'){ if(solved){ qzPanel('حجر الدليل','<p class="note">لقيت الصندوق ✓ روح طلّعه من الرمل.</p>'); return; }
    let ok=false;
    qzPanel('حجر الدليل',`<p class="note">تطلّع عالسما من جنب البير. كبسة على النجمة اللي بتدوّر عليها.</p><canvas id="tnSky" width="640" height="300" class="tnSky"></canvas><p class="note" id="tnSkyMsg">&nbsp;</p>
      <div class="tnWalk" id="tnWalk" hidden><b>لوين بدك تمشي من البير؟</b><div class="seg" id="tnDir">${TN_DIR.map((n,i)=>`<button type="button" data-v="${i}" aria-pressed="${st.dir===i}">${n}</button>`).join('')}</div>
      <div class="tnKnots"><button class="btn" id="tnSL">−</button><b id="tnSN" dir="ltr">${st.walk}</b><button class="btn" id="tnSM">+</button><small>خطوات</small></div><div class="row center"><button class="btn gold big" id="qzTry">احفر</button></div></div>`,p=>{
      tnSkyCanvas($('tnSky'),s=>{ if(s.pole){ ok=true; sfx('select'); $('tnSkyMsg').textContent='هاد الجدي! نجمة ثابتة، ودايماً بالشمال.'; $('tnWalk').hidden=false; } else { sfx('toggleOff'); $('tnSkyMsg').textContent=s.g==='big'?'هاي من بنات نعش الكبرى… مش هي.':s.g==='little'?'هاي من بنات نعش الزغرى، بس مش آخر نجمة بالذيل.':'مش هاي.'; } });
      $('tnDir').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; st.dir=+b.dataset.v; $('tnDir').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); qzSave(); sfx('toggle'); };
      const sw=v=>{ st.walk=Math.max(1,Math.min(12,v)); $('tnSN').textContent=st.walk; qzSave(); sfx('tick'); }; $('tnSL').onclick=()=>sw(st.walk-1); $('tnSM').onclick=()=>sw(st.walk+1);
      $('qzTry').onclick=()=>{ if(ok&&st.dir===2&&st.walk===d.steps){ sfx('fanfare'); qzDone('star'); tnApplyB(); qzToast('الرفش ضرب بخشب… في صندوق تحت الرمل!'); qzUnfocus(); } else fail(p,'حفرت وما لقيت إشي… راجع الاتجاه وعدد الخطوات.'); }; }); }
  if(id==='chest'){ qzPanel('صندوق المهر',`<p class="note">صندوق مرصّع، وعلى غطاه 4 رموز سدو. اوصفها لزميلك بالترتيب من اليمين، هو عنده القفل.</p><div class="qzSyms">${d.sadu.map((m,i)=>`<figure><img src="${tnIcon('sadu',m,'#3A1208')}" alt="${TN_SADU[m]}"><figcaption>${i+1}. ${TN_SADU[m]}</figcaption></figure>`).join('')}</div>`); qzDone('chest'); tnApplyB(); if(!qzStep()) setTimeout(qzWin,1600); }
  if(id==='pole'){ qzPanel('عمود البيت',`<p class="note">${solved?'الخزنة مفتوحة ✓ وجوّاها أول قطعة من المفتاح.':'بعمود البيت خزنة سرية بـ 4 أقراص. ظبّطها على رموز الصندوق اللي برّا.'}</p><div class="qzSyms dials">${st.pole.map((m,i)=>`<figure><button type="button" class="qzDial" data-i="${i}" ${solved?'disabled':''}><img src="${tnIcon('sadu',m,'#3A1208')}" alt=""></button><figcaption>${i+1}. <span>${TN_SADU[m]}</span></figcaption></figure>`).join('')}</div>${solved?'':'<div class="row center"><button class="btn gold big" id="qzTry">افتح الخزنة</button></div>'}`,p=>{
      p.querySelectorAll('.qzDial').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; st.pole[i]=(st.pole[i]+1)%6; qzSave(); tnApplyA(); sfx('click'); b.innerHTML=`<img src="${tnIcon('sadu',st.pole[i],'#3A1208')}" alt="">`; b.parentNode.querySelector('span').textContent=TN_SADU[st.pole[i]]; });
      const t=$('qzTry'); if(t) t.onclick=()=>{ if(st.pole.every((m,i)=>m===d.sadu[i])){ sfx('fanfare'); qzDone('pole'); tnApplyA(); qzToast('انفتحت الخزنة… وجوّاها أول قطعة من مفتاح الزمان!'); qzUnfocus(); if(!qzStep()) setTimeout(qzWin,1300); } else fail(p,'القفل ما تحرّك… في رمز غلط.'); }; }); }
}
function tnThump(t){ const c=actx(); if(!c) return; t=t||c.currentTime; const o=c.createOscillator(), g=c.createGain(); o.type='sine'; o.frequency.setValueAtTime(190,t); o.frequency.exponentialRampToValueAtTime(70,t+.12); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.6,t+.005); g.gain.exponentialRampToValueAtTime(.0001,t+.2); o.connect(g).connect(c.destination); o.start(t); o.stop(t+.22); tek(t,.25); }
function tnPlayBeats(beats,el){ const c=actx(true); const t0=c?c.currentTime+.05:0, step=.42; beats.forEach((b,i)=>{ if(b==='د'&&c) tnThump(t0+i*step); setTimeout(()=>{ if(!el) return; el.querySelectorAll('i').forEach((x,k)=>x.classList.toggle('now',k===i)); },i*step*1000+50); }); setTimeout(()=>el&&el.querySelectorAll('i').forEach(x=>x.classList.remove('now')),beats.length*step*1000+200); }
QZ_DEFS.tent={n:'الخيمة العربية',num:1,par:25,roles:{a:{n:'الضيف',d:'جوّا بيت الشعر: الدلال، المهباش، قاطع السدو، وخزنة العمود.'},b:{n:'ابن البادية',d:'برّا بالبادية: الإبل، البير، النجوم، وصندوق المهر.'}},
  steps:TN_STEPS,obj:TN_OBJ,names:TN_NAMES,deal:tnDeal,hints:tnHints,
  init:d=>({dslot:[d.dallah[1],d.dallah[2],d.dallah[0]],beats:[],pick:[1,2,3,0],knots:0,dir:0,walk:1,pole:[0,0,0,0]}),world:tnWorld,room:{a:tnRoomA,b:tnRoomB},
  walk:{a:[[-2.95,5.1,-2.3,2.25]],b:[[-16,16,-12,17]]},start:{a:[3.8,1.2,Math.PI/2],b:[0,12.5,0]},panel:tnPanel,
  skipNear:id=>id==='chest'&&!QZ.st.done.includes('star'),
  go:'ادخلوا الخيمة',loading:'عم نحضّر الخيمة…',storyTitle:'لوح الحكاية',
  story:r=>`<p>انكسر <b>مفتاح الزمان</b> 4 قطع، وتفرّقت على درب القوافل.</p><p>أول قطعة خبّاها شيخ البادية بخيمته، وترك وراه ألغاز ما بيحلّها إلا اثنين بيحكوا لبعض.</p><p>${r==='a'?'إنت <b>الضيف</b>، قاعد جوّا بيت الشعر. القهوة والسدو والوصايا عندك.':'إنت <b>ابن البادية</b>، برّا بين الإبل والبير والنجوم.'} العمود الذهبي بيدلّك على المهمة الجاية.</p>`,
  win:{a:'لقيت أول قطعة من مفتاح الزمان!',b:'طلّعت صندوق المهر وفتحتوا الطريق!'},winNote:r=>r==='b'?'زميلك الضيف هو اللي بيفتح خزنة العمود بالرموز اللي حكيتله ياها.':''};

