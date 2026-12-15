/* ================= MY QUESTIONS ================= */
$('qLetter').innerHTML=LETTERS.map(l=>`<option value="${l}">${l}</option>`).join('');
function saveCustom(){store('hx-custom',JSON.stringify(custom));}
function checkAns(){const a=$('qAnswer').value,L=$('qLetter').value;$('qWarn').textContent=a.trim()&&!matchesLetter(a,L)?`انتبه: الجواب ما بيبلش بحرف ${L} (بدون "ال").`:'';}
$('qAnswer').addEventListener('input',checkAns);$('qLetter').addEventListener('change',checkAns);
$('qAdd').onclick=()=>{const L=$('qLetter').value,q=$('qText').value.trim(),a=$('qAnswer').value.trim();
  if(!q||!a){$('qWarn').textContent='اكتب السؤال والجواب.';return;}
  custom.push({id:'c'+Date.now()+Math.random().toString(36).slice(2,6),l:L,q,a});saveCustom();
  $('qText').value='';$('qAnswer').value='';$('qWarn').textContent='';renderQs();$('qText').focus();};
$('bulkAdd').onclick=()=>{const lines=$('bulk').value.split('\n').map(s=>s.trim()).filter(Boolean);let ok=0,bad=0;
  for(const ln of lines){const p=ln.split('|').map(s=>s.trim());let L=(p[0]||'').replace(/^[إآا]$/,'أ');
    if(p.length>=3&&LETTERS.includes(L)&&p[1]&&p[2]){custom.push({id:'c'+Date.now()+ok+Math.random().toString(36).slice(2,5),l:L,q:p[1],a:p[2]});ok++;}else bad++;}
  saveCustom();$('bulk').value='';$('bulkMsg').textContent=`انضاف ${ok} سؤال`+(bad?`، و${bad} سطر ما انقرأ (تأكد من الشكل).`:'.');renderQs();};
function renderQs(){
  $('coverage').innerHTML=LETTERS.map(l=>{const n=poolFor(l,cfg.source).length;return `<div class="cov ${n?'':'zero'}"><b>${l}</b><span>${n}</span></div>`;}).join('');
  $('myCount').textContent=custom.length;
  $('qlist').innerHTML=custom.length?custom.slice().reverse().map(q=>`<div class="qitem"><span class="l">${q.l}</span><div><div>${esc(q.q)}</div><div class="a">${esc(q.a)}</div></div><button class="btn" data-del="${q.id}" type="button">احذف</button></div>`).join('')
    :'<p class="note" style="padding:10px 0">لسا ما أضفت أسئلة. أسئلتك بتنحفظ على هاد المتصفح.</p>';
}
$('qlist').addEventListener('click',e=>{const id=e.target.dataset&&e.target.dataset.del;if(!id)return;custom=custom.filter(q=>q.id!==id);saveCustom();renderQs();});

