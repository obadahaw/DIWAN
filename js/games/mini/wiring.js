/* ---------------- shared wiring ---------------- */
function mgSndPaint(){ document.querySelectorAll('.sndIc').forEach(b=>{ const on=!!prefs.snd[b.dataset.g]; b.setAttribute('aria-pressed',String(on)); b.classList.toggle('off',!on); b.title=on?'الأصوات شغّالة':'الأصوات مطفية'; }); }
document.querySelectorAll('.sndIc').forEach(b=>b.addEventListener('click',()=>{ const g=b.dataset.g; prefs.snd[g]=!prefs.snd[g]; store('hx-prefs',JSON.stringify(prefs)); mgSndPaint(); if(prefs.snd[g]){ actx(); sfx('toggle'); } }));
document.querySelectorAll('.gHeroArt').forEach(h=>{ const src=document.querySelector('.gcard.soon.'+h.dataset.from+' .sArt'); if(src) h.innerHTML=src.outerHTML; });
['nbg','spg','prg'].forEach(v=>{ const sec=$('v-'+v); sec.addEventListener('click',e=>{ const b=e.target.closest('[data-back]'); if(b&&b.closest('#'+sec.id+' [id$="Stage"]')){ mgStop(); show(b.dataset.back); } }); });
nbSetupInit(); spSetupInit(); prSetupInit(); mgSndPaint();

