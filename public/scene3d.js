// The 3D stack at the top of the home page: database, server, AI agent, chat window.
// Drag to turn it, tap a layer to pull it out. three.min.js is three.js r180 (MIT licence).
{
const box=document.getElementById('stack'),cv=box.querySelector('canvas'),info=document.getElementById('layerinfo');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,T=window.THREE;
const LAYERS=[
 ['Chat window','React, Next.js and TypeScript. The part people see and tap.'],
 ['AI agent','LLM tool calling, RAG and prompts. It decides what to do next.'],
 ['Server','Node.js, Express, NestJS and FastAPI. It checks every request.'],
 ['Database','MongoDB, PostgreSQL and Pinecone. The facts behind each answer.']];
const btn=LAYERS.map(([n],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed','false');b.onclick=()=>pick(sel===i?-1:i);box.append(b);return b});
let gl,sel=-1,draw=()=>{};
function pick(i){sel=i;btn.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));info.textContent=i<0?'Tap a layer to see what I use there.'+(gl?' Drag the model to turn it.':''):LAYERS[i][1];draw()}
try{gl=T&&new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch{}
if(!gl)box.classList.add('flat');
else{
 gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,100);
 sc.environment=new T.PMREMGenerator(gl).fromScene(new T.RoomEnvironment(),.04).texture;sc.environmentIntensity=.45;
 sc.add(new T.HemisphereLight(0xb9b4ff,0x1a1260,.9));
 const key=new T.DirectionalLight(0xffffff,2.6);key.position.set(5,14,8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=.03;
 Object.assign(key.shadow.camera,{left:-6,right:6,top:8,bottom:-8,near:1,far:32});sc.add(key);
 const rim=new T.PointLight(0xffb27a,40,18);rim.position.set(-6,2,-4);sc.add(rim);

 const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.35,metalness:.1,...o});
 const violet=std(0x5a4dff),pale=std(0xdedbff),white=std(0xffffff),dark=std(0x1d1663,{roughness:.45}),apricot=std(0xffb27a,{emissive:0xff8a3c,emissiveIntensity:.9});
 // A rounded slab, lying flat unless told otherwise
 function slab(w,d,h,r,mat,flat=true){
  const s=new T.Shape(),x=-w/2,y=-d/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+d-r);s.absarc(x+w-r,y+d-r,r,0,Math.PI/2);s.lineTo(x+r,y+d);s.absarc(x+r,y+d-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
  const b=Math.min(.05,h/4),g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:10});g.translate(0,0,b);if(flat)g.rotateX(-Math.PI/2);
  return add(new T.Mesh(g,mat));
 }
 const add=m=>{m.castShadow=m.receiveShadow=true;return m};
 const at=(m,x,y,z)=>{m.position.set(x,y,z);return m};

 const root=new T.Group();sc.add(root);
 const GAP=2.35,layers=LAYERS.map((_,i)=>{
  const g=new T.Group(),base=new T.MeshPhysicalMaterial({color:0x4034c9,roughness:.22,metalness:.05,transparent:true,opacity:.93,clearcoat:1,clearcoatRoughness:.2,emissive:0x6a5cff,emissiveIntensity:.12});
  g.add(slab(4.3,4.3,.24,.55,base));g.userData={i,base,y:(1.5-i)*GAP-.55,hot:0};g.position.y=g.userData.y;root.add(g);return g});

 // Chat window: a screen with raised message bubbles
 const chat=new T.Group();chat.position.set(0,.3,-.35);chat.rotation.x=-.16;layers[0].add(chat);
 chat.add(at(slab(3.5,2.5,.18,.24,dark,false),0,1.28,0),at(slab(3.5,.42,.05,.15,violet,false),0,2.3,.17));
 const bubbles=[[.62,1.82,1.85,.36,violet],[-.62,1.3,1.9,.4,white],[-.85,.8,1.4,.36,white],[.8,.36,1.4,.32,apricot]].map(([x,y,w,h,m])=>{const b=at(slab(w,h,.16,.14,m,false),x,y,.19);chat.add(b);return b});
 for(const x of[-1.45,-1.25,-1.05])chat.add(at(add(new T.Mesh(new T.SphereGeometry(.055,16,12),pale)),x,2.3,.25));

 // AI agent: a glowing core inside a turning network
 const ai=new T.Group();ai.position.y=1.28;layers[1].add(ai);
 const coreM=std(0x7a6cff,{emissive:0x5a48ff,emissiveIntensity:1.1,roughness:.2}),core=add(new T.Mesh(new T.IcosahedronGeometry(.42,4),coreM));ai.add(core);
 const N=34,pts=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;pts.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(i%3?.98:.84))}
 const seg=[];pts.forEach((p,i)=>pts.map((q,k)=>[p.distanceTo(q),k]).sort((a,b)=>a[0]-b[0]).slice(1,4).forEach(([,k])=>k>i&&seg.push(...p.toArray(),...pts[k].toArray())));
 pts.forEach((p,i)=>i%3===0&&seg.push(0,0,0,...p.toArray()));
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(seg,3));
 const net=new T.Group();net.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0xbdb7ff,transparent:true,opacity:.6})));
 pts.forEach((p,i)=>net.add(at(add(new T.Mesh(new T.SphereGeometry(i%5?.055:.09,16,12),i%5?pale:apricot)),p.x,p.y,p.z)));ai.add(net);

 // Server: racks with status lights
 const leds=[];
 [-1.25,0,1.25].forEach((x,n)=>{const h=[1.15,1.5,1.0][n];layers[2].add(at(slab(.95,2.3,h,.12,dark),x,.24,0));
  for(let k=0;k<Math.floor(h/.27);k++){const y=.42+k*.27;layers[2].add(at(slab(.72,.16,.03,.05,violet,false),x,y,1.2));
   const m=new T.MeshBasicMaterial({color:0xffb27a}),l=at(new T.Mesh(new T.SphereGeometry(.035,10,8),m),x+.27,y,1.245);leds.push([m,n*2+k*1.7]);layers[2].add(l)}});

 // Database: stacked discs
 const disc=new T.CylinderGeometry(.62,.62,.3,48),ring=new T.TorusGeometry(.62,.022,8,64).rotateX(Math.PI/2);
 [[-1.05,.75,3],[1.05,.75,2],[0,-.95,4]].forEach(([x,z,n])=>{for(let k=0;k<n;k++){const y=.42+k*.36;layers[3].add(at(add(new T.Mesh(disc,k%2?pale:violet)),x,y,z),at(new T.Mesh(ring,apricot),x,y+.17,z))}});

 // Signals run down from the chat to the database and back up
 const sg=new T.SphereGeometry(.085,16,12),sm=new T.MeshBasicMaterial({color:0xffc08f}),rail=new T.MeshBasicMaterial({color:0x8f87ff,transparent:true,opacity:.35});
 const top=layers[0].userData.y,bot=layers[3].userData.y,sigs=[[-1.8,1.8],[1.8,1.8],[1.8,-1.8],[-1.8,-1.8]].map(([x,z],i)=>{
  root.add(at(new T.Mesh(new T.CylinderGeometry(.014,.014,top-bot,6),rail),x,(top+bot)/2+.12,z));
  const m=at(new T.Mesh(sg,sm),x,top,z);root.add(m);return{m,t:i*.27,down:i%2===0,v:.3+i*.03}});

 let W=0,H=0,yaw=-.62,want=-.62,tilt=0,drag=null,on=true,last=0,time=2.2,boost=0;
 const v=new T.Vector3(),ray=new T.Raycaster(),pt=new T.Vector2();
 function size(){W=box.clientWidth;H=box.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,W<500?1.75:2));gl.setSize(W,H,false);
  cam.aspect=W/H;const fit=Math.max(1.06,1.02/cam.aspect);cam.position.set(0,7.9*fit,22.5*fit);cam.lookAt(0,.42,0);cam.setViewOffset(W,H,W*.11,0,W,H);cam.updateProjectionMatrix();frame(0)}
 function frame(dt){
  time+=dt;yaw+=(want-yaw)*(dt?Math.min(1,dt*7):1);root.rotation.y=yaw+(calm||drag?0:Math.sin(time*.45)*.16);root.rotation.x=tilt;
  net.rotation.y=time*.35;net.rotation.x=Math.sin(time*.3)*.2;core.scale.setScalar(1+Math.sin(time*2.4)*.05);
  bubbles.forEach((b,i)=>{const p=calm?1:Math.min(1,Math.max(0,((time*.5)%4.6-i*.6)*3.2)),e=1-(1-p)**3;b.scale.setScalar(Math.max(.001,e));b.visible=p>0});
  leds.forEach(([m,o])=>m.color.setHex(Math.sin(time*3+o)>-.2?0xffb27a:0x3a3190));
  boost=Math.max(0,boost-dt*.5);
  for(const s of sigs){s.t+=dt*s.v*(1+boost*3);if(s.t>1){s.t=0;s.down=!s.down}
   const y=s.down?top+(bot-top)*s.t:bot+(top-bot)*s.t;s.m.position.y=y+.12;for(const l of layers)if(Math.abs(l.userData.y-y)<.16)l.userData.hot=1}
  const c=Math.cos(root.rotation.y),n=Math.sin(root.rotation.y);
  for(const l of layers){const u=l.userData,o=u.i===sel?1.5:0,k=dt?Math.min(1,dt*8):1;l.position.x+=(-n*o-l.position.x)*k;l.position.z+=(c*o-l.position.z)*k;
   u.hot=Math.max(0,u.hot-dt*1.8);u.base.emissiveIntensity=.12+u.hot*.5+(u.i===sel?.75:0);
   v.set(0,u.y+(u.i<2?1.1:.6),0).project(cam);btn[u.i].style.top=(1-v.y)*H/2+'px'}
  gl.render(sc,cam);
 }
 function loop(t){if(!on||calm)return;const dt=Math.min(.05,(t-last)/1000);last=t;frame(dt);requestAnimationFrame(loop)}
 const start=()=>{last=performance.now();requestAnimationFrame(loop)};
 draw=()=>{if(calm)frame(0)};
 new ResizeObserver(size).observe(box);
 new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)start()}).observe(box);
 addEventListener('ai-pulse',()=>boost=1);
 const hit=e=>{const r=cv.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pt,cam);let o=ray.intersectObjects(layers,true)[0]?.object;while(o&&!layers.includes(o))o=o.parent;return o?o.userData.i:-1};
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,w:want,k:tilt,far:0};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!drag){if(e.pointerType==='mouse')cv.style.cursor=hit(e)<0?'grab':'pointer';return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.far=Math.max(drag.far,Math.hypot(dx,dy));want=drag.w+dx*.009;if(e.pointerType==='mouse')tilt=Math.max(-.3,Math.min(.45,drag.k+dy*.004));cv.style.cursor='grabbing';draw()});
 cv.addEventListener('pointerup',e=>{if(drag&&drag.far<6){const i=hit(e);pick(i===sel?-1:i)}drag=null});
 cv.addEventListener('pointercancel',()=>drag=null);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;box.classList.add('flat')});
 size();start();
}
pick(-1);
}
