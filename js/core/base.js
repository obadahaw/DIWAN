const $=id=>document.getElementById(id);
const SYS_RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
let RM=SYS_RM;
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function loadJSON(k,d){try{const s=store(k);return s?JSON.parse(s):d;}catch(e){return d;}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
const MAXP=8;

let custom=loadJSON('hx-custom',[]);
let cfg=Object.assign({teams:[{name:'الصقور',players:['سارة','عمر','لين']},{name:'النشامى',players:['يزن','رهف','كريم']}],size:5,target:2,timer:20,source:'both'},loadJSON('hx-cfg2',{}));
function saveCfg(){store('hx-cfg2',JSON.stringify(cfg));}

/* game state */
let G=null;      // match: {teams, size, target, timer, source, roundsWon, pts, round, R, cur, paused, used, view}
let view='setup';

