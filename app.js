/* ---------- router ---------- */
const TABS=[['home','لوحة التقدم'],['lessons','الدروس'],['tools','الحاسبات'],['foods','قاموس المغذيات'],['meal','مخطط الوجبات'],['quiz','الاختبارات'],['notes','ملاحظاتي'],['search','بحث']];
function go(h){location.hash=h}
function route(){const h=(location.hash||'#home').slice(1).split('/');const t=h[0];
$('#nav').innerHTML=TABS.map(x=>`<button class="${x[0]==t?'on':''}" onclick="go('${x[0]}')">${x[1]}</button>`).join('');
({home:vHome,lessons:()=>vLessons(h[1]),tools:vTools,foods:vFoods,meal:vMeal,quiz:vQuiz,notes:vNotes,search:vSearch}[t]||vHome)();scrollTo(0,0)}
addEventListener('hashchange',route);
const V=h=>{$('#v').innerHTML=h};
/* ---------- dashboard ---------- */
function vHome(){const d=Object.keys(S.done).length,p=Math.round(d/L.length*100),sc=S.scores.slice(-6),avg=S.scores.length?Math.round(S.scores.reduce((a,s)=>a+s.p,0)/S.scores.length):0;
V(`<div class="grid"><div class="card"><div class="sub">الدروس المكتملة</div><div class="stat">${d}/${L.length}</div><div class="bar"><i style="width:${p}%"></i></div></div>
<div class="card"><div class="sub">متوسط الاختبارات</div><div class="stat">${avg}%</div><div class="sub">${S.scores.length} محاولة</div></div>
<div class="card"><div class="sub">المحفوظات / الملاحظات</div><div class="stat">${Object.keys(S.bm).length} / ${S.notes.length}</div></div></div>
<div class="card"><h2>آخر نتائج الاختبارات</h2>${sc.length?`<div class="chart">${sc.map(s=>`<div style="height:${Math.max(s.p,3)}%">${s.p}%</div>`).join('')}</div>`:'<p class="sub">لا توجد نتائج بعد. ابدأ من تبويب «الاختبارات».</p>'}</div>
<div class="card"><h2>مسار التعلم</h2>${[1,2,3,4].map(c=>{const ls=L.filter(l=>l.ch==c),n=ls.filter(l=>S.done[l.id]).length;return `<p><a href="#lessons" style="color:var(--ac2)" onclick="">${CH[c]}</a><span class="tag">${n}/${ls.length}</span></p><div class="bar"><i style="width:${n/ls.length*100}%"></i></div>`}).join('')}
<p><button class="btn alt sm" onclick="if(confirm('مسح كل بياناتك المحفوظة؟')){S={done:{},bm:{},notes:[],scores:[],meal:[]};save();route()}">مسح بياناتي</button></p></div>`)}
/* ---------- lessons ---------- */
function vLessons(id){if(id){const l=L.find(x=>x.id==id);if(!l)return go('lessons');
V(`<div class="card"><button class="btn alt sm" onclick="go('lessons')">← الدروس</button><h2>${l.t}</h2><span class="tag">${CH[l.ch].split(':')[0]}</span><span class="tag">المرجع: ${l.sec}</span>${l.b}
<p><button class="btn" onclick="tog('done','${l.id}')">${S.done[l.id]?'✔ مكتمل (إلغاء)':'تعليم كمكتمل'}</button> <button class="btn alt" onclick="tog('bm','${l.id}')">${S.bm[l.id]?'★ محفوظ':'☆ حفظ'}</button></p></div>`);return}
V([1,2,3,4].map(c=>`<div class="card"><h2>${CH[c]}</h2>${L.filter(l=>l.ch==c).map(l=>`<p><a style="color:var(--tx);cursor:pointer" onclick="go('lessons/${l.id}')">${S.done[l.id]?'✔':'○'} ${l.t}</a> ${S.bm[l.id]?'★':''}</p>`).join('')}</div>`).join(''))}
function tog(k,id){if(S[k][id])delete S[k][id];else S[k][id]=1;save();route()}
/* ---------- calculators ---------- */
function vTools(){V(`<div class="grid"><div class="card"><h2>حاسبة BMI</h2><label>الوزن (كجم)</label><input id="bw" type="number" inputmode="decimal"><label>الطول (سم)</label><input id="bh" type="number" inputmode="decimal"><button class="btn" onclick="bmi()">احسب</button><div id="bo"></div></div>
<div class="card"><h2>الطاقة اليومية (صيغة الكتاب)</h2><label>الوزن (كجم)</label><input id="ew" type="number" inputmode="decimal"><label>ساعات التدريب في اليوم</label><input id="eh" type="number" inputmode="decimal" value="0"><button class="btn" onclick="en()">احسب</button><div id="eo"></div></div></div>
<div class="card"><h2>معمل الجهد: طاقة التدريب</h2><p class="sub">الملخص لا يحتوي جدول أنشطة؛ لذا الحساب بمعامل الكتاب العام لساعة التدريب فقط.</p><div class="grid"><div><label>الوزن (كجم)</label><input id="aw" type="number"></div><div><label>مدة التدريب (دقيقة)</label><input id="am" type="number"></div></div><button class="btn" onclick="act()">احسب</button><div id="ao"></div></div>
<div class="card"><h2>من الجرامات إلى السعرات</h2><div class="grid"><div><label>كربوهيدرات (جم)</label><input id="mc" type="number"></div><div><label>بروتين (جم)</label><input id="mp" type="number"></div><div><label>دهون (جم)</label><input id="mf" type="number"></div></div><button class="btn" onclick="mac()">احسب</button><div id="mo"></div></div>`)}
const bad=(id,m)=>{$(id).innerHTML=`<p class="no">${m}</p>`};
function bmi(){const w=num($('#bw').value),h=num($('#bh').value);if(!(w>=10&&w<=300))return bad('#bo','أدخل وزناً بين 10 و300 كجم.');if(!(h>=80&&h<=250))return bad('#bo','أدخل طولاً بين 80 و250 سم.');
const m=h/100,b=w/(m*m);$('#bo').innerHTML=`<p>1) الطول بالمتر = ${h} ÷ 100 = <b>${m}</b></p><p>2) BMI = الوزن ÷ (الطول)² = ${w} ÷ ${f1(m*m)} = <b class="stat">${f1(b)}</b></p><div class="warn">⚠ غير متحقق: الملخص يذكر BMI كمؤشر تشخيص للسمنة دون صيغته أو جدول تصنيفه، فلا يُعرض تصنيف. الصيغة أعلاه (كجم/م²) هي الصيغة العامة وليست من الملخص. تذكّر: السمنة في الكتاب = زيادة الدهون، وقد يرتفع الوزن بسبب العضلات.</div>`}
function en(){const w=num($('#ew').value),h=num($('#eh').value);if(!(w>=10&&w<=300))return bad('#eo','أدخل وزناً صحيحاً.');if(!(h>=0&&h<=24))return bad('#eo','ساعات التدريب بين 0 و24.');
const a=1.3*24*w,t=8.5*w*h;$('#eo').innerHTML=`<p>الأساس: 1.3 × 24 × ${w} = <b>${f1(a)}</b></p><p>التدريب: 8.5 × ${w} × ${h} = <b>${f1(t)}</b></p><p>الإجمالي = <b class="stat">${f1(a+t)}</b> سعر حراري</p>${UNV}`}
function act(){const w=num($('#aw').value),m=num($('#am').value);if(!(w>=10&&w<=300))return bad('#ao','أدخل وزناً صحيحاً.');if(!(m>0&&m<=1440))return bad('#ao','أدخل مدة بين 1 و1440 دقيقة.');
$('#ao').innerHTML=`<p>8.5 × ${w} × (${m} ÷ 60) = <b class="stat">${f1(8.5*w*m/60)}</b> سعر حراري إضافي</p>${UNV}`}
function mac(){const c=num($('#mc').value)||0,p=num($('#mp').value)||0,f=num($('#mf').value)||0;if(c<0||p<0||f<0||c+p+f==0)return bad('#mo','أدخل قيماً موجبة.');
const k=[c*4,p*4,f*9],T=k[0]+k[1]+k[2];$('#mo').innerHTML=`<p>${c}×4 + ${p}×4 + ${f}×9 = <b class="stat">${f1(T)}</b> سعر</p><p>الكربوهيدرات تمثل <b>${f1(k[0]/T*100)}%</b> (النطاق المذكور في الكتاب: 55%–65%).</p>`}
/* ---------- glossary ("food database") ---------- */
function vFoods(){const cats=[...new Set(G.map(x=>x[2]))];V(`<div class="card"><h2>قاموس المغذيات</h2><div class="warn">⚠ الملخص لا يتضمن قيماً غذائية لأطعمة محددة؛ لذا هذا القاموس يضم المغذيات والمصادر المذكورة فقط، دون أرقام مختلقة.</div><input id="fq" placeholder="ابحث بالعربية أو الإنجليزية..." oninput="fl()"><select id="fc" onchange="fl()"><option value="">كل الفئات</option>${cats.map(c=>`<option>${c}</option>`).join('')}</select><div class="wrap"><table><tbody id="ft"></tbody></table></div></div>`);fl()}
function fl(){const q=$('#fq').value.trim().toLowerCase(),c=$('#fc').value,r=G.filter(x=>(!c||x[2]==c)&&(!q||x.join(' ').toLowerCase().includes(q)));
$('#ft').innerHTML=r.length?r.map(x=>`<tr><td><b>${x[0]}</b><br><span class="sub ltr">${x[1]}</span></td><td><span class="tag">${x[2]}</span></td><td>${x[3]}</td></tr>`).join(''):'<tr><td>لا نتائج.</td></tr>'}
/* ---------- meal planner ---------- */
function vMeal(){V(`<div class="card"><h2>مخطط الوجبات</h2><p class="sub">أدخل القيم الغذائية لكل حصة من مصدرك الخاص، ويحسب المختبر السعرات بمعاملات الكتاب (4/4/9).</p><div class="grid"><div><label>اسم الصنف</label><input id="n1"></div><div><label>كربوهيدرات/حصة (جم)</label><input id="n2" type="number"></div><div><label>بروتين/حصة (جم)</label><input id="n3" type="number"></div><div><label>دهون/حصة (جم)</label><input id="n4" type="number"></div><div><label>عدد الحصص</label><input id="n5" type="number" value="1" step="0.5"></div></div><button class="btn" onclick="addM()">إضافة</button><div id="me"></div></div><div class="card" id="mt"></div>`);drM()}
function addM(){const n=$('#n1').value.trim(),c=num($('#n2').value),p=num($('#n3').value),f=num($('#n4').value),q=num($('#n5').value);
if(!n)return $('#me').innerHTML='<p class="no">اكتب اسم الصنف.</p>';if([c,p,f].some(x=>!(x>=0)))return $('#me').innerHTML='<p class="no">أدخل قيم الجرامات (0 أو أكثر).</p>';if(!(q>0))return $('#me').innerHTML='<p class="no">الحصص يجب أن تكون أكبر من صفر.</p>';
S.meal.push({n,c,p,f,q});save();vMeal()}
function qM(i,d){S.meal[i].q=Math.max(0.5,S.meal[i].q+d);save();drM()}function rmM(i){S.meal.splice(i,1);save();drM()}
function drM(){let C=0,P=0,F=0;S.meal.forEach(m=>{C+=m.c*m.q;P+=m.p*m.q;F+=m.f*m.q});const k=[C*4,P*4,F*9],T=k[0]+k[1]+k[2],pc=x=>T?f1(x/T*100):0;
$('#mt').innerHTML=S.meal.length?`<h2>الوجبة الحالية</h2><div class="wrap"><table><tr><th>الصنف</th><th>حصص</th><th>سعرات</th><th></th></tr>${S.meal.map((m,i)=>`<tr><td>${esc(m.n)}</td><td><button class="btn alt sm" onclick="qM(${i},-.5)">−</button> ${m.q} <button class="btn alt sm" onclick="qM(${i},.5)">+</button></td><td>${f1((m.c*4+m.p*4+m.f*9)*m.q)}</td><td><button class="btn alt sm" onclick="rmM(${i})">حذف</button></td></tr>`).join('')}</table></div>
<p>المجموع: <b class="stat">${f1(T)}</b> سعر — كربوهيدرات ${f1(C)} جم، بروتين ${f1(P)} جم، دهون ${f1(F)} جم</p>
<div class="bar" style="height:18px;display:flex"><i style="width:${pc(k[0])}%;background:var(--ac2)"></i><i style="width:${pc(k[1])}%;background:var(--ac)"></i><i style="width:${pc(k[2])}%;background:var(--warn)"></i></div>
<p class="sub">كربوهيدرات ${pc(k[0])}% (أزرق) · بروتين ${pc(k[1])}% (أخضر) · دهون ${pc(k[2])}% (أصفر). المرجع في الكتاب للكربوهيدرات: 55%–65%.</p><button class="btn alt sm" onclick="S.meal=[];save();drM()">تفريغ الوجبة</button>`:'<p class="sub">الوجبة فارغة.</p>'}
/* ---------- quiz ---------- */
let QS=null;
function vQuiz(){if(!QS){V(`<div class="card"><h2>الاختبارات</h2><p>${Q.length} سؤالاً: اختيار من متعدد، صح/خطأ، وتطبيق حسابي. تُحفظ نتيجتك تلقائياً.</p><button class="btn" onclick="QS={i:0,s:0,d:0};vQuiz()">ابدأ الاختبار</button></div><div class="card"><h3>سجل النتائج</h3>${S.scores.length?S.scores.slice().reverse().map(s=>`<p>${s.d}: <b>${s.s}/${Q.length}</b> (${s.p}%)</p>`).join(''):'<p class="sub">لا توجد محاولات.</p>'}</div>`);return}
if(QS.i>=Q.length){const p=Math.round(QS.s/Q.length*100);S.scores.push({d:new Date().toLocaleDateString('ar-EG'),s:QS.s,p});save();const sc=QS.s;QS=null;V(`<div class="card"><h2>النتيجة</h2><div class="stat">${sc}/${Q.length} (${p}%)</div><p>${p>=80?'ممتاز!':p>=50?'جيد، راجع الدروس لتحسين نتيجتك.':'راجع الدروس وأعد المحاولة.'}</p><button class="btn" onclick="go('lessons')">راجع الدروس</button> <button class="btn alt" onclick="vQuiz()">اختبار جديد</button></div>`);return}
const q=Q[QS.i],body=q.t=='calc'?`<input id="qa" type="number" step="any"><button class="btn" onclick="ans(null)">تحقق</button>`:(q.t=='tf'?['صح','خطأ']:q.o).map((o,i)=>`<button class="opt" onclick="ans(${q.t=='tf'?(i==0):i},this)">${o}</button>`).join('');
V(`<div class="card"><div class="bar"><i style="width:${QS.i/Q.length*100}%"></i></div><p class="sub">سؤال ${QS.i+1} من ${Q.length} · ${{mc:'اختيار',tf:'صح/خطأ',calc:'تطبيق'}[q.t]}</p><h3>${q.q}</h3><div id="qb">${body}</div><div id="qf"></div></div>`)}
function ans(v,el){const q=Q[QS.i];if(QS.d)return;let ok;if(q.t=='calc'){v=num($('#qa').value);if(isNaN(v))return $('#qf').innerHTML='<p class="no">أدخل رقماً.</p>';ok=Math.abs(v-q.a)<=1}else ok=(v===q.a);
QS.d=1;if(ok)QS.s++;if(q.t!='calc'){document.querySelectorAll('#qb .opt').forEach((b,i)=>{const val=q.t=='tf'?(i==0):i;if(val===q.a)b.classList.add('right');else if(b===el)b.classList.add('wrong')})}
$('#qf').innerHTML=`<p class="${ok?'ok':'no'}"><b>${ok?'إجابة صحيحة ✔':'إجابة خاطئة ✘'}</b></p><p>${q.e}</p><button class="btn" onclick="QS.i++;QS.d=0;vQuiz()">${QS.i+1>=Q.length?'عرض النتيجة':'التالي'}</button>`}
/* ---------- notes ---------- */
function vNotes(){const bl=L.filter(l=>S.bm[l.id]);V(`<div class="card"><h2>دروس محفوظة</h2>${bl.length?bl.map(l=>`<p>★ <a style="color:var(--ac2);cursor:pointer" onclick="go('lessons/${l.id}')">${l.t}</a></p>`).join(''):'<p class="sub">لا توجد دروس محفوظة. استخدم زر ☆ داخل الدرس.</p>'}</div>
<div class="card"><h2>ملاحظاتي</h2><input id="nt" placeholder="عنوان"><textarea id="nb" rows="3" placeholder="الملاحظة"></textarea><button class="btn" onclick="addN()">حفظ الملاحظة</button><div id="ne"></div>${S.notes.map((n,i)=>`<div class="card" style="background:var(--card2);margin-top:10px"><b>${esc(n.t)}</b><p>${esc(n.b).replace(/\n/g,'<br>')}</p><button class="btn alt sm" onclick="S.notes.splice(${i},1);save();vNotes()">حذف</button></div>`).join('')}</div>`)}
function addN(){const t=$('#nt').value.trim(),b=$('#nb').value.trim();if(!t&&!b)return $('#ne').innerHTML='<p class="no">اكتب عنواناً أو نصاً.</p>';S.notes.unshift({t:t||'بدون عنوان',b});save();vNotes()}
/* ---------- search ---------- */
function vSearch(){V(`<div class="card"><h2>بحث في الفصول والمصطلحات</h2><input id="sq" placeholder="مثال: جليكوجين، حديد، Metabolism..." oninput="sr()"><div id="sres"></div></div>`)}
function sr(){const q=$('#sq').value.trim().toLowerCase();if(q.length<2)return $('#sres').innerHTML='';const strip=h=>h.replace(/<[^>]+>/g,' ');
const a=L.filter(l=>(l.t+strip(l.b)+l.sec).toLowerCase().includes(q)),g=G.filter(x=>x.join(' ').toLowerCase().includes(q));
$('#sres').innerHTML=(a.length?'<h3>دروس</h3>'+a.map(l=>`<p><a style="color:var(--ac2);cursor:pointer" onclick="go('lessons/${l.id}')">${l.t}</a> <span class="tag">${l.sec}</span></p>`).join(''):'')+(g.length?'<h3>مصطلحات</h3>'+g.map(x=>`<p><b>${x[0]}</b> <span class="ltr sub">${x[1]}</span> — ${x[3]}</p>`).join(''):'')||'<p class="sub">لا نتائج.</p>'}
route();
