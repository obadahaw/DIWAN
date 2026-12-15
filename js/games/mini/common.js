/* ================= 3 new games: بنت ولد · مين البرّاني؟ · قدّر السعر ================= */
function segSet(el,val){ el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(val)))); }
function segBind(el,cb){ el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||b.disabled) return; segSet(el,b.dataset.v); cb(b.dataset.v); }); }
function namesUI(box,arr,min,max,label,onChange){
  const render=()=>{ box.innerHTML=arr.map((n,i)=>`<span class="pChip"><input value="${esc(n)}" maxlength="14" aria-label="${label} ${i+1}" data-i="${i}"><button type="button" class="pDel" data-i="${i}" aria-label="احذف ${esc(n)}" ${arr.length<=min?'disabled':''}>✕</button></span>`).join('')+
    (arr.length<max?`<button type="button" class="btn pAdd">+ أضف</button>`:''); };
  box.addEventListener('input',e=>{ const i=e.target.dataset.i; if(i==null) return; arr[i]=e.target.value.trim()||`${label} ${+i+1}`; onChange(); });
  box.addEventListener('click',e=>{ const d=e.target.closest('.pDel'), a=e.target.closest('.pAdd');
    if(d&&arr.length>min){ arr.splice(+d.dataset.i,1); render(); onChange(); }
    if(a&&arr.length<max){ arr.push(`${label} ${arr.length+1}`); render(); onChange(); const ins=box.querySelectorAll('input'); ins[ins.length-1].focus(); ins[ins.length-1].select(); } });
  render(); return render;
}
function mgTimer(sec,onTick,onEnd){ const t0=performance.now(); let last=-1, done=false;
  const id=setInterval(()=>{ const left=Math.max(0,Math.ceil(sec-(performance.now()-t0)/1000)); if(left!==last){ last=left; onTick(left); } if(left<=0&&!done){ done=true; clearInterval(id); onEnd(); } },200);
  onTick(sec); return {stop(){ done=true; clearInterval(id); }}; }
const fmtMS=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function ringHTML(id,label){ return `<div class="mgRing" id="${id}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="rBg"/><circle cx="60" cy="60" r="52" class="rFg" pathLength="100"/></svg><b></b><small>${label||''}</small></div>`; }
function ringSet(id,left,total){ const r=$(id); if(!r) return; r.querySelector('b').textContent=total>=120?fmtMS(left):left; r.querySelector('.rFg').style.strokeDasharray=`${100*left/total} 100`; r.classList.toggle('low',left<=10); }
function rankHTML(rows){ const m=['🥇','🥈','🥉']; const s=rows.slice().sort((a,b)=>b.v-a.v); let place=0,prev=null;
  return `<ol class="mgRank">${s.map((r,i)=>{ if(r.v!==prev){place=i;prev=r.v;} return `<li class="${place===0?'top':''}"><span class="md">${m[place]||place+1}</span><b>${esc(r.n)}</b><em>${r.v}</em></li>`; }).join('')}</ol>`; }
let mgTm=null; const mgStop=()=>{ if(mgTm){ mgTm.stop(); mgTm=null; } };

