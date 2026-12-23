// Background network: a layered neural net with signals moving through it.
// Sending a chat message sets off a burst. Stops when off screen or when reduced motion is on.
for(const cv of document.querySelectorAll('canvas.net')){
 const g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let W,H,nodes,edges,sig=[],on=false,last=0,wait=0;
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 function build(){
  const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);
  seed=7;nodes=[];edges=[];sig=[];
  const cols=Math.max(4,Math.round(W/150)),layers=[];
  for(let c=0;c<=cols;c++){const n=4+Math.floor(rnd()*3),L=[];for(let i=0;i<n;i++){L.push(nodes.length);nodes.push({x:(c+(rnd()-.5)*.5)*W/cols,y:76+(i+.5+(rnd()-.5)*.6)*(H-76)/n,r:2+rnd()*3.5,h:0})}layers.push(L)}
  for(let c=0;c<cols;c++)for(const a of layers[c])for(const b of layers[c+1])if(rnd()<.55)edges.push([a,b]);
  for(const n of nodes)n.out=[];edges.forEach((e,i)=>nodes[e[0]].out.push(i));
  draw(0);
 }
 // Quiet behind the text on the left, clearer towards the right
 const fade=x=>W<820?.16:.1+.75*Math.max(0,Math.min(1,(x/W-.38)/.4));
 function draw(dt){
  g.clearRect(0,0,W,H);g.lineWidth=1;
  for(const[a,b]of edges){const p=nodes[a],q=nodes[b];g.strokeStyle=`rgba(143,135,255,${.42*fade((p.x+q.x)/2)})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}
  for(const n of nodes){n.h=Math.max(0,n.h-dt*1.4);g.fillStyle=n.h?`rgba(255,178,122,${(.35+.65*n.h)*Math.min(1,fade(n.x)+.15)})`:`rgba(169,163,255,${fade(n.x)})`;g.beginPath();g.arc(n.x,n.y,n.r+n.h*3,0,7);g.fill()}
  sig=sig.filter(s=>{const[a,b]=edges[s.e],p=nodes[a],q=nodes[b];s.t+=dt*1.5;const t=Math.min(1,s.t),x=p.x+(q.x-p.x)*t,y=p.y+(q.y-p.y)*t;
   g.fillStyle=`rgba(255,178,122,${Math.min(1,fade(x)+.15)})`;g.beginPath();g.arc(x,y,2.4,0,7);g.fill();
   if(s.t<1)return true;q.h=1;if(q.out.length&&sig.length<60)sig.push({e:q.out[Math.floor(Math.random()*q.out.length)],t:0,fresh:1});return false}).concat(sig.filter(s=>s.fresh&&delete s.fresh));
 }
 const fire=n=>{for(let i=0;i<n;i++)sig.push({e:Math.floor(Math.random()*edges.length),t:0})};
 function loop(now){if(!on)return;const dt=Math.min(.05,(now-last)/1000);last=now;wait-=dt;if(wait<0){if(sig.length<14)fire(2);wait=.7}draw(dt);requestAnimationFrame(loop)}
 new ResizeObserver(build).observe(cv);
 if(!calm){
  new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was){last=performance.now();requestAnimationFrame(loop)}}).observe(cv);
  addEventListener('ai-pulse',()=>on&&fire(18));
 }
}
