
/* ---------- 원본 파일 보관 (이 브라우저의 IndexedDB) ---------- */
let dbp,mem=null;const ram=new Map;
const db=()=>dbp||=new Promise(ok=>{try{const q=indexedDB.open(SHARE?'paper-planner-share':'paper-planner',1);q.onupgradeneeded=()=>{q.result.createObjectStore('files');q.result.createObjectStore('meta')};q.onsuccess=()=>ok(q.result);q.onerror=q.onblocked=()=>{mem=true;ok(null)}}catch{mem=true;ok(null)}});
async function idb(st,mode,fn){const d=await db();if(!d){const k=x=>st+':'+x;return fn({get:x=>({result:ram.get(k(x))}),put:(o,x)=>(ram.set(k(x),o),{}),delete:x=>(ram.delete(k(x)),{})})?.result}
 return new Promise((ok,no)=>{const t=d.transaction(st,mode);let r;t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error||new Error('idb'));r=fn(t.objectStore(st))})}
const getBlob=id=>idb('files','readonly',s=>s.get(id)),putBlob=(id,b)=>idb('files','readwrite',s=>s.put(b,id)),delBlob=id=>idb('files','readwrite',s=>s.delete(id));
const getMeta=k=>idb('meta','readonly',s=>s.get(k)),putMeta=(k,x)=>idb('meta','readwrite',s=>s.put(x,k));

/* ---------- 폴더 이름과 순서 ---------- */
const safe=(s,n)=>{let t=T(s).normalize('NFC').replace(/[‐‑]/g,'-').replace(/[\\/:*?"<>|\u0000-\u001f\u200b-\u200f]/g,' ').replace(/\s+/g,' ').trim();if([...t].length>n){t=[...t].slice(0,n).join('');const i=t.lastIndexOf(' ');if(i>n*.6)t=t.slice(0,i)}return t.replace(/[. ]+$/,'')||'이름 없음'};
const n2=n=>String(n).padStart(2,'0'),extOf=n=>(/\.[a-z0-9]{1,6}$/i.exec(n)?.[0]||'').toLowerCase();
/* 목록의 순서대로 [폴더, 파일 이름]을 정한다 */
function layout(){const out=new Map,ts=topics();D.papers.forEach(p=>p.files.forEach((f,i)=>out.set(f.id,{dir:`${n2(ts.indexOf(p.topic)+1)} ${safe(p.topic,40)}`,name:`${n2(nth(p))} ${safe(p.title,110)}${i?` (${i+1})`:''}${extOf(f.name)}`,f,p})));return out}

/* ---------- PC 폴더에 정리 ---------- */
const FS=PC&&'showDirectoryPicker'in window,BOOK='논문 플래너 기록.json',AWAY='목록에서 뺀 파일';
let root=null,fst='none',syncing=false,again=false,syncT=0,stuck=0,lost=0;   // fst: none | ask | ok
const perm=async(h,req)=>{try{return await h[req?'requestPermission':'queryPermission']({mode:'readwrite'})==='granted'}catch{return false}};
const dirOf=(name,create)=>root.getDirectoryHandle(name,{create:!!create});
async function diskFile(at){try{return await(await(await dirOf(at.dir)).getFileHandle(at.name)).getFile()}catch{return null}}
async function writeTo(d,name,data){const h=await d.getFileHandle(name,{create:true}),w=await h.createWritable();await w.write(data);await w.close();return h.getFile()}
/* 이미 있는 다른 파일은 덮어쓰지 않는다 */
async function freeName(d,name){const e=extOf(name),b=name.slice(0,name.length-e.length);for(let i=1;;i++){const n=i>1?`${b} [${i}]${e}`:name;try{await d.getFileHandle(n)}catch(x){if(x.name==='NotFoundError')return n;throw x}}}
const lock=fn=>navigator.locks?.request?navigator.locks.request('files:'+KEY,fn).catch(e=>{if(e.name==='SecurityError'||e.name==='InvalidStateError')return fn();throw e}):fn();
const later=(ms=1500)=>{if(fst!=='ok')return;clearTimeout(syncT);syncT=setTimeout(()=>sync(),ms)};
/* full: 폴더에 파일이 실제로 있는지까지 확인한다 */
async function sync(full){
 if(fst!=='ok')return;if(syncing){again=true;return}syncing=true;clearTimeout(syncT);paintFolder();
 try{await lock(()=>arrange(full))}catch(e){console.error(e);if(!await perm(root)||e.name==='NotFoundError'){fst='ask'}else stuck=Math.max(stuck,1)}
 syncing=false;paintFolder();if(again){again=false;later(300)}
}
async function arrange(full){
 const want=layout(),at=await getMeta('at')||{},note=()=>putMeta('at',at),dirs=new Set;let move=[],gone=[];stuck=lost=0;
 for(const[id,w]of want){const a=at[id];if(!a?.name||a.want!==w.dir+'/'+w.name||full&&!await diskFile(a))move.push(id)}
 for(const id of Object.keys(at))if(!want.has(id))gone.push(id);
 /* 1. 옮길 파일의 최신 내용(폴더에서 직접 고친 것 포함)을 먼저 보관한다 */
 for(const id of[...move,...gone]){const a=at[id];if(!a?.name)continue;const f=await diskFile(a);if(!f){a.name='';continue}
  if(f.lastModified!==a.t||f.size!==a.size||!await getBlob(id))await putBlob(id,new Blob([await f.arrayBuffer()],{type:f.type}))}
 /* 2. 이 앱이 만든 예전 위치의 파일을 치운다. 열려 있으면 다음에 다시 한다 */
 for(const id of[...move,...gone]){const a=at[id];if(!a?.name)continue;dirs.add(a.dir);try{await(await dirOf(a.dir)).removeEntry(a.name);a.name='';a.want='';await note()}catch(e){if(e.name==='NotFoundError'){a.name='';continue}a.skip=true;stuck++}}
 /* 3. 새 위치에 쓴다 */
 for(const id of move){const w=want.get(id),a=at[id]||={};if(a.skip){delete a.skip;continue}const b=await getBlob(id);if(!b){lost++;delete at[id];continue}
  const d=await dirOf(w.dir,true),n=await freeName(d,w.name),f=await writeTo(d,n,b);at[id]={dir:w.dir,name:n,want:w.dir+'/'+w.name,t:f.lastModified,size:f.size};await note()}
 for(const id of gone){const a=at[id];if(a.skip){delete a.skip;continue}const b=await getBlob(id);if(b&&a.was!=='away'){const d=await dirOf(AWAY,true),old=T(a.last).replace(/^\d+ /,'')||'파일';await writeTo(d,await freeName(d,old),b)}delete at[id];await note()}
 for(const[id,w]of want)if(at[id])at[id].last=w.name;await note();
 /* 4. 비어 있는 예전 폴더만 지운다 */
 const keepDirs=new Set(Object.values(at).map(a=>a.dir));for(const n of dirs)if(!keepDirs.has(n))try{await root.removeEntry(n)}catch{}
 await writeTo(root,BOOK,JSON.stringify({app:'paper-planner',savedAt:new Date().toISOString(),data:D,at},null,1));
}
async function connect(h){
 root=h;if(!await perm(h,true)){fst='ask';return paintFolder()}
 let x=null;try{x=JSON.parse(await(await(await h.getFileHandle(BOOK)).getFile()).text())}catch{}
 const known=await getMeta('root'),same=known&&await known.isSameEntry?.(h).catch(()=>false);
 if(!same)await putMeta('at',{});await putMeta('root',h).catch(()=>{});
 if(x?.app==='paper-planner'&&parse(JSON.stringify(x.data))){
  if(x.data.book===D.book){if(!same)await putMeta('at',x.at||{})}
  else if(await yes(`이 폴더에 논문 ${x.data.papers.length}편의 기록이 있어요`,'불러오면 지금 화면의 기록 대신 폴더의 기록을 써요.','폴더 기록 불러오기','지금 기록 유지')){D=shape(x.data);await putMeta('at',x.at||{});v.sel=null;save(true)}
  else{const d=await freeName(h,'논문 플래너 기록 (이전).json');await writeTo(h,d,JSON.stringify(x,null,1))}}
 fst='ok';navigator.storage?.persist?.().catch(()=>{});render();await sync(true);if(fst==='ok'&&!stuck)toast('폴더를 연결하고 파일을 정리했어요');
}
async function wake(){if(!FS)return;try{root=await getMeta('root')||null;fst=root?await perm(root)?'ok':'ask':'none'}catch{root=null;fst='none'}if(fst==='ok')sync(true);paintFolder()}
/* 되돌리기 시간이 지난 파일만 보관함에서 지운다 */
async function sweep(){const ids=D.trash;if(!ids.length)return;const used=new Set(D.papers.flatMap(p=>p.files.map(f=>f.id)));if(fst!=='none'&&!mem){if(fst!=='ok')return;await sync();const at=await getMeta('at')||{};if(ids.some(i=>at[i]))return}
 for(const i of ids)if(!used.has(i))await delBlob(i).catch(()=>{});D.trash=[];save(true)}

/* ---------- 올린 파일이 어떤 논문인지 찾기 ---------- */
async function clues(file){
 const out={dois:new Set,title:''};if(!/\.pdf$/i.test(file.name)&&file.type!=='application/pdf')return out;
 const u=new Uint8Array(await file.slice(0,30e6).arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));
 const eat=t=>{for(const m of t.matchAll(/10\.\d{4,9}(?:\/|%2F)[^\s"'<>()\\{}\[\]]{3,90}/gi))out.dois.add(bareDoi(m[0].replace(/%2F/i,'/')))};
 const utf=t=>{try{return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(t,c=>c.charCodeAt(0)))}catch{return t}};
 const xmp=s.match(/<dc:title>[\s\S]{0,200}?<rdf:li[^>]*>([^<]{8,400})</)?.[1];if(xmp)out.title=plain(utf(xmp));
 if(!out.title){const m=s.match(/\/Title\s*\(((?:\\.|[^\\)]){12,400})\)/)?.[1];if(m&&!/^(\xfe\xff|untitled|microsoft|doi:)/i.test(m))out.title=utf(m.replace(/\\([()\\])/g,'$1'))}
 eat(s);
 /* 압축된 객체 안의 링크 주소도 살핀다 */
 let n=0;for(const m of s.matchAll(/\/ObjStm[\s\S]{0,300}?stream\r?\n/g)){if(++n>150)break;const a=m.index+m[0].length,b=s.indexOf('endstream',a);if(b<0||b-a>2e6)continue;
  try{const r=new Response(new Blob([u.subarray(a,b)]).stream().pipeThrough(new DecompressionStream('deflate')));const rd=r.body.getReader();let t='';const dec=new TextDecoder('latin1');for(;;){let q;try{q=await rd.read()}catch{break}if(q.done)break;t+=dec.decode(q.value,{stream:true})}eat(t)}catch{}}
 return out}
async function guess(file){
 const nm=flat(file.name.replace(/\.[a-z0-9]{1,6}$/i,'')),list=D.papers;
 let p=list.find(p=>{const s=flat(p.doi.split('/').slice(1).join('/'));return s.length>=7&&nm.includes(s)});if(p)return{p,c:{dois:new Set,title:''}};
 p=list.find(p=>{const t=flat(p.title);return t.length>=16&&nm.includes(t.slice(0,Math.min(38,t.length)))});if(p)return{p,c:{dois:new Set,title:''}};
 const c=await clues(file).catch(()=>({dois:new Set,title:''}));
 if(c.title){const b=list.map(p=>[Math.max(alike(p.title,c.title),cut(p.title,c.title)?1:0),p]).sort((a,b)=>b[0]-a[0])[0];if(b?.[0]>.88)return{p:b[1],c}}
 const hit=list.filter(p=>p.doi&&c.dois.has(p.doi));if(hit.length===1&&(!c.title||alike(hit[0].title,c.title)>.5))return{p:hit[0],c};
 const near=list.map(p=>[alike(p.title,file.name),p]).sort((a,b)=>b[0]-a[0])[0];return{p:near?.[0]>.8?near[1]:null,c}}

/* ---------- 폴더 연결을 못 쓰는 곳에서는 폴더째 ZIP으로 ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;t[i]=c>>>0}return t})();
async function zip(items){const parts=[],dir=[];let at=0;const te=new TextEncoder,now=new Date,dt=(now.getFullYear()-1980<<9|now.getMonth()+1<<5|now.getDate())<<16|now.getHours()<<11|now.getMinutes()<<5|now.getSeconds()>>1;
 for(const[path,blob]of items){const u=new Uint8Array(await blob.arrayBuffer()),n=te.encode(path);let c=-1;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^c>>>8;c=(c^-1)>>>0;
  const h=(sig,extra)=>{const b=new DataView(new ArrayBuffer(extra?46:30));let o=0;b.setUint32(o,sig,true);o=4;if(extra){b.setUint16(o,20,true);o+=2}b.setUint16(o,20,true);b.setUint16(o+2,2048,true);b.setUint16(o+4,0,true);b.setUint32(o+6,dt>>>0,true);b.setUint32(o+10,c,true);b.setUint32(o+14,u.length,true);b.setUint32(o+18,u.length,true);b.setUint16(o+22,n.length,true);if(extra)b.setUint32(42,at,true);return b.buffer};
  parts.push(h(0x04034b50),n,u);dir.push(h(0x02014b50,1),n);at+=30+n.length+u.length}
 const size=dir.reduce((s,x)=>s+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,items.length,true);e.setUint16(10,items.length,true);e.setUint32(12,size,true);e.setUint32(16,at,true);
 return new Blob([...parts,...dir,e.buffer],{type:'application/zip'})}
