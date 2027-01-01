// Shared state, asset loading, procedural geometry and PBR materials
import * as T from 'three';
export {T};
export const V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt)),TAU=Math.PI*2;
export const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- hull shape: one function drives mesh, walking bounds and water cut-out ----------
export const HW=z=>z<-4.5?3.45*Math.pow(Math.max(0,1-Math.pow(Math.min(1,(-4.5-z)/6.6),2.3)),.62):z>8.6?3.45-Math.pow((z-8.6)/2.4,2)*.75:3.45;
export const BULW=z=>.62+(z<-5?Math.pow((-5-z)/6,1.7)*.62:0),ZB=-11.05,ZS=10.6;
export const HWG=`float hullW(float z){return z<-4.5?3.45*pow(max(0.,1.-pow(min(1.,(-4.5-z)/6.6),2.3)),.62):z>8.6?3.45-pow((z-8.6)/2.4,2.)*.75:3.45;}`;
// ---------- river shape ----------
export const DK=[0,800,3100,5900,8900,12300,16000],SD=[1,1,-1,1,-1,1,-1],stOf=s=>{let i=0;while(i<5&&s>=DK[i+1])i++;return i};
export const RC=s=>Math.sin(s*.0115)*15*sm(20,160,s)+Math.sin(s*.0271+1)*6*sm(20,160,s),RCd=s=>(RC(s+1)-RC(s-1))/2;
const BW=[21,17.5,20,21,33,40];
export const RW=s=>{let w=BW[0];for(let i=1;i<6;i++)w=lerp(w,BW[i],sm(DK[i]-150,DK[i]+150,s));const i=stOf(s),a=w+3*Math.sin(s*.013+2)+2*Math.sin(s*.041)-(i==1||i==3?4*Math.pow(Math.max(0,Math.sin(s*.0063)),4):0);let k=0;for(const d of DK)k=Math.max(k,1-sm(35,120,Math.abs(s-d)));return lerp(a,19.5,k)};
// fast water: the canyon rapids
export const RAP=[[.17,.25],[.47,.57],[.79,.87]],current=s=>{if(s<DK[2]||s>DK[3])return 0;const f=(s-DK[2])/(DK[3]-DK[2]);let c=0;for(const[a,b]of RAP)c=Math.max(c,sm(a-.012,a+.012,f)*(1-sm(b-.012,b+.012,f)));return c};
// ---------- waves (same maths on GPU) ----------
export const WV=[[.18,.98,.235,1.35,.42],[-.62,.78,.37,1.75,.26],[.86,.5,.57,2.25,.16],[-.3,-.95,.86,2.8,.10],[.97,-.2,1.35,3.6,.06]];
export const waveH=(x,z,t,A)=>{let h=0;for(const w of WV)h+=(Math.exp(Math.sin((x*w[0]+z*w[1])*w[2]+t*w[3])-1)-.45)*w[4];return h*A};
export const WVG=`uniform float uT,uAmp;vec3 wave(vec2 p){float h=0.;vec2 g=vec2(0.);${WV.map(w=>`{vec2 d=vec2(${w[0].toFixed(3)},${w[1].toFixed(3)});float k=${w[2].toFixed(3)},a=dot(p,d)*k+uT*${w[3].toFixed(3)},e=exp(sin(a)-1.);h+=(e-.45)*${w[4].toFixed(3)};g+=d*(e*cos(a)*k*${w[4].toFixed(3)});}`).join('')}return vec3(h,g)*uAmp;}`;
// ---------- global uniforms ----------
const blk=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);blk.needsUpdate=true;
export const U={uT:{value:0},uAmp:{value:.1},uWet:{value:0},uRain:{value:0},uNoise:{value:null},uBoatInv:{value:new T.Matrix4()},uRefl:{value:blk},uSee:{value:new T.Vector4(0,0,0,0)},uCab:{value:1},uReflOn:{value:0},uDeckRefl:{value:0},uRes:{value:new T.Vector2(1,1)},
 uSunDir:{value:V3(0,.3,-1).normalize()},uSunCol:{value:new T.Color(1,.8,.5)},uTop:{value:new T.Color()},uHor:{value:new T.Color()},uFogCol:{value:new T.Color()},uCloudCol:{value:new T.Color()},uCloud:{value:.5},uNight:{value:0},uFlash:{value:0},uHill:{value:new T.Color()},uFogDen:{value:.01},uFogH:{value:6},
 uSpotP:{value:V3()},uSpotD:{value:V3(0,0,-1)},uSpotI:{value:0},uFireP:{value:V3()},uFireI:{value:0},uLampP:{value:V3()},uLampI:{value:0},uDeep:{value:new T.Color()},uShal:{value:new T.Color()},uSpd:{value:0},uRocks:{value:Array.from({length:10},()=>new T.Vector3(0,0,-1))}};
export const SKYG=`uniform sampler2D uNoise;uniform vec3 uSunDir,uSunCol,uTop,uHor,uCloudCol,uHill;uniform float uCloud,uNight,uFlash,uT;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 skyC(vec3 d,float full){float y=max(d.y,0.);float su=max(dot(d,uSunDir),0.);
 vec3 c=mix(uHor,uTop,1.-exp(-y*3.6));c+=uSunCol*(pow(su,6.)*.16+pow(su,48.)*.35)*(1.-uNight*.7);
 if(d.y>.015){vec2 q=d.xz/(d.y+.16);float n=texture(uNoise,q*.055+uT*.0009).g*.62+texture(uNoise,q*.17-uT*.0014).g*.26+texture(uNoise,q*.47+uT*.002).g*.12;float k=smoothstep(.62-uCloud*.36,.80-uCloud*.22,n);
  float lit=clamp((n-texture(uNoise,(q+uSunDir.xz*.35)*.055+uT*.0009).g*.62-.19)*4.+.5,0.,1.);vec3 cc=mix(uCloudCol*.62,uCloudCol,lit)+uSunCol*pow(su,5.)*.35*(1.-uNight);cc+=vec3(.75,.85,1.)*uFlash*(.5+n);
  if(uNight>.3&&full>.5){vec2 g=floor(d.xz/(d.y+.3)*150.);float s=step(.9965,hs(g));c+=s*(1.-k)*(.4+.6*hs(g+7.))*uNight*.9;}
  c=mix(c,cc,k*smoothstep(.015,.16,d.y)*.94);}
 if(full>.5){c+=uSunCol*smoothstep(.99935,.9997,su)*7.*(1.-uNight*.86);c+=uSunCol*smoothstep(.9972,1.,su)*.55;}
 float a=atan(d.x,-d.z);float h1=.040+.085*texture(uNoise,vec2(a*.19+.1,.13)).g-.02+.02*texture(uNoise,vec2(a*.9,.61)).g,h2=.012+.055*texture(uNoise,vec2(a*.31+.4,.77)).g+.022*texture(uNoise,vec2(a*2.1,.3)).g;
 c=mix(c,mix(uHill,uHor,.62),smoothstep(h1+.002,h1-.002,d.y)*.92);c=mix(c,mix(uHill,uHor,.34),smoothstep(h2+.002,h2-.002,d.y));
 float lu=dot(c,vec3(.3,.6,.1));c=max(mix(vec3(lu),c,1.30),0.);return c+vec3(.5,.6,.9)*uFlash*.22;}`;
// ---------- assets ----------
export const TX={},MD={};
export async function load(prog){
 const tl=new T.TextureLoader(),sets=['paint','deck','crate','tin','cloth','ground'],jobs=[];let done=0,tot=0;
 const tick=p=>{tot++;return p.then(v=>{prog(++done/tot);return v})};
 const tex=(k,u,srgb,rep=true)=>jobs.push(tick(tl.loadAsync('a/'+u+'.webp')).then(t=>{t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;TX[k]=t}));
 for(const s of sets){tex(s+'_c',s+'_c',1);tex(s+'_n',s+'_n',0);tex(s+'_r',s+'_r',0)}
 tex('water','water_n',0);tex('noise','noise',0);tex('leaf','leaf',1,false);tex('mouth','mouth',1,false);tex('fx','fx',1,false);
 jobs.push(tick(fetch('a/models.json').then(r=>r.json())).then(o=>{const h=o.h,q=atob(o.b),u=new Uint8Array(q.length);for(let i=0;i<q.length;i++)u[i]=q.charCodeAt(i);const b=u.buffer;for(const k in h)MD[k]=unpack(h[k],b)}));
 await Promise.all(jobs);U.uNoise.value=TX.noise}
function unpack(h,b){const g=new T.BufferGeometry(),q=new Uint16Array(b,h.p,h.n*4),p=new Float32Array(h.n*3),nr=new Int8Array(b,h.nr,h.n*4),n=new Float32Array(h.n*3),mt=new Float32Array(h.n),c=new Uint8Array(b,h.c,h.n*4),col=new Float32Array(h.n*3),ao=new Float32Array(h.n),k=h.s/65535,C=new T.Color();
 for(let i=0;i<h.n;i++){for(let j=0;j<3;j++){p[i*3+j]=h.lo[j]+q[i*4+j]*k;n[i*3+j]=nr[i*4+j]/127}mt[i]=nr[i*4+3];C.setRGB(c[i*4]/255,c[i*4+1]/255,c[i*4+2]/255,T.SRGBColorSpace);col[i*3]=C.r;col[i*3+1]=C.g;col[i*3+2]=C.b;ao[i]=c[i*4+3]/255}
 const sw=new Uint8Array(b,h.sw,h.n*4),w=new Float32Array(h.n*4);for(let i=0;i<h.n;i++){const s=sw[i*4]+sw[i*4+1]+sw[i*4+2]+sw[i*4+3]||1;for(let j=0;j<4;j++)w[i*4+j]=sw[i*4+j]/s}
 const A=(s,a,k)=>g.setAttribute(s,new T.BufferAttribute(a,k));A('position',p,3);A('normal',n,3);A('color',col,3);A('ao',ao,1);A('mt',mt,1);A('skinIndex',new Uint8Array(b,h.si,h.n*4),4);A('skinWeight',w,4);
 g.setIndex(new T.BufferAttribute(h.big?new Uint32Array(b,h.i,h.t*3):new Uint16Array(b,h.i,h.t*3),1));g.computeBoundingSphere();g.boundingSphere.radius*=1.6;return{g,bones:h.bones}}
// ---------- material patches ----------
const WETV='varying vec3 vL;varying vec3 vLN;uniform mat4 uBoatInv;',WETV2=`{vec4 wp_=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp_=instanceMatrix*wp_;
#endif
vL=(uBoatInv*modelMatrix*wp_).xyz;vLN=mat3(uBoatInv)*mat3(modelMatrix)*objectNormal;}`;
const WETF=`varying vec3 vL;varying vec3 vLN;uniform vec4 uSee;uniform float uCab,uWet,uRain,uT,uDeckRefl;uniform sampler2D uNoise,uRefl;uniform vec2 uRes;
vec2 ripple(vec2 p){vec2 r=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(2.6+float(k)*1.3)+float(k)*17.3,c=floor(q);vec2 h=fract(sin(vec2(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3))))*43758.5);float t=fract(uT*1.4+h.x*7.);vec2 f=fract(q)-.5-(h-.5)*.45;float d=length(f),e=d-t*.48;r+=f/max(d,.01)*sin(e*52.)*exp(-e*e*420.)*(1.-t)*step(d,.5);}return r;}`;
export const SEEG=`{float a_=1.;if(uSee.w>0.&&vViewPosition.z<uSee.w){float q_=length(gl_FragCoord.xy-uSee.xy)/uSee.z;a_=mix(.18,1.,smoothstep(.6,1.,q_))+smoothstep(uSee.w-.45,uSee.w,vViewPosition.z);}
if(uCab<.99&&abs(vL.x)<1.72&&vL.z>(vL.y>2.2?-1.72:-1.25)&&vL.z<2.98&&vL.y>.16&&vL.y<3.5&&(vL.y<2.55||vL.z<1.4))a_=min(a_,uCab);if(a_<.99&&fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))>a_)discard;}`;
export const seeMat=m=>{m.onBeforeCompile=s=>{s.uniforms.uSee=U.uSee;s.uniforms.uCab=U.uCab;s.uniforms.uBoatInv=U.uBoatInv;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL;uniform mat4 uBoatInv;').replace('#include <project_vertex>','vL=(uBoatInv*modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uSee;uniform float uCab;varying vec3 vL;').replace('#include <map_fragment>',SEEG+'\n#include <map_fragment>')};return m};
export function wetMat(m,{deck=false,k=1}={}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBoatInv:U.uBoatInv,uWet:U.uWet,uRain:U.uRain,uT:U.uT,uNoise:U.uNoise,uRefl:U.uRefl,uDeckRefl:U.uDeckRefl,uRes:U.uRes,uSee:U.uSee,uCab:U.uCab});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+WETV).replace('#include <project_vertex>',WETV2+'\n#include <project_vertex>');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+WETF).replace('#include <map_fragment>',(deck?'':SEEG)+'\n#include <map_fragment>').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 float up_=smoothstep(.55,.95,normalize(vLN).y),wn_=texture2D(uNoise,vL.xz*.16).b;wn_=wn_*.7+texture2D(uNoise,vL.xz*.52+.3).b*.3;
 float pud_=up_*smoothstep(.66-uWet*.34,.76-uWet*.26,wn_)*smoothstep(.12,.5,uWet)*${deck?'1.':'.55'};
 normal=normalize(mix(normal,nonPerturbedNormal,pud_*.93));
 if(uRain>.05&&up_>.3){vec2 rp_=ripple(vL.xz)*uRain*(.10+.24*pud_);normal=normalize(normal+(viewMatrix*vec4(rp_.x,0.,rp_.y,0.)).xyz);}
 float w_=clamp(uWet*${k.toFixed(2)},0.,1.);roughnessFactor=mix(roughnessFactor,max(.16,roughnessFactor*.42),w_*(.45+.55*up_));roughnessFactor=mix(roughnessFactor,.045,pud_);metalnessFactor*=1.-pud_;diffuseColor.rgb*=1.-w_*(.16+.22*up_)-pud_*.18;`)
 .replace('#include <opaque_fragment>',(deck?`if(uDeckRefl>.01){vec2 ru_=gl_FragCoord.xy/uRes;ru_.x=1.-ru_.x;vec2 of_=(normal-nonPerturbedNormal).xy*.10;vec3 rc_=texture2D(uRefl,ru_+vec2(-of_.x,of_.y)).rgb;float fr_=.05+.95*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),5.);outgoingLight=mix(outgoingLight,rc_,clamp(fr_*1.25+.05,0.,.85)*max(pud_,uWet*.25*up_)*uDeckRefl);}`:'')+'\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>'wet'+deck+k;return m}
export const pbr=(set,o={},w={})=>wetMat(new T.MeshStandardMaterial({map:TX[set+'_c'],normalMap:TX[set+'_n'],roughnessMap:TX[set+'_r'],metalnessMap:TX[set+'_r'],roughness:1,metalness:1,vertexColors:true,...o}),w);
// organic skin / cloth / leather, driven by baked per-vertex material id
export function charMat(o={}){const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,metalness:0,...o});m.userData.soak={value:0};m.userData.fade={value:1};m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCloth:{value:TX.cloth_n},uSoak:m.userData.soak,uFade:m.userData.fade,uSunDir:U.uSunDir,uSunCol:U.uSunCol});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;attribute float mt;varying float vAo,vMt;varying vec3 vP,vN0;').replace('#include <begin_vertex>','#include <begin_vertex>\nvAo=ao;vMt=mt;vP=position;vN0=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAo,vMt;varying vec3 vP,vN0;uniform sampler2D uCloth;uniform float uSoak,uFade;uniform vec3 uSunDir,uSunCol;')
 .replace('#include <roughnessmap_fragment>',`if(uFade<.999&&fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))>uFade)discard;float roughnessFactor=roughness;float sk_=1.-step(.5,vMt),cl_=step(.5,vMt)*(1.-step(1.5,vMt)),rb_=step(1.5,vMt)*(1.-step(2.5,vMt)),kn_=step(2.5,vMt)*(1.-step(3.5,vMt)),sh_=step(3.5,vMt)*(1.-step(4.5,vMt)),sc_=step(6.5,vMt);
 roughnessFactor=sk_*.52+cl_*.74+rb_*.46+kn_*.95+sh_*.28+step(4.5,vMt)*(1.-step(6.5,vMt))*.8+sc_*.42;roughnessFactor=mix(roughnessFactor,.2,uSoak*.75);diffuseColor.rgb*=1.-uSoak*.28*(1.-sk_*.6);`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(cl_+kn_+sc_>.5){vec3 b_=pow(abs(vN0),vec3(4.));b_/=b_.x+b_.y+b_.z;float f_=cl_*7.+kn_*4.+sc_*2.4;vec3 t_=(texture2D(uCloth,vP.zy*f_).xyz*b_.x+texture2D(uCloth,vP.xz*f_).xyz*b_.y+texture2D(uCloth,vP.xy*f_).xyz*b_.z)*2.-1.;normal=normalize(normal+(t_.x*vec3(1.,0.,0.)+t_.y*vec3(0.,1.,0.))*(cl_*.30+kn_*.5+sc_*.5));}`)
 .replace('#include <aomap_fragment>',`float aoC_=mix(1.,vAo,.85);reflectedLight.indirectDiffuse*=aoC_;reflectedLight.indirectSpecular*=aoC_;reflectedLight.directDiffuse*=mix(1.,aoC_,.55);
 {vec3 Vv_=normalize(vViewPosition);float rm_=pow(1.-clamp(dot(Vv_,normal),0.,1.),3.);vec3 Lv_=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*rm_*(.25+.75*clamp(dot(-Vv_,Lv_)*.5+.5,0.,1.))*.34*aoC_;reflectedLight.indirectDiffuse+=sk_*diffuseColor.rgb*vec3(1.,.35,.2)*rm_*.12;}`)};
 return m}
// ---------- geometry kit ----------
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_n=new T.Matrix3();
export class Kit{ // accumulates parts by material, merges to few draws
 constructor(){this.b={}}
 add(mat,g,{p=[0,0,0],r=[0,0,0],s=1,c=0xffffff,uv=0,ao=0}={}){g=g.index?g.toNonIndexed():g;_m.compose(V3(...p),_q.setFromEuler(_e.set(...r)),Array.isArray(s)?V3(...s):V3(s,s,s));const P=g.attributes.position.clone(),N=g.attributes.normal.clone(),n=P.count;P.applyMatrix4(_m);N.applyNormalMatrix(_n.getNormalMatrix(_m));const uvs=g.attributes.uv?g.attributes.uv.clone():new T.BufferAttribute(new Float32Array(n*2),2);
  if(uv)for(let i=0;i<n;i++){const a=Math.abs(N.getX(i)),b=Math.abs(N.getY(i)),d=Math.abs(N.getZ(i));if(b>=a&&b>=d)uvs.setXY(i,P.getX(i)*uv,P.getZ(i)*uv);else if(a>=d)uvs.setXY(i,P.getZ(i)*uv,P.getY(i)*uv);else uvs.setXY(i,P.getX(i)*uv,P.getY(i)*uv)}
  const col=new Float32Array(n*3),C=new T.Color(c),vc=g.attributes.color;for(let i=0;i<n;i++){const k=ao?lerp(1-ao,1,sm(0,1,P.getY(i))):1;col[i*3]=C.r*k*(vc?vc.getX(i):1);col[i*3+1]=C.g*k*(vc?vc.getY(i):1);col[i*3+2]=C.b*k*(vc?vc.getZ(i):1)}(this.b[mat]??=[]).push([P.array,N.array,uvs.array,col]);return this}
 geo(k){const L=this.b[k],o=new T.BufferGeometry();['position','normal','uv','color'].forEach((s,i)=>{let n=0;for(const x of L)n+=x[i].length;const a=new Float32Array(n);n=0;for(const x of L){a.set(x[i],n);n+=x[i].length}o.setAttribute(s,new T.BufferAttribute(a,i==2?2:3))});return o}
 build(M,sh=true){const g=new T.Group();for(const k in this.b){const m=new T.Mesh(this.geo(k),M[k]);m.castShadow=sh&&!M[k].transparent;m.receiveShadow=true;m.name=k;g.add(m)}return g}}
export const rbox=(w,h,d,r=.03,sg=2)=>{r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const g=new T.BoxGeometry(w,h,d,sg*2+1,sg*2+1,sg*2+1).toNonIndexed(),P=g.attributes.position,N=g.attributes.normal,a=[w/2-r,h/2-r,d/2-r],R=[w,h,d],n=sg*2+1;const v=[0,0,0],c=[0,0,0];
 for(let i=0;i<P.count;i++){v[0]=P.getX(i);v[1]=P.getY(i);v[2]=P.getZ(i);for(let j=0;j<3;j++){const t=Math.round((v[j]/R[j]+.5)*n);let x;if(t<=sg)x=-R[j]/2+r*(1-Math.cos(t/sg*Math.PI/2)*1);else x=R[j]/2-r*(1-Math.cos((n-t)/sg*Math.PI/2));if(t<=sg)x=-R[j]/2+r*(1-Math.cos(t/sg*Math.PI/2));v[j]=x;c[j]=clamp(x,-a[j],a[j])}
  let dx=v[0]-c[0],dy=v[1]-c[1],dz=v[2]-c[2];const l=Math.hypot(dx,dy,dz);if(l>1e-6){dx/=l;dy/=l;dz/=l;P.setXYZ(i,c[0]+dx*r,c[1]+dy*r,c[2]+dz*r);N.setXYZ(i,dx,dy,dz)}else P.setXYZ(i,...v)}return g};
export const cyl=(r1,r2,h,n=20,b=.02)=>{b=Math.min(b,h/2-.001,r1*.6,r2*.6);const q=Math.PI/2,p=[[0,-h/2]];for(let i=0;i<=3;i++)p.push([r1-b+Math.sin(i/3*q)*b,-h/2+b-Math.cos(i/3*q)*b]);for(let i=0;i<=3;i++)p.push([r2-b+Math.cos(i/3*q)*b,h/2-b+Math.sin(i/3*q)*b]);p.push([0,h/2]);return lathe(p,n)};
export const lathe=(p,n=24)=>{const g=new T.LatheGeometry(p.map(a=>new T.Vector2(Math.max(a[0],.0001),a[1])),n);return crease(g,p,n)};
function crease(g){const h=g.toNonIndexed();h.computeVertexNormals();const P=h.attributes.position,N=h.attributes.normal,M=new Map(),key=i=>`${P.getX(i).toFixed(3)},${P.getY(i).toFixed(3)},${P.getZ(i).toFixed(3)}`;for(let i=0;i<P.count;i++){const k=key(i);(M.get(k)||M.set(k,[]).get(k)).push([N.getX(i),N.getY(i),N.getZ(i),i])}for(const L of M.values())for(const a of L){let x=0,y=0,z=0;for(const b of L)if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]>.72){x+=b[0];y+=b[1];z+=b[2]}const l=Math.hypot(x,y,z)||1;N.setXYZ(a[3],x/l,y/l,z/l)}return h}
export {crease};
export const tube=(pts,r,n=8,seg,closed=false)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V3(...p)),closed,'catmullrom',.4),seg||pts.length*5,r,n,closed);
export const bar=(a,b,r,n=8)=>{const A=V3(...a),B=V3(...b),L=A.distanceTo(B),g=cyl(r,r,L,n,r*.3);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),B.clone().sub(A).normalize()));const m=A.add(B).multiplyScalar(.5);g.translate(m.x,m.y,m.z);return g};
export const canvasTex=(w,h,f,srgb=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;return t};
