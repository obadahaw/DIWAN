/* ================= SETUP ================= */
function renderPlayers(t){
  const box=$('pl'+t), ps=cfg.teams[t].players;
  box.innerHTML=ps.map((p,i)=>`<div class="prow"><span class="num">${i+1}</span><input id="p${t}_${i}" value="${esc(p)}" maxlength="18" placeholder="اسم اللاعب ${i+1}" aria-label="لاعب ${i+1}"><button class="btn rm" type="button" data-rm="${t}_${i}" aria-label="احذف اللاعب" ${ps.length<=1?'disabled':''}>×</button></div>`).join('');
  $('add'+t).disabled=ps.length>=MAXP;
  $('cnt'+t).textContent=`${ps.length} من ${MAXP} لاعبين`;
  balanceNote();
}
function balanceNote(){
  const a=cfg.teams[0].players.length,b=cfg.teams[1].players.length;
  $('balance').textContent = a!==b ? `الفريقين مش متساويين (${a} ضد ${b}). اللعبة بتشتغل، بس الأعدل يكون العدد نفسه.` : '';
}
[0,1].forEach(t=>{
  $('tn'+t).addEventListener('input',e=>{cfg.teams[t].name=e.target.value;saveCfg();});
  $('pl'+t).addEventListener('input',e=>{const m=e.target.id.match(/^p(\d)_(\d+)$/);if(m){cfg.teams[+m[1]].players[+m[2]]=e.target.value;saveCfg();}});
  $('pl'+t).addEventListener('click',e=>{const d=e.target.dataset&&e.target.dataset.rm;if(!d)return;const [tt,i]=d.split('_').map(Number);cfg.teams[tt].players.splice(i,1);saveCfg();renderPlayers(tt);});
  $('add'+t).addEventListener('click',()=>{if(cfg.teams[t].players.length>=MAXP)return;cfg.teams[t].players.push('');saveCfg();renderPlayers(t);const ins=$('pl'+t).querySelectorAll('input');ins[ins.length-1].focus();});
});
const segPainters=[];
function segInit(id,key,cast){
  const el=$(id);
  const paint=()=>el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(cast(b.dataset.v)===cfg[key])));
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cfg[key]=cast(b.dataset.v);saveCfg();paint();if(key==='size')sizeNote();});
  segPainters.push(paint);
}
segInit('optSize','size',Number);segInit('optTarget','target',Number);segInit('optTimer','timer',Number);segInit('optSource','source',String);
function sizeNote(){$('sizeNote').textContent=cfg.size===5?'25 خلية · الحجم الكلاسيكي':'16 خلية · جولات أسرع';}
function initSetup(){
  [0,1].forEach(t=>{$('tn'+t).value=cfg.teams[t].name;renderPlayers(t);});
  segPainters.forEach(p=>p()); sizeNote();
}
$('startBtn').onclick=()=>startMatch();
$('goQs').onclick=()=>{qsFrom='setup';show('qs');};
$('qsBack').onclick=()=>show(qsFrom);
let qsFrom='menu';

