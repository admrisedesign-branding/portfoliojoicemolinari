// Midnight Mystery — the dossier picture: the place of the case and its six suspects, drawn live
(function(){
window.MM_STAGE=function(c){const W=900,H=1000,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),SC=MM_SCENERY,T=48;const st=MM_WORLD.STYLE[c.loc],rooms=c.map.rooms;
 const loaded=[];const looks=MM_GAME.castLooks(c).map(k=>{const i=new Image();loaded.push(new Promise(r=>{i.onload=i.onerror=r}));i.src='img/npc/'+k+'.webp';return i});
 const draw=()=>{const k=3.75,wy=560;g.fillStyle=SC.old(st.cap,.1);g.fillRect(0,0,W,H);
  // wall
  g.save();g.translate(0,wy);g.scale(k,k);for(let i=0;i<6;i++){const f=document.createElement('canvas');f.width=T*2;f.height=150*2;const q=f.getContext('2d');q.scale(2,2);q.translate(0,0);MM_WORLD.drawWallTile(q,0,92-T,1,2,2,2,st,[0,3,6,1,0,3].map((z,j)=>z)[(i+c.n)%6],0,58,c.loc);g.drawImage(f,0,0,T*2,92*2,i*T-10,-92,T+.3,92)}g.restore();
  const top=wy-92*k;const cg=g.createLinearGradient(0,0,0,top);cg.addColorStop(0,'#0e0705');cg.addColorStop(1,SC.old(st.wall[2],.3));g.fillStyle=cg;g.fillRect(0,0,W,top);g.fillStyle=SC.INK;g.fillRect(0,top-3,W,7);
  // floor
  g.save();g.beginPath();g.rect(0,wy,W,H-wy);g.clip();g.translate(0,wy);g.scale(2.6,2.6);MM_WORLD.paintFloor(g,st.floors[c.n%st.floors.length],0,0,T*8,T*4,c.n);g.restore();
  let sg=g.createLinearGradient(0,wy,0,wy+70);sg.addColorStop(0,'rgba(20,9,4,.6)');sg.addColorStop(1,'rgba(20,9,4,0)');g.fillStyle=sg;g.fillRect(0,wy,W,70);
  // furniture of this very building
  const F=[];[0,1,2,3].forEach(i=>MM_WORLD.furnFor(rooms[(i*3+c.n)%12],c.loc).forEach(t=>{if(!F.includes(t))F.push(t)}));let x=14+(c.n%3)*16;for(const t of F){const w=MM_WORLD.FSIZE[t][0];const pw=w*T*2.85;if(x+pw>W-8)continue;const s=MM_WORLD.furnSprite({type:t,w,x:c.n,col:st.fcol[(F.indexOf(t)+c.n)%st.fcol.length],open:0});g.drawImage(s,x-s.ox*2.85,wy+34-s.by*2.85,s.w*2.85,s.h*2.85);x+=pw+26}
  // suspects, two rows
  const put=(im,cx,fy,h)=>{if(!im.naturalWidth)return;const w=im.naturalWidth/im.naturalHeight*h;g.fillStyle='rgba(20,9,4,.45)';g.beginPath();g.ellipse(cx,fy-2,w*.3,h*.035,0,0,7);g.fill();g.drawImage(im,cx-w/2,fy-h*.963,w,h)};
  [[170,770],[450,755],[730,770]].forEach(([a,b],i)=>put(looks[i],a,b,350));
  g.fillStyle='rgba(18,8,4,.2)';g.fillRect(0,0,W,H);
  [[250,945],[530,960],[800,945]].forEach(([a,b],i)=>put(looks[i+3],a-60,b,430));
  // one lamp, old light
  g.save();g.globalCompositeOperation='multiply';const v=g.createRadialGradient(450,560,120,450,600,720);v.addColorStop(0,'#fff3d8');v.addColorStop(.55,'#e6c49c');v.addColorStop(1,'#5a3422');g.fillStyle=v;g.fillRect(0,0,W,H);g.restore();
  const{part,ln,O}=SC.pen(g);ln([[450,-5],[450,70]],6);part([[350,140],[550,140],[500,68],[400,68]],'#8a2f2a',{r:10,w:6});O(450,141,92,13,'#ffe3a4',{w:5});
  g.save();g.globalCompositeOperation='screen';const l=g.createLinearGradient(0,140,0,900);l.addColorStop(0,'rgba(255,205,120,.42)');l.addColorStop(1,'rgba(255,205,120,0)');g.fillStyle=l;g.beginPath();g.moveTo(365,146);g.lineTo(535,146);g.lineTo(900,1000);g.lineTo(0,1000);g.fill();g.restore()};
 draw();Promise.all(loaded).then(draw);return cv}
})();
