const LS='snl_v1';let S={done:{},bm:{},notes:[],scores:[],meal:[]};
try{const r=localStorage.getItem(LS);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
const $=q=>document.querySelector(q),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{v=parseFloat(String(v).replace(',','.'));return isFinite(v)?v:NaN};
const f1=x=>(Math.round(x*10)/10).toLocaleString('en-US');
const UNV='<div class="warn">⚠ غير متحقق: هذه المعلومة/الصيغة مذكورة في الملخص فقط، وتحتاج مطابقة مع نص الكتاب الأصلي.</div>';
