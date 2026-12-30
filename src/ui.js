
/* ---------- 그림 ---------- */
const ic=(d,x='')=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"${x}>${d}</svg>`;
const I={plus:ic('<path d="M12 5v14M5 12h14"/>'),l:ic('<path d="m14.5 6-6 6 6 6"/>'),r:ic('<path d="m9.5 6 6 6-6 6"/>'),up:ic('<path d="m6 14.5 6-6 6 6"/>'),dn:ic('<path d="m6 9.5 6 6 6-6"/>'),find:ic('<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.200-4.200"/>'),
 star:ic('<path d="m12 4 2.400 4.900 5.400.8-3.900 3.800.9 5.300-4.800-2.500-4.800 2.500.9-5.300L4.200 9.700l5.400-.8z"/>'),x:ic('<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>'),pen:ic('<path d="m5 19 .9-4L15.600 5.300a1.500 1.500 0 0 1 2.100 0l1 1a1.500 1.500 0 0 1 0 2.100L9 18.100z"/>'),
 clip:ic('<path d="m19 11.500-7.300 7.300a4.500 4.500 0 0 1-6.400-6.400l7.600-7.600a3 3 0 0 1 4.300 4.300l-7.500 7.400a1.500 1.500 0 0 1-2.100-2.100l6.700-6.700"/>'),note:ic('<path d="M5 6.500A1.500 1.500 0 0 1 6.500 5h11A1.500 1.500 0 0 1 19 6.500V14l-5 5H6.500A1.500 1.500 0 0 1 5 17.500zM14 19v-3.500a1.500 1.500 0 0 1 1.500-1.500H19"/>'),up2:ic('<path d="M12 16V5m-4.500 4L12 4.500 16.500 9M5 15.500v2A1.500 1.500 0 0 0 6.500 19h11a1.500 1.500 0 0 0 1.500-1.500v-2"/>')};
/* 논문 표지: 안 읽음은 자는 얼굴, 읽는 중은 뜬 눈, 완독은 웃는 얼굴 */
const FACE=['<path d="M15 35q2.500 2.500 5 0M27 35q2.500 2.500 5 0M22 40h3"/>','<circle cx="17.500" cy="35" r="1.900" class="f"/><circle cx="29.500" cy="35" r="1.900" class="f"/><path d="M21.500 39.500q2 2 4 0"/>','<path d="M15 36q2.500-3.500 5 0M27 36q2.500-3.500 5 0M20 39.500q3.500 4 7 0"/>'];
const stateOf=p=>p.status===1?1:p.reads.length?2:0,STATE=['안 읽음','읽는 중','완독'];
const cover=p=>p?`<svg class="cv k${tint(p.topic)}" viewBox="0 0 42 54" aria-hidden="true"><rect x="3" y="3" width="38" height="50" rx="8" class="pg"/><rect x="1" y="1" width="38" height="48" rx="8" class="bd"/><path d="M9 1h-.500A7.500 7.500 0 0 0 1 8.500v33A7.500 7.500 0 0 0 8.500 49H9z" class="sp"/><text x="24" y="22">${nth(p)}</text><g class="fc">${FACE[stateOf(p)]}</g></svg>`:'<svg class="cv k0" viewBox="0 0 42 54" aria-hidden="true"><rect x="3" y="3" width="38" height="50" rx="8" class="pg"/><rect x="1" y="1" width="38" height="48" rx="8" class="bd"/><path d="M12 16h17M12 23h17M12 30h10" class="ln"/></svg>';
const RIM=(()=>{let d='';for(let i=0;i<=72;i++){const a=i/72*2*Math.PI,r=28+1.900*Math.cos(a*12);d+=(i?'L':'M')+(32+r*Math.sin(a)).toFixed(1)+' '+(32-r*Math.cos(a)).toFixed(1)}return d+'z'})();
const stamp=(n,c='')=>`<svg class="st ${c}" viewBox="0 0 64 64" aria-hidden="true"><path d="${RIM}" class="rim"/><circle cx="32" cy="32" r="22" class="in"/><text x="32" y="30">${n}회</text><path d="M24 38q2-2.800 4 0M36 38q2-2.800 4 0M28.500 42q3.500 3.500 7 0" class="fc"/></svg>`;
const SLEEP='<svg class="zz" viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="58" cy="73" rx="44" ry="5" class="sh"/><rect x="16" y="26" width="82" height="44" rx="12" class="b1"/><rect x="22" y="58" width="76" height="9" rx="4.500" class="b2"/><path d="M40 42q4 4 8 0M62 42q4 4 8 0M53 49h4" class="fc"/><circle cx="37" cy="48" r="3.500" class="ck"/><circle cx="73" cy="48" r="3.500" class="ck"/><path d="M92 18h8l-8 9h8M105 6h6l-6 7h6" class="fc"/></svg>';

/* ---------- 도구 ---------- */
const today=()=>key(new Date),dt=k=>{const[y,m,d]=k.split('-');return new Date(+y,m-1,+d)},add=(k,n)=>{const d=dt(k);d.setDate(d.getDate()+n);return key(d)};
const W='일월화수목금토',md=k=>{const d=dt(k);return`${d.getMonth()+1}월 ${d.getDate()}일`},full=k=>`${md(k)} ${W[dt(k).getDay()]}요일`,short=k=>{const d=dt(k);return(d.getFullYear()!==new Date().getFullYear()?d.getFullYear()+'. ':'')+`${d.getMonth()+1}. ${d.getDate()}.`};
const dur=m=>{const h=Math.floor(m/60),r=m%60;return[h&&h+'시간',(r||!h)&&r+'분'].filter(Boolean).join(' ')};
const sum=a=>a.reduce((s,x)=>s+x.min,0),nameOf=x=>paper(x.paper)?.title||x.title||'';
function tint(t){let c=D.colors[t];if(c>=1&&c<=8)return c;const used=topics().map(x=>D.colors[x]);for(c=1;c<8&&used.includes(c);)c++;return D.colors[t]=c}
let tm;function toast(msg,undo,stay){const t=$('toast');t.firstElementChild.textContent=msg;t.lastElementChild.hidden=!undo;t.hidden=false;clearTimeout(tm);if(!stay)tm=setTimeout(()=>t.hidden=true,undo?8000:4500);t.lastElementChild.onclick=()=>{t.hidden=true;undo?.()}}
let hold=0;onSave=()=>later(Math.max(1500,hold-Date.now()));
const snap=()=>{const o=JSON.stringify(D);return()=>{D=JSON.parse(o);hold=0;done()}};
function done(){render();save()}
const options=(val,none)=>`<option value="">${none}</option>`+topics().map(t=>`<optgroup label="${E(t)}">${D.papers.filter(p=>p.topic===t).map(p=>`<option value="${p.id}"${p.id===val?' selected':''}>${nth(p)}. ${E(p.title)}</option>`).join('')}</optgroup>`).join('');
const fld=(l,h)=>`<label class="fd"><span>${l}</span>${h}</label>`,inp=(id,val,x='')=>`<input id="${id}" value="${E(val??'')}" ${x}>`,NUM='inputmode="numeric" autocomplete="off"';
const seg=(name,val,opt)=>`<span class="seg" role="radiogroup">${opt.map(([k,t])=>`<label><input type="radio" name="${name}" value="${k}"${k===val?' checked':''}><span>${t}</span></label>`).join('')}</span>`;
/* 창 하나를 돌려 쓴다 */
let onOk=null,onDel=null;
function sheet(title,body,ok,del,o={}){$('sh').textContent=title;$('sbody').innerHTML=body;$('sbody').oninput=null;$('sok').textContent=o.ok||'저장';$('sok').hidden=!!o.nook;$('sdel').textContent=o.del||'삭제';$('sdel').hidden=!del;onOk=ok;onDel=del;if(!$('sheet').open)$('sheet').showModal()}
$('sform').onsubmit=e=>{e.preventDefault();if(onOk?.()!==false)$('sheet').close()};
$('sdel').onclick=()=>{$('sheet').close();onDel?.()};
$('sheet').addEventListener('close',()=>{run++;ctl?.abort()});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))e.target.closest('dialog').close()});
const yes=(t,b,ok,no)=>new Promise(r=>{$('at').textContent=t;$('ab').textContent=b;$('aok').textContent=ok;$('ano').textContent=no;let v=false;$('aok').onclick=()=>{v=true;$('ask').close()};$('ano').onclick=()=>$('ask').close();$('ask').addEventListener('close',()=>r(v),{once:true});$('ask').showModal()});

/* ---------- 읽은 기록 ---------- */
function finish(p,day){p.reads.push(day);p.reads.sort();p.page=0;p.status=0}
function apply(x){const p=paper(x.paper);if(!p)return false;p.status=1;if(x.to&&p.pages&&x.to>=p.pages)x.fin=true;if(x.fin){finish(p,x.day);return true}if(x.to)p.page=x.to;return false}
function retract(x){const p=paper(x.paper);if(!p||!x.fin)return;const i=p.reads.lastIndexOf(x.day);if(i>=0)p.reads.splice(i,1)}
/* 그날 그 논문을 읽으면 계획도 완료한다 */
function meet(x){let n=0;for(const q of D.plans)if(!q.done&&q.paper&&q.paper===x.paper&&q.day<=x.day&&(q.page?x.fin||x.to>=q.page:q.day===x.day)){q.done=true;n++}return n}
function record(){
 const r=v.rec,min=Math.min(1440,(int(r.h)||0)*60+(int(r.m)||0)),to=r.paper?int(r.to):null,text=r.text.trim(),fin=!!r.paper&&r.fin;
 if(!min&&!to&&!fin&&!text){toast('읽은 시간이나 배운 것을 적어 주세요');return $('r-m').focus()}
 const back=snap(),say=[];
 if(min||to||fin){const x={id:newId(),day:v.day,paper:r.paper,title:nameOf(r),min,to,fin};const f=apply(x);D.logs.push(x);const n=meet(x);say.push(min?`${dur(min)} 기록했어요.`:'기록했어요.');if(f)say.push(`${paper(r.paper).reads.length}번째 완독이에요!`);else if(n)say.push('계획도 완료했어요.')}
 if(text){D.notes.push({id:newId(),paper:r.paper,title:nameOf(r),day:v.day,kind:r.kind,text,done:false});if(!say.length)say.push(r.kind==='ask'?'질문을 저장했어요.':'배운 것을 저장했어요.')}
 v.rec={...NEWREC(),paper:fin?'':r.paper};done();toast(say.join(' '),()=>{v.rec=r;back()})}
function editLog(x){sheet('읽은 기록 고치기',fld('논문',`<select id="e-p">${options(x.paper,'논문 없이 읽음')}</select>`)+`<div class="two">${fld('날짜',inp('e-d',x.day,'type="date" required'))}${fld('읽은 시간 (분)',inp('e-m',x.min||'',NUM))}</div><div class="two">${fld('몇 쪽까지',inp('e-t',x.to,NUM))}<label class="ck"><input type="checkbox" id="e-f"${x.fin?' checked':''}><span>끝까지 읽었어요</span></label></div>`,
 ()=>{const back=snap(),was=JSON.stringify(x);retract(x);x.paper=$('e-p').value;x.title=nameOf(x);x.day=$('e-d').value||x.day;x.min=Math.min(1440,int($('e-m').value)||0);x.to=int($('e-t').value);x.fin=$('e-f').checked;if(JSON.stringify(x)!==was){const o=JSON.parse(was);if(x.fin||x.to!==o.to||x.paper!==o.paper)apply(x)}done();toast('기록을 고쳤어요',back)},
 ()=>{const back=snap();retract(x);D.logs.splice(D.logs.indexOf(x),1);done();toast('기록을 삭제했어요',back)})}
function editNote(x,isNew){sheet(isNew?'배운 것 적기':'배운 것 고치기',seg('e-k',x.kind,[['learn','배운 점'],['ask','질문']])+fld('내용',`<textarea id="e-x" rows="5" required>${E(x.text)}</textarea>`)+fld('논문',`<select id="e-p">${options(x.paper,'논문 없이 적기')}</select>`),
 ()=>{const t=$('e-x').value.trim();if(!t)return false;const back=snap();x.text=t;x.kind=document.querySelector('[name=e-k]:checked').value;x.paper=$('e-p').value;x.title=nameOf(x);if(isNew)D.notes.push(x);done();toast(isNew?'배운 것을 저장했어요':'배운 것을 고쳤어요',back)},
 isNew?null:()=>{const back=snap();D.notes.splice(D.notes.indexOf(x),1);done();toast('배운 것을 삭제했어요',back)})}

/* ---------- 계획 ---------- */
const span2=(a,b)=>{const o=[];for(let d=a;d<=b&&o.length<120;d=add(d,1))o.push(d);return o};
function editPlan(x,isNew){
 sheet(isNew?'계획 추가':'계획 고치기',fld('논문',`<select id="e-p">${options(x.paper,'논문 없이')}</select>`)+fld('할 일',inp('e-x',x.text,'placeholder="비워 두면 논문 제목으로 표시돼요" autocomplete="off"'))+(isNew?`<div class="two">${fld('시작하는 날',inp('e-d',x.day,'type="date" required'))}${fld('마치는 날',inp('e-e',x.day,'type="date" required'))}</div><p class="say" id="e-s"></p>`:`<div class="two">${fld('날짜',inp('e-d',x.day,'type="date" required'))}${fld('몇 쪽까지',inp('e-t',x.page,NUM))}</div>`),
 ()=>{const p=paper($('e-p').value),text=$('e-x').value.trim();if(!p&&!text){toast('논문을 고르거나 할 일을 적어 주세요');return false}const back=snap();
  if(isNew){const a=split();a.forEach(([day,page])=>D.plans.push({id:newId(),day,paper:p?.id||'',title:p?.title||'',text,page,done:false}));v.cal=a[0][0];v.month=v.cal.slice(0,7);done();return toast(a.length>1?`${a.length}일 계획을 넣었어요`:'계획을 넣었어요',back)}
  Object.assign(x,{paper:p?.id||'',title:p?.title||'',text,day:$('e-d').value||x.day,page:int($('e-t').value)});done();toast('계획을 고쳤어요',back)},
 isNew?null:()=>{const back=snap();D.plans.splice(D.plans.indexOf(x),1);done();toast('계획을 삭제했어요',back)});
 function split(){const p=paper($('e-p').value),a=$('e-d').value||x.day,b=$('e-e').value,ds=span2(a,b>a?b:a),left=p?.pages?p.pages-p.page:0;return ds.map((d,i)=>[d,ds.length>1&&left>=ds.length?p.page+Math.round(left*(i+1)/ds.length):null])}
 if(isNew){const tell=()=>{const a=split(),p=paper($('e-p').value);if($('e-e').value<$('e-d').value)$('e-e').value=$('e-d').value;$('e-s').textContent=a.length<2?'마치는 날을 늘리면 여러 날로 나눠 드려요.':a[0][1]?`남은 ${p.pages-p.page}쪽을 ${a.length}일로 나눠 하루 약 ${Math.ceil((p.pages-p.page)/a.length)}쪽씩 읽어요.`:`${a.length}일 동안 매일 넣어요.`};$('sbody').oninput=tell;tell()}else $('sbody').oninput=null}
const planRow=x=>`<li class="pl${x.done?' ok':''}"><input type="checkbox" data-c="plan" data-id="${x.id}" aria-label="완료"${x.done?' checked':''}><button data-a="plan" data-id="${x.id}"><b>${E(x.text||nameOf(x)||'계획')}</b>${x.text&&nameOf(x)||x.page?`<small>${E([x.text&&nameOf(x),x.page&&`${x.page}쪽까지`].filter(Boolean).join(' · '))}</small>`:''}</button>${paper(x.paper)?cover(paper(x.paper)):''}</li>`;

/* ---------- 화면 ---------- */
const VIEW={today:'오늘',calendar:'캘린더',papers:'논문 목록',files:'파일'},view=()=>{const h=location.hash.slice(1);return VIEW[h]?h:'today'};
const head=(t,x='')=>`<header class="hd"><h1>${t}</h1>${x}</header>`;
/* 하루 기록을 논문별로 묶는다 */
function dayLog(day){const L=D.logs.filter(x=>x.day===day),N=D.notes.filter(x=>x.day===day),ids=[...new Set([...L,...N].map(x=>x.paper&&paper(x.paper)?x.paper:'·'+(x.title||'')))];
 return ids.map(id=>{const p=paper(id),mine=x=>p?x.paper===id:!paper(x.paper)&&'·'+(x.title||'')===id,l=L.filter(mine),n=N.filter(mine);
  return`<li class="dl">${cover(p)}<div>${p?`<button class="tt" data-a="open" data-id="${p.id}">${E(p.title)}</button>`:`<b class="tt">${E(id.slice(1)||'논문 없이 읽음')}</b>`}${l.length?`<div class="pills">${l.map(x=>`<button class="pill" data-a="log" data-id="${x.id}">${[x.min&&dur(x.min),x.fin?'완독':x.to&&`${x.to}쪽까지`].filter(Boolean).join(' · ')||'읽음'}</button>`).join('')}</div>`:''}${n.map(noteLine).join('')}</div></li>`}).join('')}
const noteLine=x=>`<button class="nl${x.done?' ok':''}" data-a="note" data-id="${x.id}">${x.kind==='ask'?'<i>질문</i>':''}${E(x.text)}</button>`;
const SCREEN={
today(){const k=v.day,r=v.rec,p=paper(r.paper),is=k===today(),m=sum(D.logs.filter(x=>x.day===k)),log=dayLog(k),pl=D.plans.filter(x=>x.day===k),late=is?D.plans.filter(x=>x.day<k&&!x.done):[];
 return`<div class="td"><form class="rec" id="rec"><div class="dn"><button type="button" class="ib" data-a="day" data-n="-1" aria-label="전날">${I.l}</button><h1>${full(k)}</h1><button type="button" class="ib" data-a="day" data-n="1" aria-label="다음 날">${I.r}</button>${is?'':'<button type="button" class="lk" data-a="now">오늘로</button>'}</div>
 ${$('mascot').innerHTML}
 <div class="card">${D.papers.length?'':`<p class="hi">읽을 논문부터 추가해 보세요. 제목이나 DOI만 넣으면 저널과 저자를 찾아와요.<button type="button" class="gh" data-a="addPaper">${I.plus}첫 논문 추가</button></p>`}${fld('읽은 논문',`<select id="r-paper">${options(r.paper,'논문을 고르세요')}</select>`)}
 <fieldset><legend>읽은 시간</legend><div class="tm"><label>${inp('r-h',r.h,NUM+' maxlength="2" placeholder="0"')}<span>시간</span></label><label>${inp('r-m',r.m,NUM+' maxlength="3" placeholder="0"')}<span>분</span></label><span class="qk">${[[10,'10분'],[30,'30분'],[60,'1시간']].map(([n,t])=>`<button type="button" data-a="plus" data-n="${n}">+${t}</button>`).join('')}</span></div></fieldset>
 <div class="pgs" id="pgs"${p?'':' hidden'}><label>${inp('r-to',r.to,NUM+` maxlength="4" placeholder="${p?.page||0}"`)}<span id="r-of">${p?.pages?`/ ${p.pages}쪽까지`:'쪽까지'}</span></label><label class="ck"><input type="checkbox" id="r-fin"${r.fin?' checked':''}><span>끝까지 읽었어요</span></label></div>
 <div class="nt"><div class="nh"><label for="r-text">배운 것</label>${seg('r-kind',r.kind,[['learn','배운 점'],['ask','질문']])}</div><textarea id="r-text" rows="3" placeholder="오늘 알게 된 것을 내 말로 적어 보세요">${E(r.text)}</textarea></div>
 <button class="go">기록하기</button></div></form>
 <section class="side"><div class="tot"><span>${is?'오늘 읽은 시간':'이날 읽은 시간'}</span><strong>${dur(m)}</strong></div>
 ${log?`<ul class="dls">${log}</ul>`:`<div class="no">${SLEEP}<p>아직 기록이 없어요</p></div>`}
 ${pl.length||late.length?`<h2>${is?'오늘 계획':'이날 계획'}</h2><ul class="pls">${pl.map(planRow).join('')}</ul>${late.length?`<p class="late">지난 계획 ${late.length}개가 남아 있어요 <button class="lk" data-a="pull">오늘로 옮기기</button></p>`:''}`:''}</section></div>`},
calendar(){const[y,m]=v.month.split('-').map(Number),first=new Date(y,m-1,1),a=key(new Date(y,m-1,1-first.getDay())),n=Math.ceil((first.getDay()+new Date(y,m,0).getDate())/7)*7,ds=[...Array(n)].map((_,i)=>add(a,i)),t=today(),mine=D.logs.filter(x=>x.day.startsWith(v.month)),fins=D.papers.flatMap(p=>p.reads).filter(d=>d.startsWith(v.month)).length,k=v.cal,log=dayLog(k),pl=D.plans.filter(x=>x.day===k);
 return head(`${y===new Date().getFullYear()?'':y+'년 '}${m}월`,`<span class="mv"><button class="ib" data-a="mon" data-n="-1" aria-label="이전 달">${I.l}</button><button class="ib" data-a="mon" data-n="1" aria-label="다음 달">${I.r}</button>${v.month===t.slice(0,7)?'':'<button class="lk" data-a="mon" data-n="0">이번 달</button>'}</span><p class="hs">${sum(mine)?`<b>${dur(sum(mine))}</b> 읽었어요`:'이달에 읽은 기록이 아직 없어요'}${fins?`, 완독 <b>${fins}번</b>`:''}</p><button class="go" data-a="newPlan">${I.plus}계획 추가</button>`)+
 `<div class="cal"><div class="mo"><div class="wd">${[...W].map(x=>`<span>${x}</span>`).join('')}</div><div class="gr">${ds.map(d=>{const P=D.plans.filter(x=>x.day===d),min=sum(D.logs.filter(x=>x.day===d)),f=D.papers.flatMap(p=>p.reads.filter(r=>r===d)).length,q=D.notes.filter(x=>x.day===d).length;
  return`<div class="dy${d.startsWith(v.month)?'':' out'}${d===t?' now':''}${d===k?' on':''}" data-a="pick" data-day="${d}"><button data-a="pick" data-day="${d}" aria-label="${full(d)}${min?', '+dur(min)+' 읽음':''}${P.length?`, 계획 ${P.length}개`:''}">${dt(d).getDate()}</button>${f?stamp(f,'mini').replace('회<','<'):''}${min?`<em><span>${dur(min)}</span><span>${Math.floor(min/60)}:${n2(min%60)}</span></em>`:''}${P.slice(0,3).map(x=>`<span class="ch k${paper(x.paper)?tint(paper(x.paper).topic):0}${x.done?' ok':''}" draggable="true" data-a="plan" data-id="${x.id}">${E(x.text||nameOf(x)||'계획')}</span>`).join('')}${P.length>3?`<small>+${P.length-3}</small>`:''}</div>`}).join('')}</div></div>
 <aside class="ds"><h2>${full(k)}</h2><h3>계획</h3>${pl.length?`<ul class="pls">${pl.map(planRow).join('')}</ul>`:'<p class="say">아직 계획이 없어요</p>'}<button class="add" data-a="newPlan">${I.plus}이날 계획 추가</button><h3>읽은 기록</h3>${log?`<ul class="dls">${log}</ul>`:'<p class="say">아직 기록이 없어요</p>'}${k<=t?`<button class="add" data-a="goDay">${I.pen}이날 기록하러 가기</button>`:''}</aside></div>`},
papers(){const nt=v.tab==='notes';return head('논문 목록',`<label class="fnd">${I.find}<input id="q" type="search" placeholder="${nt?'배운 것 검색':'제목, 저자, 키워드, 배운 것 검색'}" aria-label="검색" value="${E(v.q)}"></label><button class="go" data-a="addPaper">${I.plus}논문 추가</button>`)+
 `<div class="bar"><span class="tabs"><button data-a="tab" data-k="papers" aria-pressed="${!nt}">논문 <b>${D.papers.length}</b></button><button data-a="tab" data-k="notes" aria-pressed="${nt}">배운 것 <b>${D.notes.length}</b></button></span><span class="chips" id="chips"></span></div><div id="body"></div>`},
files(){const n=D.papers.reduce((s,p)=>s+p.files.length,0),lay=layout();return head('파일',`<p class="hs">${n?`원본 파일 <b>${n}개</b>가 목록 순서대로 들어 있어요`:'논문 원본을 올리면 목록 순서대로 폴더에 정리해요'}</p>`)+
 `<div id="fold"></div><button class="dz" data-a="up">${I.up2}<b>논문 파일을 여기에 끌어다 놓으세요</b><span>여러 개를 한꺼번에 올리면 어떤 논문인지 찾아서 넣어요</span></button>
 <div class="fds">${topics().map((t,i)=>`<section class="fo k${tint(t)}"><h2><span>${n2(i+1)} ${E(t)}</span></h2><ul>${D.papers.filter(p=>p.topic===t).map(p=>p.files.length?p.files.map(f=>`<li data-pid="${p.id}"><button class="fn" data-a="see" data-id="${f.id}">${E(lay.get(f.id).name)}</button><small>${mb(f.size)}</small><button class="ib" data-a="rmFile" data-id="${f.id}" aria-label="파일 빼기">${I.x}</button></li>`).join(''):`<li class="un" data-pid="${p.id}"><span>${n2(nth(p))} ${E(p.title)}</span><button class="lk" data-a="up" data-id="${p.id}">올리기</button></li>`).join('')}</ul></section>`).join('')||`<div class="no">${SLEEP}<p>논문을 먼저 추가해 주세요</p></div>`}</div>`}
};
const mb=n=>n>=1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB';

/* 논문 목록의 왼쪽 목록과 오른쪽 상세 */
const hay=p=>[p.title,p.authors,p.journal,p.year,p.topic,p.summary,p.body,p.memo,p.kw.join(' '),...D.notes.filter(n=>n.paper===p.id).map(n=>n.text)].join(' ').toLowerCase();
const FIL=[['','전체',()=>true],['1','읽는 중',p=>stateOf(p)===1],['0','안 읽음',p=>stateOf(p)===0],['2','완독',p=>p.reads.length>0],['s','중요',p=>p.star]];
const prog=p=>p.status===1?`${p.reads.length?`${p.reads.length+1}회독 중`:'읽는 중'}${p.page?` · ${p.page}${p.pages?` / ${p.pages}`:''}쪽`:''}`:STATE[stateOf(p)];
function rowOf(p){const n=D.notes.filter(x=>x.paper===p.id).length;return`<li class="row${p.id===v.sel?' on':''}" draggable="true" data-id="${p.id}"><button class="op" data-a="open" data-id="${p.id}">${cover(p)}<span class="tx"><b>${E(p.title)}</b><small>${E([p.journal,p.year].filter(Boolean).join(' · '))}</small>${p.kw.length?`<span class="kws">${p.kw.slice(0,3).map(k=>`<i>${E(k)}</i>`).join('')}</span>`:''}<span class="mt"><i>${prog(p)}</i>${n?`<i>${I.note}${n}</i>`:''}${p.files.length?`<i>${I.clip}${p.files.length}</i>`:''}</span></span>${p.reads.length?stamp(p.reads.length):''}</button><button class="ib sr" data-a="star" data-id="${p.id}" aria-label="중요 표시" aria-pressed="${p.star}">${I.star}</button></li>`}
function paintList(){
 const q=v.q.trim().toLowerCase();
 if(v.tab==='notes'){const F=[['all','전체',()=>true],['learn','배운 점',x=>x.kind==='learn'],['ask','안 풀린 질문',x=>x.kind==='ask'&&!x.done]];$('chips').innerHTML=F.map(([k,t,f])=>`<button data-a="nk" data-k="${k}" aria-pressed="${v.nk===k}">${t} ${D.notes.filter(f).length}</button>`).join('');
  const f=F.find(x=>x[0]===v.nk)[2],a=D.notes.filter(x=>f(x)&&(!q||(x.text+' '+nameOf(x)).toLowerCase().includes(q))),ps=D.papers.filter(p=>a.some(x=>x.paper===p.id)),rest=a.filter(x=>!paper(x.paper));
  const G=(p,l)=>`<section class="ng"><div class="nw">${cover(p)}${p?`<button class="tt" data-a="open" data-id="${p.id}">${E(p.title)}</button>`:'<b class="tt">논문 없이 적은 것</b>'}</div><div class="ns">${l.sort((a,b)=>b.day.localeCompare(a.day)).map(x=>noteCard(x,p)).join('')}</div></section>`;
  $('body').innerHTML=a.length?ps.map(p=>G(p,a.filter(x=>x.paper===p.id))).join('')+(rest.length?G(null,rest):''):`<div class="no">${SLEEP}<p>${D.notes.length?'맞는 내용이 없어요':'배운 것을 적으면 논문별로 모여요'}</p></div>`;return}
 $('chips').innerHTML=FIL.map(([k,t,f])=>`<button data-a="only" data-k="${k}" aria-pressed="${v.only===k}">${t} ${D.papers.filter(f).length}</button>`).join('');
 const f=(FIL.find(x=>x[0]===v.only)||FIL[0])[2],a=D.papers.filter(p=>f(p)&&(!q||hay(p).includes(q)));
 $('body').innerHTML=`<div class="two-p"><div class="ls" id="ls">${a.length?topics().filter(t=>a.some(p=>p.topic===t)).map(t=>`<section><h2><i class="dot k${tint(t)}"></i>${E(t)}<button class="ib" data-a="topic" data-k="${E(t)}" aria-label="${E(t)} 주제 고치기">${I.pen}</button></h2><ul>${a.filter(p=>p.topic===t).map(rowOf).join('')}</ul></section>`).join(''):`<div class="no">${SLEEP}<p>${D.papers.length?'맞는 논문이 없어요':'첫 논문을 추가해 보세요'}</p></div>`}</div><div class="dt" id="dt"></div></div>`;paintDetail()}
const noteCard=(x,p)=>`<article class="nc k${p?tint(p.topic):0}${x.done?' ok':''}"><button data-a="note" data-id="${x.id}">${x.kind==='ask'?'<i>질문</i>':''}<span>${E(x.text)}</span><small>${short(x.day)}</small></button>${x.kind==='ask'?`<label class="ck"><input type="checkbox" data-c="solve" data-id="${x.id}"${x.done?' checked':''}><span>해결했어요</span></label>`:''}</article>`;
const area=(k,l,p,ph='')=>`<label class="ar"><span>${l}</span><textarea rows="1" data-f="${k}" id="f-${k}" placeholder="${ph}">${E(p[k])}</textarea></label>`;
function paintDetail(){const el=$('dt');if(!el)return;const p=paper(v.sel);document.body.classList.toggle('det',!!p&&view()==='papers'&&v.tab==='papers');if(!p){el.innerHTML=`<div class="no">${SLEEP}<p>논문을 고르면 여기에 펼쳐져요</p></div>`;return}
 const L=D.logs.filter(x=>x.paper===p.id).sort((a,b)=>b.day.localeCompare(a.day)),N=D.notes.filter(x=>x.paper===p.id).sort((a,b)=>b.day.localeCompare(a.day)),i=nth(p),last=D.papers.filter(x=>x.topic===p.topic).length;
 el.innerHTML=`<div class="top k${tint(p.topic)}"><div class="tb"><button class="ib" data-a="close" aria-label="닫기">${I.x}</button><span></span><button class="ib" data-a="move" data-n="-1" aria-label="위로 옮기기"${i<2?' disabled':''}>${I.up}</button><button class="ib" data-a="move" data-n="1" aria-label="아래로 옮기기"${i===last?' disabled':''}>${I.dn}</button><button class="ib" data-a="edit" aria-label="논문 정보 고치기">${I.pen}</button></div><div class="tp">${cover(p)}<div><h2>${E(p.title)}</h2><p>${E(by(p))}</p><p>${E([p.journal,p.year,p.cites!=null&&`인용 ${num(p.cites)}`].filter(Boolean).join(' · '))}</p></div></div>
 <button class="kws kb" data-a="kw" aria-label="${p.kw.length?`키워드 ${E(p.kw.join(', '))}. 고치기`:'키워드 추가'}">${p.kw.length?p.kw.map(k=>`<i>${E(k)}</i>`).join('')+I.pen:`<i>${I.plus}키워드 추가</i>`}</button>
 <div class="ac">${p.files.length?`<button class="go" data-a="see" data-id="${p.files[0].id}">원본 열기</button>`:`<button class="go" data-a="up" data-id="${p.id}">${I.up2}원본 올리기</button>`}${link(p)?`<a class="gh" href="${E(link(p))}" target="_blank" rel="noopener">논문 페이지</a>`:''}<button class="gh" data-a="readNow">읽은 시간 적기</button></div></div>
 <section class="fin"><div class="sts">${p.reads.map((d,j)=>`<button data-a="stamp" data-n="${j}" aria-label="${j+1}번째 완독">${stamp(j+1)}<small>${d?short(d):'날짜 없음'}</small></button>`).join('')}<button class="ns1" data-a="finish"><span>${I.plus}</span><small>완독 추가</small></button></div><div class="pr"><p><b>${prog(p)}</b>${L.length?`<span>모두 ${dur(sum(L))} 읽음</span>`:''}</p><div class="mt2"><u style="width:${p.pages?Math.min(100,(p.page||(stateOf(p)===2?p.pages:0))/p.pages*100):0}%"></u></div><p class="pp"><label>읽은 쪽 ${inp('d-page',p.page||'',NUM+' maxlength="4" placeholder="0"')}</label><label>전체 ${inp('d-pages',p.pages,NUM+' maxlength="4" placeholder="?"')}</label></p></div></section>
 <section><h3>배운 것</h3><form id="nf"><textarea id="n-x" rows="2" placeholder="이 논문에서 배운 것을 적어 보세요">${E(v.draft[p.id]||'')}</textarea><div><button type="button" class="gh" data-a="addNote" data-k="ask">질문으로 저장</button><button class="go">배운 점 저장</button></div></form>${N.length?`<div class="ns">${N.map(x=>noteCard(x,p)).join('')}</div>`:''}</section>
 <section class="my"><h3>내 정리</h3>${area('summary','요약',p,'한 줄로 줄이면?')}${area('body','내용',p,'방법, 결과, 그림 설명')}${area('memo','메모',p,'더 찾아볼 것')}${p.abstract?`<details><summary>초록 보기</summary><p>${E(p.abstract)}</p></details>`:''}</section>
 ${p.files.length?`<section><h3>원본 파일</h3><ul class="fl">${p.files.map(f=>`<li><button class="fn" data-a="see" data-id="${f.id}">${E(f.name)}</button><small>${mb(f.size)}</small><button class="ib" data-a="rmFile" data-id="${f.id}" aria-label="파일 빼기">${I.x}</button></li>`).join('')}</ul><button class="add" data-a="up" data-id="${p.id}">${I.plus}보충 자료 추가</button></section>`:''}
 ${L.length?`<section><h3>읽은 기록</h3><ul class="lg">${L.map(x=>`<li><button data-a="log" data-id="${x.id}"><span>${short(x.day)}</span><b>${x.min?dur(x.min):'읽음'}</b><span>${x.fin?'완독':x.to?`${x.to}쪽까지`:''}</span></button></li>`).join('')}</ul></section>`:''}`;
 el.querySelectorAll('textarea').forEach(grow)}
const grow=t=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px'};
/* 파일 화면의 폴더 연결 상태 */
function paintFolder(){const e=$('fold');if(!e)return;const n=D.papers.some(p=>p.files.length);
 const[c,t,s,b]=!FS?['zip',PC?'이 브라우저는 폴더 연결을 못 해요':'이 링크는 화면을 미리 보는 용도예요',PC?'컴퓨터의 Chrome이나 Edge로 열면 내 PC 폴더에 바로 정리돼요.':'PC용 파일에서는 내 PC 폴더에 바로 정리돼요. 여기서는 정리된 폴더를 압축 파일로 받을 수 있어요.',n?['zip','폴더째 받기']:null]:
  fst==='ok'?['ok',`내 PC의 "${root.name}" 폴더와 연결돼 있어요`,syncing?'폴더를 정리하는 중이에요…':stuck?`다른 프로그램에서 열려 있는 파일 ${stuck}개는 옮기지 못했어요. 닫은 뒤 다시 정리해 주세요.`:lost?`파일 ${lost}개를 찾지 못했어요. 다시 올려 주세요.`:'목록 순서를 바꾸면 폴더와 파일 이름도 따라 바뀌어요.',['tidy','지금 다시 정리'],['folder','폴더 바꾸기']]:
  fst==='ask'?['ask',`"${root.name}" 폴더 사용을 다시 허용해 주세요`,'브라우저를 새로 열면 한 번 더 확인해요. 그동안 바뀐 순서도 바로 정리돼요.',['allow','폴더 다시 연결']]:
  ['none','내 PC에 정리할 폴더를 골라 주세요','빈 폴더를 하나 만들어 고르면, 올린 파일을 주제별 폴더에 순서대로 넣어 드려요.',['folder','폴더 고르기']];
 const more=arguments,btn=[];[b,FS&&fst==='ok'?['folder','폴더 바꾸기']:null].filter(Boolean).forEach(([a,l],i)=>btn.push(`<button class="${i?'gh':'go'}" data-a="${a}"${syncing?' disabled':''}>${l}</button>`));
 e.className='fb '+c;e.innerHTML=`<div><b>${E(t)}</b><p>${E(s)}</p></div><span>${btn.join('')}</span>`}
function render(){
 topics().forEach(tint);const k=view(),t=today();if(v.on!==t){v.on=t;v.day=t;v.cal=t;v.month=t.slice(0,7)}if(!paper(v.rec.paper))v.rec.paper='';
 const f=document.activeElement,id=f?.id,at=f&&'selectionStart'in f?f.selectionStart:null,top=$('ls')?.scrollTop,dtop=$('dt')?.scrollTop,seen=main.dataset.sel;
 for(const a of $('nav').children)a.toggleAttribute('aria-current',a.hash==='#'+k);main.className='v-'+k;main.innerHTML=SCREEN[k]();if(k==='papers')paintList();else document.body.classList.remove('det');if(k==='files')paintFolder();
 if(top&&$('ls'))$('ls').scrollTop=top;if(dtop&&$('dt')&&seen===v.sel)$('dt').scrollTop=dtop;main.dataset.sel=v.sel||'';
 if(id&&$(id)&&!document.querySelector('dialog[open]')){$(id).focus({preventScroll:true});if(at!=null)try{$(id).setSelectionRange(at,at)}catch{}}keep()}
const main=$('main'),go=k=>{if(view()===k)render();else location.hash=k};
addEventListener('hashchange',()=>{render();scrollTo(0,0);main.focus({preventScroll:true})});
function open(id){v.sel=id;v.tab='papers';const p=paper(id);if(p&&!(FIL.find(x=>x[0]===v.only)||FIL[0])[2](p))v.only='';go('papers');if($('dt'))$('dt').scrollTop=0;requestAnimationFrame(()=>document.querySelector('.row.on')?.scrollIntoView({block:'nearest'}))}

/* ---------- 누르기 ---------- */
const byId=(k,id)=>D[k].find(x=>x.id===id),fileOf=id=>{for(const p of D.papers){const f=p.files.find(f=>f.id===id);if(f)return{p,f}}};
const A={
 day(d){v.day=add(v.day,+d.n);render()},now(){v.day=today();render()},
 plus(d){const m=(int(v.rec.h)||0)*60+(int(v.rec.m)||0)+ +d.n;v.rec.h=Math.floor(m/60)||'';v.rec.m=m%60||'';$('r-h').value=v.rec.h;$('r-m').value=v.rec.m;keep()},
 log(d){editLog(byId('logs',d.id))},note(d){editNote(byId('notes',d.id))},plan(d){editPlan(byId('plans',d.id))},
 newPlan(){editPlan({day:v.cal||today(),paper:'',text:''},true)},
 pull(){const back=snap(),t=today();D.plans.forEach(x=>{if(x.day<t&&!x.done)x.day=t});done();toast('지난 계획을 오늘로 옮겼어요',back)},
 mon(d){if(d.n==='0'){v.month=today().slice(0,7);v.cal=today()}else{const[y,m]=v.month.split('-');v.month=key(new Date(+y,m-1+ +d.n,1)).slice(0,7);v.cal=v.month===today().slice(0,7)?today():v.month+'-01'}render()},
 pick(d){v.cal=d.day;if(!d.day.startsWith(v.month))v.month=d.day.slice(0,7);render();if(innerWidth<=900)document.querySelector('.ds').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'})},
 goDay(){v.day=v.cal;go('today')},
 tab(d){v.tab=d.k;render()},only(d){v.only=d.k;paintList();keep()},nk(d){v.nk=d.k;paintList();keep()},
 open(d){open(d.id)},close(){v.sel=null;render()},
 star(d){const p=paper(d.id);p.star=!p.star;done()},
 move(d){const p=paper(v.sel),a=D.papers,i=a.indexOf(p),j=i+ +d.n;if(a[j]?.topic!==p.topic)return;[a[i],a[j]]=[a[j],a[i]];done()},
 finish(){const p=paper(v.sel),back=snap();finish(p,today());done();toast(`${p.reads.length}번째 완독이에요!`,back)},
 stamp(d){const p=paper(v.sel),i=+d.n;sheet(`${i+1}번째 완독`,fld('완독한 날짜',inp('e-d',p.reads[i],'type="date"')),()=>{const back=snap();p.reads[i]=$('e-d').value;p.reads.sort();done();toast('완독한 날짜를 바꿨어요',back)},()=>{const back=snap(),day=p.reads[i];p.reads.splice(i,1);const l=D.logs.find(x=>x.paper===p.id&&x.fin&&x.day===day);if(l)l.fin=false;done();toast('완독 표시를 지웠어요',back)})},
 readNow(){v.rec.paper=v.sel;v.day=today();go('today');$('r-m')?.focus()},
 addNote(d){const p=paper(v.sel),t=$('n-x').value.trim();if(!t)return $('n-x').focus();const back=snap();D.notes.push({id:newId(),paper:p.id,title:p.title,day:today(),kind:d.k||'learn',text:t,done:false});delete v.draft[p.id];$('n-x').value='';done();toast(d.k==='ask'?'질문을 저장했어요':'배운 것을 저장했어요',()=>{v.draft[p.id]=t;back()})},
 kw(){editKw(paper(v.sel))},edit(){editPaper(paper(v.sel))},addPaper(){showAdd()},
 topic(d){const t=d.k,ts=topics(),i=ts.indexOf(t);sheet('주제 고치기',fld('주제 이름',inp('e-x',t,'required autocomplete="off"'))+`<fieldset><legend>색</legend><div class="sw">${[1,2,3,4,5,6,7,8].map(c=>`<label class="k${c}"><input type="radio" name="e-c" value="${c}"${c===tint(t)?' checked':''} aria-label="색 ${c}"><i></i></label>`).join('')}</div></fieldset>`+fld('목록에서의 순서',`<select id="e-o">${ts.map((_,j)=>`<option${j===i?' selected':''}>${j+1}</option>`).join('')}</select>`),
  ()=>{const x=$('e-x').value.trim();if(!x)return false;const back=snap(),o=ts.filter(y=>y!==t);o.splice($('e-o').value-1,0,t);D.papers=o.flatMap(y=>D.papers.filter(p=>p.topic===y));D.papers.forEach(p=>{if(p.topic===t)p.topic=x});if(x!==t)delete D.colors[t];if(x===t||!ts.includes(x))D.colors[x]=+document.querySelector('[name=e-c]:checked').value;D.papers=group(D.papers);done();toast('주제를 고쳤어요',back)})},
 up(d){choose(d.id)},
 see(d){view1(d.id)},
 rmFile(d){const{p,f}=fileOf(d.id),back=snap();p.files.splice(p.files.indexOf(f),1);D.trash.push(f.id);hold=Date.now()+9000;done();toast(fst==='ok'?`파일을 뺐어요. PC에서는 "${AWAY}" 폴더로 옮겨요.`:'파일을 뺐어요',back)},
 async folder(){let h;try{h=await showDirectoryPicker({mode:'readwrite',id:'papers'})}catch(e){if(e.name!=='AbortError')toast('이 폴더는 쓸 수 없어요. 문서 폴더 안에 새 폴더를 만들어 골라 주세요.');return}await connect(h).catch(oops)},
 async allow(){await connect(root).catch(oops)},tidy(){sync(true)},
 async zip(){try{toast('폴더를 압축하는 중이에요',null,true);const a=[];for(const[id,w]of layout()){const b=await getBlob(id);if(b)a.push([w.dir+'/'+w.name,b])}await saveFile('논문 정리.zip',await zip(a));toast('정리한 폴더를 받았어요')}catch(e){console.error(e);toast(e.msg||(e.code==='declined'?'내려받기를 취소했어요':'압축 파일을 만들지 못했어요. 파일 수를 줄여 다시 해 보세요.'))}}
};
const oops=e=>{console.error(e);fst=root?'ask':'none';paintFolder();toast('폴더에 연결하지 못했어요. 다른 폴더로 다시 해 보세요.')};
main.onclick=e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;A[b.dataset.a](b.dataset,b)};
main.onchange=e=>{const t=e.target,d=t.dataset;
 if(d.c==='plan'){byId('plans',d.id).done=t.checked;done()}
 else if(d.c==='solve'){byId('notes',d.id).done=t.checked;done();if(t.checked)toast('궁금했던 걸 풀었네요!')}
 else if(t.id==='r-paper'){v.rec.paper=t.value;v.rec.to='';v.rec.fin=false;render()}
 else if(t.id==='r-fin'){v.rec.fin=t.checked;keep()}
 else if(t.name==='r-kind'){v.rec.kind=t.value;keep()}
 else if(t.id==='d-page'||t.id==='d-pages'){const p=paper(v.sel),n=int(t.value);if(t.id==='d-pages')p.pages=n||null;else if(p.pages&&n>=p.pages){finish(p,today());toast(`${p.reads.length}번째 완독이에요!`)}else{p.page=n||0;p.status=n?1:p.reads.length?0:p.status}done()}};
main.oninput=e=>{const t=e.target,p=paper(v.sel);
 if(t.id==='q'){v.q=t.value;paintList();keep()}
 else if(/^r-(h|m|to|text)$/.test(t.id)){v.rec[t.id.slice(2)]=t.value;keep()}
 else if(t.id==='n-x'){v.draft[p.id]=t.value;grow(t);keep()}
 else if(t.dataset.f){const k=t.dataset.f;p[k]=t.value;grow(t);clearTimeout(typeT);typeT=setTimeout(()=>save(),250)}};
let typeT;addEventListener('pagehide',()=>{if(typeT)save(true)});
main.onsubmit=e=>{e.preventDefault();e.target.id==='nf'?A.addNote({}):record()};
main.onkeydown=e=>{if(e.key==='Enter'&&(e.target.id==='d-page'||e.target.id==='d-pages'))e.target.blur()};

/* ---------- 끌어 옮기기: 논문 순서, 계획 날짜, 원본 파일 ---------- */
let drag=null;const mark=(el,c)=>{document.querySelectorAll('.bf,.af,.ov').forEach(x=>x.classList.remove('bf','af','ov'));if(el)el.classList.add(c)};
const hasFile=e=>e.dataTransfer?.types.includes('Files');
main.ondragstart=e=>{const r=e.target.closest?.('.row'),c=e.target.closest?.('.ch');if(!r&&!c)return;drag=r?{row:r.dataset.id}:{plan:c.dataset.id};e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','')};
document.ondragend=()=>{drag=null;mark()};
document.ondragover=e=>{if(hasFile(e)){e.preventDefault();e.dataTransfer.dropEffect='copy';mark(e.target.closest?.('.row,.dt,[data-pid],.dz')||main,'ov');return}if(!drag)return;
 const el=e.target.closest(drag.row?'.row':'.dy');if(!el)return mark();e.preventDefault();if(drag.row){const b=el.getBoundingClientRect();mark(el,e.clientY<b.top+b.height/2?'bf':'af')}else mark(el,'ov')};
document.ondragleave=e=>{if(!e.relatedTarget)mark()};
document.ondrop=e=>{const el=e.target;if(hasFile(e)){e.preventDefault();mark();const id=el.closest?.('.row')?.dataset.id||el.closest?.('[data-pid]')?.dataset.pid||(el.closest?.('.dt')&&v.sel);intake([...e.dataTransfer.files],id||null);return}
 if(!drag)return;e.preventDefault();const back=snap();
 if(drag.plan){const d=el.closest('.dy');if(d){byId('plans',drag.plan).day=d.dataset.day;done();toast(`${md(d.dataset.day)}로 옮겼어요`,back)}}
 else{const r=el.closest('.row'),p=paper(drag.row),q=paper(r?.dataset.id);if(q&&q!==p){const af=r.classList.contains('af');D.papers.splice(D.papers.indexOf(p),1);p.topic=q.topic;D.papers.splice(D.papers.indexOf(q)+(af?1:0),0,p);done();toast(fst==='ok'&&D.papers.some(p=>p.files.length)?'순서를 바꿨어요. 폴더도 다시 정리해요.':'순서를 바꿨어요',back)}}drag=null;mark()};

/* ---------- 원본 파일 ---------- */
function choose(pid){const i=$('file');i.value='';i.onchange=()=>i.files.length&&intake([...i.files],pid);i.click()}
async function attach(p,file){if(p.files.some(f=>f.name===file.name&&f.size===file.size))return false;const id=newId();await putBlob(id,file.slice(0,file.size,file.type));p.files.push({id,name:file.name,size:file.size,type:file.type});return true}
async function intake(files,pid){
 files=files.filter(f=>f.size);if(!files.length)return toast('올릴 수 있는 파일이 없어요. 폴더 말고 파일을 골라 주세요.');toast('파일을 살펴보는 중이에요',null,true);
 let n=0,same=0;const rest=[],put=async(p,f)=>{(await attach(p,f))?n++:same++};
 try{for(const f of files){if(pid){await put(paper(pid),f);continue}const g=await guess(f);if(g.p)await put(g.p,f);else rest.push({f,c:g.c})}}catch(e){console.error(e);done();return toast(e.name==='QuotaExceededError'?'브라우저 저장 공간이 부족해요. PC 공간을 비운 뒤 다시 올려 주세요.':'파일을 저장하지 못했어요. 다시 올려 주세요.')}
 done();const tell=()=>toast([n&&`파일 ${n}개를 논문에 넣었어요`,same&&`${same}개는 이미 올린 파일이에요`].filter(Boolean).join('. ')||'올린 파일이 없어요');
 if(mem&&n)return toast('이 화면에서는 파일이 창을 닫을 때까지만 남아요');
 if(!rest.length)return tell();$('toast').hidden=true;
 sheet('어떤 논문의 파일인가요?',`<div class="asg">${rest.map(({f},i)=>`<label class="fd"><span>${E(f.name)}</span><select id="a-${i}"><option value="new">새 논문으로 추가</option>${options('','올리지 않기').replace('value=""','value="no"')}</select></label>`).join('')}</div>`+fld('새 논문의 주제',inp('a-t',v.add[1]||topics()[0]||'','list="tl"'))+dl1(),()=>{
  const sel=rest.map((_,i)=>$('a-'+i).value),topic=$('a-t').value.trim()||'미분류';(async()=>{const fresh=[];
   for(const[i,{f,c}]of rest.entries()){if(sel[i]==='no')continue;let p=paper(sel[i]);if(!p){const x=norm({topic,title:c.title||clean(f.name),doi:c.dois.size===1?[...c.dois][0]:''});p=twin(x);if(!p){D.papers.push(p=x);fresh.push(p)}}await put(p,f)}
   done();tell();if(PC)for(const p of fresh){try{const m=(await find(p.doi||p.title))[0];if(m&&(p.doi||alike(p.title,m.title)>.88||cut(p.title,m.title))){const o=paper(p.id);if(o){fill(o,m);o.title=m.title;done()}}}catch{}}
  })().catch(e=>{console.error(e);toast('파일을 저장하지 못했어요. 다시 올려 주세요.')})},null,{ok:'넣기'})}
const dl1=()=>`<datalist id="tl">${topics().map(t=>`<option value="${E(t)}">`).join('')}</datalist>`;
async function view1(id){const{f}=fileOf(id);let b=null;if(fst==='ok'){const a=(await getMeta('at')||{})[id];if(a?.name)b=await diskFile(a)}b||=await getBlob(id).catch(()=>null);
 if(!b)return toast(fst==='ask'?'파일 화면에서 폴더를 다시 연결하면 열 수 있어요':'파일을 찾지 못했어요. 다시 올려 주세요.');
 const pdf=/\.pdf$/i.test(f.name),u=URL.createObjectURL(pdf?new Blob([b],{type:"application/pdf"}):b);setTimeout(()=>URL.revokeObjectURL(u),36e5);
 if(pdf&&navigator.pdfViewerEnabled!==false&&window.open(u,'_blank'))return;if(!PC)return saveFile(f.name,b).catch(e=>toast(e.msg||'이 화면에서는 파일을 열 수 없어요'));const a=document.createElement('a');a.href=u;a.download=f.name;a.click()}

/* ---------- 논문 정보 고치기와 추가 ---------- */
function editPaper(p){sheet('논문 정보',fld('제목',`<textarea id="e-title" rows="2" required>${E(p.title)}</textarea>`)+fld('저자 (세미콜론으로 구분)',`<textarea id="e-authors" rows="2">${E(p.authors)}</textarea>`)+`<div class="two">${fld('저널',inp('e-journal',p.journal))}${fld('주제',inp('e-topic',p.topic,'list="tl"'))}${fld('연도',inp('e-year',p.year,NUM))}${fld('인용수',inp('e-cites',p.cites,NUM))}${fld('DOI',inp('e-doi',p.doi))}${fld('링크',inp('e-url',p.url,'type="url"'))}</div>${dl1()}${CAN()?`<button type="button" class="add" id="e-find">${I.find}빈칸 자동으로 채우기</button>`:''}`,
 ()=>{const back=snap(),t=$('e-title').value.trim();if(!t)return false;p.title=t;for(const k of['authors','journal'])p[k]=$('e-'+k).value.trim();p.topic=$('e-topic').value.trim()||'미분류';p.year=int($('e-year').value);p.cites=int($('e-cites').value);p.doi=bareDoi($('e-doi').value);p.url=webUrl($('e-url').value.trim());D.papers=group(D.papers);done();toast('논문 정보를 고쳤어요',back);fillKw()},
 ()=>{const back=snap();for(const k of['logs','notes','plans'])D[k].forEach(x=>{if(x.paper===p.id)x.title=p.title});D.trash.push(...p.files.map(f=>f.id));D.papers.splice(D.papers.indexOf(p),1);v.sel=null;hold=Date.now()+9000;done();toast('논문을 목록에서 뺐어요. 읽은 기록과 배운 것은 남아 있어요.',()=>{v.sel=p.id;back()})},{del:'목록에서 빼기'});
 if($('e-find'))$('e-find').onclick=()=>showAdd(p)}
function editKw(p){sheet('키워드',fld('쉼표로 나눠 적어요',`<textarea id="e-kw" rows="3">${E(p.kw.join(', '))}</textarea>`)+(CAN()?`<button type="button" class="add" id="e-auto">${I.find}자동으로 찾아 넣기</button><p class="say" id="e-say" aria-live="polite"></p>`:''),
 ()=>{const back=snap(),o=paper(p.id);o.kw=words($('e-kw').value.split(/[,，\n]/));o.kwt=true;done();toast('키워드를 고쳤어요',back)});
 const b=$('e-auto');if(b)b.onclick=async()=>{const t=$('e-kw'),s=$('e-say');b.disabled=true;s.textContent='키워드를 찾는 중이에요…';let r;
  try{const m=(await find(p.doi||p.title))[0],k=m&&(p.doi||alike(p.title,m.title)>.88||cut(p.title,m.title))?m.kw||[]:[],had=words(t.value.split(/[,，\n]/)),all=words([...had,...k]);r=all.length>had.length?`${all.length-had.length}개를 찾아 넣었어요. 저장을 눌러 주세요.`:k.length?'찾은 키워드가 이미 다 들어 있어요.':'이 논문의 키워드를 찾지 못했어요. 직접 적어 주세요.';t.value=all.join(', ')}
  catch(e){r=SAY[e.code]||'지금은 찾지 못했어요. 잠시 뒤에 다시 눌러 주세요.'}b.disabled=false;s.textContent=r}}
let hits=[],target=null,run=0;
const SAY={not_granted:'Claude 사용을 허용해야 찾을 수 있어요. 페이지를 새로고침한 뒤 다시 눌러 주세요.',sampling_disabled:'이 계정에서는 Claude로 찾을 수 없어요.',web_search_unavailable:'이 계정에서는 웹 검색을 쓸 수 없어요.',rate_limited:'Claude 사용 한도에 걸렸어요. 나중에 다시 찾아보세요.',session_expired:'Claude에 다시 로그인한 뒤 찾아보세요.'};
function showAdd(into=null){target=into;run++;hits=[];
 sheet(into?'빈칸 자동으로 채우기':'논문 추가',fld('논문 제목이나 DOI',`<textarea id="a-x" rows="2" required placeholder="붙여 넣으면 저널과 저자를 찾아와요">${E(into?into.doi||into.title:v.add[0])}</textarea>`)+(into?'':fld('주제',inp('a-t',v.add[1]||topics()[0]||'','list="tl" autocomplete="off"'))+dl1())+`<div id="found" aria-live="polite"></div>${into||!CAN()?'':'<button type="button" class="add" id="a-only">찾지 않고 제목만 추가</button>'}`,
 ()=>{if(CAN()){search();return false}return titleOnly()},null,{ok:CAN()?'찾기':'추가'});
 $('sbody').oninput=()=>{if(!target)v.add=[$('a-x').value,$('a-t').value];keep()};
 if($('a-only'))$('a-only').onclick=()=>{if(titleOnly()!==false)$('sheet').close()};if(into)search()}
const topicIn=()=>$('a-t').value.trim()||'미분류';
function put(p){const t=p.topic;D.papers.push(p);v.add=['',t];v.only=v.q='';D.papers=group(D.papers);save();open(p.id);render();toast('목록에 넣었어요')}
function titleOnly(){const t=$('a-x').value.trim();if(!t){$('a-x').focus();return false}const x=norm({topic:topicIn(),title:t,doi:bareDoi(t)}),had=twin(x);if(had){open(had.id);return toast('이미 있는 논문이라 바로 열었어요')}put(x)}
async function search(){
 const t=$('a-x').value.trim(),me=++run;if(!t)return;$('found').innerHTML=`<p class="say">${PC?'논문을 찾는 중이에요…':'Claude가 웹에서 찾는 중이에요. 조금 걸릴 수 있어요…'}</p>`;
 try{const a=await find(t);if(me!==run)return;hits=a;
  $('found').innerHTML=a.length?'<h3>맞는 논문을 고르세요</h3>'+a.map((x,i)=>{const had=!target&&twin(x);return`<button type="button" class="hit" data-i="${i}"><b>${E(x.title)}</b><span>${[by(x),x.journal,x.year,x.cites!=null&&'인용 '+num(x.cites)].filter(Boolean).map(E).join(' · ')}</span>${had?'<em>이미 목록에 있어요. 누르면 열려요</em>':''}</button>`}).join(''):'<p class="say">찾지 못했어요. 제목을 조금 줄이거나 DOI로 찾아보세요.</p>';
  for(const b of $('found').querySelectorAll('.hit'))b.onclick=()=>{const x=hits[b.dataset.i],topic=$('a-t')?.value.trim()||'미분류';$('sheet').close();if(target){const back=snap(),p=paper(target.id);fill(p,x);p.title=x.title;done();return toast('논문 정보를 채웠어요',back)}const had=twin(x);if(had)return open(had.id);put(norm({...x,topic}))}
 }catch(e){if(me===run)$('found').innerHTML=`<p class="say">${SAY[e.code]||(!PC?'지금은 찾지 못했어요. 잠시 뒤에 다시 찾아보세요.':navigator.onLine===false?'인터넷에 연결되어 있지 않아요.':'논문 DB에 연결하지 못했어요. 조회가 몰리면 잠시 막히기도 하니 1분쯤 뒤에 다시 찾아보세요.')}</p>`}}

/* ---------- 시작 ---------- */
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue&&load())render()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&v.on!==today())render()});
if(!PC)window.claude?.use?.('sample').then(async s=>{if((await s?.limits())?.webSearch)ask=s}).catch(()=>{});
if(!v.sel&&innerWidth>900)v.sel=(D.papers.find(p=>stateOf(p)===1)||D.papers[0])?.id||null;
render();fillKw();wake().then(()=>setTimeout(()=>sweep().catch(console.error),3000));
})();
