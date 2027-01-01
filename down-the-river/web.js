// Public rooms: players talk straight to each other (WebRTC). The realtime server only introduces them,
// and carries a slow copy of the game for anyone whose network blocks a direct line.
const URL_='https://wpoeigoledhzyvomudgf.supabase.co',KEY='sb_publishable_S4eWNjOtaiXTo5sr9Hek0A_42NzE4jf',ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}];
let sb;const now=()=>performance.now();
const lib=()=>window.supabase?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='supabase.js';s.onload=ok;s.onerror=no;document.head.append(s)});
export class WebRoom{constructor(id,on){this.id=id;this.on=on;this.L=new Map();this.here={};this.n=0;this.rt=0}
 async join(code){await lib();sb??=window.supabase.createClient(URL_,KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},realtime:{params:{eventsPerSecond:20}}});
  const ch=this.ch=sb.channel('dtr-'+code,{config:{broadcast:{self:false,ack:false},presence:{key:this.id}}});let first;const synced=new Promise(r=>first=r);
  ch.on('presence',{event:'sync'},()=>{const s=ch.presenceState();this.here={};for(const k in s)if(k!=this.id)this.here[k]=s[k][s[k].length-1].at||0;for(const k in this.here)this.link(k);first()});
  ch.on('broadcast',{event:'s'},({payload:m})=>{if(m&&m.to==this.id)this.signal(m).catch(e=>console.warn('signal',e))});
  ch.on('broadcast',{event:'d'},({payload:m})=>{if(m&&m.f!=this.id)this.got(m.f,m.n,m.d)});
  ch.on('broadcast',{event:'b'},({payload:m})=>{if(m)this.drop(m.f)});
  await new Promise((ok,no)=>{const to=setTimeout(()=>no(new Error('timeout')),12000);ch.subscribe(st=>{if(st=='SUBSCRIBED'){if(this.at)ch.track({at:this.at});clearTimeout(to);ok()}else if((st=='CHANNEL_ERROR'||st=='TIMED_OUT')&&!this.at){clearTimeout(to);no(new Error(st))}})});
  // take a place at the end of the line, whatever this computer's clock says
  await Promise.race([synced,new Promise(r=>setTimeout(r,2500))]);this.at=Math.max(Date.now(),...Object.values(this.here).map(a=>a+1));await ch.track({at:this.at});
  this.iv=setInterval(()=>this.tick(),500);addEventListener('pagehide',this.bye=()=>this.say('b',{f:this.id}));return this.at}
 link(k){let l=this.L.get(k);if(!l){l={k,born:now(),seen:now(),last:0,tries:0};this.L.set(k,l);if(this.id<k)this.call(l)}return l}
 open(l){return l.dc&&l.dc.readyState=='open'}
 pc(l,sid){try{l.pc?.close()}catch(e){}l.sid=sid;const pc=l.pc=new RTCPeerConnection({iceServers:ICE});l.dc=null;return pc}
 wire(l,dc){l.dc=dc;dc.onopen=()=>{l.tries=0;if(this.me)this.push(l,JSON.stringify([++this.n,this.me]))};dc.onmessage=e=>{const m=JSON.parse(e.data);if(m[0]=='?'){l.need=new Set(m[1]);if(m[2])this.push(l,JSON.stringify(['!',m[2]]));return}if(m[0]=='!'){l.ms=now()-m[1];return}const[n,d,via]=m;if(via){const o=this.L.get(via);if(o)o.via=now();this.got(via,n,d);return}this.got(l.k,n,d);let s;for(const o of this.L.values())if(o!=l&&o.need?.has(l.k)&&this.open(o))this.push(o,s??=JSON.stringify([n,d,l.k]))};dc.onclose=()=>{if(l.dc==dc){l.dc=null;l.t0=now()-6000}}}
 async ready(pc){if(pc.iceGatheringState!='complete')await new Promise(r=>{const t=setTimeout(r,1600);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState=='complete'){clearTimeout(t);r()}})});return pc.localDescription.sdp}
 async call(l){l.t0=now();l.tries++;const sid=Math.random().toString(36).slice(2,8);try{const pc=this.pc(l,sid);this.wire(l,pc.createDataChannel('g',{ordered:false,maxPacketLifeTime:140}));await pc.setLocalDescription(await pc.createOffer());const sdp=await this.ready(pc);if(l.sid==sid)this.say('s',{to:l.k,f:this.id,sid,o:sdp})}catch(e){console.warn('call',e)}}
 async signal(m){const l=this.link(m.f);if(m.o){const pc=this.pc(l,m.sid);l.t0=now();pc.ondatachannel=e=>this.wire(l,e.channel);await pc.setRemoteDescription({type:'offer',sdp:m.o});await pc.setLocalDescription(await pc.createAnswer());const sdp=await this.ready(pc);if(l.sid==m.sid)this.say('s',{to:m.f,f:this.id,sid:m.sid,a:sdp})}else if(m.a&&l.sid==m.sid&&l.pc.signalingState=='have-local-offer')await l.pc.setRemoteDescription({type:'answer',sdp:m.a})}
 say(event,payload){this.ch?.send({type:'broadcast',event,payload}).catch?.(()=>{})}
 push(l,s){try{if(l.dc.bufferedAmount<262144)l.dc.send(s)}catch(e){}}
 got(k,n,d){if(!k||!d||typeof d!='object')return;if(!this.L.has(k)&&this.L.size>=9)return;const l=this.link(k);l.seen=now();if(n<=l.last)return;l.last=n;this.on(k,d)}
 send(o){this.me=o;const n=++this.n;let s;for(const l of this.L.values())if(this.open(l))this.push(l,s??=JSON.stringify([n,o]));this.relay()}
 relay(){const t=now();let gap=0;for(const l of this.L.values())if(!this.open(l)&&!(t-l.via<1500))gap=t-l.born<5000?Math.max(gap||400,400):150;if(gap&&t-this.rt>=gap&&this.me){this.rt=t;this.say('d',{f:this.id,n:++this.n,d:this.me})}}
 tick(){const t=now();{const no=[...this.L.values()].filter(l=>!this.open(l)).map(l=>l.k),s=JSON.stringify(['?',no,Math.round(t)]);for(const l of this.L.values())if(this.open(l))this.push(l,s)}for(const l of[...this.L.values()]){const up=l.k in this.here;if(!up&&t-l.seen>5000||t-l.seen>15000){this.drop(l.k);continue}if(up&&this.id<l.k&&!this.open(l)&&t-l.t0>9000&&l.tries<4)this.call(l)}
  // a quiet lobby still says hello now and then
  if(this.me&&t-(this.hb||0)>1500){this.hb=t;this.send(this.me)}}
 drop(k){const l=this.L.get(k);if(!l)return;this.L.delete(k);l.dc=null;try{l.pc?.close()}catch(e){}this.on(k,null)}
 info(){return[...this.L.values()].map(l=>this.open(l)?Math.round(l.ms||0)+'ms':now()-l.via<1500?'via':'lento').join(' ')}
 count(){return[...this.L.values()].filter(l=>this.open(l)).length}
 leave(){clearInterval(this.iv);if(this.bye)removeEventListener('pagehide',this.bye);this.say('b',{f:this.id});const ch=this.ch;this.ch=null;for(const l of this.L.values()){l.dc=null;try{l.pc?.close()}catch(e){}}this.L.clear();setTimeout(()=>{try{sb.removeChannel(ch)}catch(e){}},300)}}
