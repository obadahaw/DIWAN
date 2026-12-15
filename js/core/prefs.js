/* ---------- prefs (motion, display size) ---------- */
let prefs=Object.assign({calm:false,tv:false,sound:true,amb:true,vo:false},loadJSON('hx-prefs',{}));
if(!prefs.snd) prefs.snd={pf:prefs.sound!==false,hx:prefs.sound!==false,lb:prefs.sound!==false};
if(!prefs.ambs) prefs.ambs={pf:prefs.amb!==false,hx:prefs.amb!==false,lb:prefs.amb!==false};
['nb','sp','pr','qz'].forEach(k=>{ if(prefs.snd[k]==null) prefs.snd[k]=true; if(prefs.ambs[k]==null) prefs.ambs[k]=false; });
const LB_VIEWS=['lmenu','lsetup','lgame','lhow','key','lsettings'], HX_VIEWS=['menu','setup','game','how','qs','hsettings'];
function ctxG(v){ v=v||view; if(v==='online') v=onlineFrom; return LB_VIEWS.includes(v)?'lb':HX_VIEWS.includes(v)?'hx':/^nb/.test(v)?'nb':/^sp/.test(v)?'sp':/^pr/.test(v)?'pr':/^q/.test(v)&&v!=='qs'?'qz':'pf'; }
const sndOn=()=>!!prefs.snd[ctxG()], ambOn=()=>!!prefs.ambs[ctxG()];
function applyPrefs(){
  RM=SYS_RM||prefs.calm;
  document.documentElement.classList.toggle('calm',prefs.calm);
  document.documentElement.classList.toggle('tv',prefs.tv);
  $('prefMotion').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v==='calm')===prefs.calm)));
  $('prefSize').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v==='tv')===prefs.tv)));
  document.querySelectorAll('.seg[data-pref]').forEach(sg=>{ const g=sg.dataset.g, on=sg.dataset.pref==='snd'?prefs.snd[g]:prefs.ambs[g];
    sg.querySelectorAll('button').forEach(b=>{ b.setAttribute('aria-pressed',String((b.dataset.v==='on')===!!on)); if(sg.dataset.pref==='amb') b.disabled=!prefs.snd[g]; }); });
  $('prefVoice').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v==='on')===prefs.vo)));
  paintSoundBtn();
}
$('prefMotion').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prefs.calm=b.dataset.v==='calm';store('hx-prefs',JSON.stringify(prefs));applyPrefs();});
$('prefSize').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prefs.tv=b.dataset.v==='tv';store('hx-prefs',JSON.stringify(prefs));applyPrefs();});
function armed(btn,label,armLabel,fn){
  if(btn.dataset.arm!=='1'){btn.dataset.arm='1';btn.textContent=armLabel;setTimeout(()=>{btn.dataset.arm='';btn.textContent=label;},2600);return;}
  btn.dataset.arm='';fn();
}
$('wipeLb').onclick=function(){armed(this,'امسح فرق لبيب','متأكد؟ اكبس كمان مرة',()=>{
  try{localStorage.removeItem('lb-cfg');}catch(e){}
  lbCfg=LB_DEF(); this.textContent='تم المسح';setTimeout(()=>this.textContent='امسح فرق لبيب',1600);});};
$('wipeHx').onclick=function(){armed(this,'امسح فرق خلية الحروف','متأكد؟ اكبس كمان مرة',()=>{
  try{localStorage.removeItem('hx-cfg2');}catch(e){}
  cfg={teams:[{name:'الصقور',players:['سارة','عمر','لين']},{name:'النشامى',players:['يزن','رهف','كريم']}],size:5,target:2,timer:20,source:'both'};
  this.textContent='تم المسح';setTimeout(()=>this.textContent='امسح فرق خلية الحروف',1600);});};
$('hsOpenQs').onclick=()=>{qsFrom='hsettings';show('qs');};
$('wipeQs').onclick=function(){armed(this,'امسح أسئلتي','متأكد؟ اكبس كمان مرة',()=>{
  custom=[];saveCustom();this.textContent='تم المسح';setTimeout(()=>this.textContent='امسح أسئلتي',1600);});};

