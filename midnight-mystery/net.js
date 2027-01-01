// Midnight Mystery — rooms: the page's own live room when it is open in Claude, or tabs of one computer while testing.
// Everyone keeps one small object up to date: who they are, where they are, and the last things they did.
(function(){
let id=null;try{id=sessionStorage.getItem('mm_id')}catch(e){}
if(!id){id=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('mm_id',id)}catch(e){}}
const listeners=new Set();let T=null,room=null,meState=null,peers={},seen={},buf={},last={},out=[],wait=[],seq=0,iv=null,metaK='',live={},joinedAt=0,webAt=0;
const local=/^(localhost|127\.)/.test(location.hostname)||new URLSearchParams(location.search).has('tabs');
let ns;const use=()=>ns??=(window.claude&&claude.use?Promise.race([claude.use('room').catch(()=>null),new Promise(r=>setTimeout(()=>r(null),15000))]):Promise.resolve(null));use();
function emit(k,a){listeners.forEach(l=>{try{l[k]&&l[k](a)}catch(e){console.error(e)}})}
const meta=p=>({id:p.id,at:p.at,...p.s});
function list(){const l=Object.values(peers).map(meta);if(meState)l.push({...meState,id});return l.sort((a,b)=>a.at-b.at||(a.id<b.id?-1:1))}
function heard(d){if(!d||typeof d!=='object'||typeof d.id!=='string'||d.id===id||!room||performance.now()-(left[d.id]||-9e9)<3000)return;const first=!peers[d.id];peers[d.id]=d;seen[d.id]=performance.now();
 if(first){last[d.id]=d.at<joinedAt-1500?Math.max(0,...(d.o||[]).map(c=>c[0])):0}
 for(const k of['p','n'])if(d[k]!==undefined){const s=JSON.stringify(d[k]);const key=d.id+k;if(live[key]!==s){live[key]=s;emit('msg',{t:k,d:d[k],from:d.id})}}
 for(const[n,i,tot,str]of d.o||[]){if(n<=last[d.id])continue;last[d.id]=n;const B=buf[d.id]=i===0?[]:buf[d.id]||[];B.push(str);if(i===tot-1){buf[d.id]=[];if(B.length===tot)try{const m=JSON.parse(B.join(''));emit('msg',{t:m[0],d:m[1],from:d.id})}catch(e){console.warn('net',e)}}}
 news()}
function news(){const k=JSON.stringify(list());if(k!==metaK){metaK=k;emit('presence',list())}}
const left={};function gone(k){if(!peers[k])return;left[k]=performance.now();delete peers[k];delete seen[k];news()}
let dirty=false,mine={};
function push(){dirty=true}
function flush(){if(!T)return;const now=performance.now();while(wait.length){const c=wait[0],size=out.reduce((a,x)=>a+x.c[3].length+24,0)+c[3].length;if(size>1900){const o=out[0];if(now-o.t<450)break;out.shift();continue}wait.shift();out.push({c,t:now});dirty=true}
 if(T.web&&out.length&&now-out[out.length-1].t<1500&&now-(flush.hb||0)>130)dirty=true;
 if(dirty||now-(flush.hb||0)>2000){dirty=false;flush.hb=now;const{id:_,at,...s}=meState;T.set({id,at,s,o:out.map(x=>x.c),...mine})}}
function send(t,d){if(!T)return;if(t==='p'||t==='n'){mine[t]=d;push();return}const s=JSON.stringify([t,d]),N=700,tot=Math.ceil(s.length/N);for(let i=0;i<tot;i++)wait.push([++seq,i,tot,s.slice(i*N,i*N+N)]);flush()}
async function join(r,state){await leave();const my=room=r.toUpperCase();const R=await use();if(room!==my)return;const web=!R&&!!document.querySelector('meta[name=mm-web]');if(!R&&!web&&!local){room=null;throw'offline'}
 joinedAt=Date.now();
 if(R){const q=await R.join('mm-'+my.toLowerCase());let off;T={set:o=>{const x={...o};for(const k of['p','n'])if(!(k in x))x[k]=null;q.presence(x).catch(e=>console.warn('room',e.code||e))},bye(){off&&off();q.leave().catch(()=>{})}};
  off=q.onPeers(c=>{const here=new Set();for(const p of c.peers)if(!p.sameTab&&p.presence&&p.presence.id){here.add(p.presence.id);heard(p.presence)}Object.keys(peers).forEach(k=>here.has(k)||gone(k))},()=>{Object.keys(peers).forEach(gone)})}
 else if(web){const{WebRoom}=await import('./web.js');const w=new WebRoom(id,(k,d)=>{if(d)heard({...d,id:k});else gone(k)});try{joinedAt=Date.now();webAt=await w.join(my)}catch(e){w.leave();room=null;throw e}if(room!==my){w.leave();return}T={web:1,set:o=>w.send(o),bye(){w.leave()}}}
 else{const bc=new BroadcastChannel('mm-'+my);bc.onmessage=e=>{const d=e.data;if(d.bye)gone(d.bye);else heard(JSON.parse(d))};T={set:o=>bc.postMessage(JSON.stringify(o)),bye(){bc.postMessage({bye:id});bc.close()}};bc.iv=1}
 meState={...state,at:joinedAt};if(!web)await new Promise(r=>setTimeout(r,R?1300:150));if(room!==my)return;
 // take a place at the end of the line, whatever this computer's clock says
 meState.at=web?webAt:Math.max(Date.now(),...Object.values(peers).map(p=>p.at+1));dirty=true;
 iv=setInterval(()=>{flush();if(!R&&!web)for(const k in seen)if(performance.now()-seen[k]>9000)gone(k)},60);flush();news()}
function update(p){if(!meState)return;Object.assign(meState,p);push();news()}
async function leave(){clearInterval(iv);if(T)try{T.bye()}catch(e){}T=null;room=null;peers={};seen={};buf={};last={};out=[];wait=[];live={};mine={};meState=null;metaK=''}
addEventListener('pagehide',()=>{if(T)try{T.bye()}catch(e){}});
const code=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=A[Math.floor(Math.random()*A.length)];return s};
window.MM_NET={id,code,join,update,send,leave,list,listen:l=>{listeners.add(l);return()=>listeners.delete(l)},get online(){return!!T},get room(){return room},get me(){return meState},isHost:()=>{const l=list();return!!l.length&&l[0].id===id}};
})();
