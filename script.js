const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const art=$('art'),a=art.getContext('2d'),fx=$('fx'),f=fx.getContext('2d');
let W,H,sparks=[],last=0;
function size(){const d=Math.min(devicePixelRatio||1,innerWidth<700?1.25:1.75);W=innerWidth;H=innerHeight;for(const c of [art,fx]){c.width=W*d;c.height=H*d;c.getContext('2d').setTransform(d,0,0,d,0,0)}}
addEventListener('resize',size);size();
const gold=['#c88700','#eaa400','#ffc933','#a96500','#ff8a1f'];
function rangoli(s,p){
  const R=Math.min(W,H)*(.36+p*.24);
  a.save();a.translate(W/2,H/2);a.lineWidth=1.5;
  for(let k=0;k<7;k++){
    const n=8+k*4,r=R*(k+1)/7;
    a.save();a.rotate((k%2?-1:1)*(s*.06+p*3));
    a.strokeStyle=gold[k%4];a.fillStyle=gold[(k+2)%5];
    for(let i=0;i<n;i++){
      a.rotate(Math.PI*2/n);
      a.beginPath();a.moveTo(0,r*.62);a.bezierCurveTo(r*.24,r*.78,r*.14,r,0,r*1.12);a.bezierCurveTo(-r*.14,r,-r*.24,r*.78,0,r*.62);
      a.globalAlpha=.09;a.fill();a.globalAlpha=.45;a.stroke();
      a.beginPath();a.arc(0,r*1.18,2.4,0,7);a.fill();
    }
    a.restore();
  }
  a.restore();
}
// 3D particle sculpture: sphere, ring, double helix, galaxy
const M=innerWidth<700?420:850;
function form(k,i){
  const t=i/M,q=i*2.39996;
  if(k===0){const y=1-2*t,r=Math.sqrt(1-y*y);return[Math.cos(q)*r,y,Math.sin(q)*r]}
  if(k===1){const u=t*Math.PI*2,w=i*.71,r=1+.3*Math.cos(w);return[Math.cos(u)*r,.3*Math.sin(w),Math.sin(u)*r]}
  if(k===2){const u=t*Math.PI*7+(i%2)*Math.PI,r=i%11?.55:.55*Math.random();return[Math.cos(u)*r,t*2.6-1.3,Math.sin(u)*r]}
  const r=Math.sqrt(t)*1.35,u=r*4+(i%4)*Math.PI/2;return[Math.cos(u)*r,Math.sin(i*7)*.08*(1.4-r),Math.sin(u)*r];
}
const forms=[0,1,2,3].map(k=>Array.from({length:M},(_,i)=>form(k,i)));
function sculpture(s,p){
  const at=Math.min(p*3,2.999),k=Math.floor(at),m=at-k,blend=m*m*(3-2*m);
  const R=Math.min(W,H)*.43,turn=s*.25+p*5,c=Math.cos(turn),n=Math.sin(turn),ct=Math.cos(.45),st=Math.sin(.45);
  for(let i=0;i<M;i++){
    const A=forms[k][i],B=forms[k+1][i];
    const x=A[0]+(B[0]-A[0])*blend,y=A[1]+(B[1]-A[1])*blend,z=A[2]+(B[2]-A[2])*blend;
    const X=x*c-z*n,Z=x*n+z*c,Y=y*ct-Z*st,D=y*st+Z*ct,near=3.2/(3.2-D);
    a.globalAlpha=Math.max(.15,.45+D*.3);a.fillStyle=gold[i%4];
    const d=2.6*near;a.fillRect(W/2+X*R*near-d/2,H/2+Y*R*near-d/2,d,d);
  }
  a.globalAlpha=1;
}
const cracker=['#ffffff','#ffd000','#00a84f','#1565ff'];
let shot=0;
function burst(x,y){
  if(calm)return;
  const c=cracker[shot++%4];
  for(let i=0;i<(innerWidth<700?55:100);i++){const q=i/(innerWidth<700?55:100)*Math.PI*2,v=i%2?Math.random()*3+4:Math.random()*3+1;
    sparks.push({x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,l:1,c})}
}
const petals=Array.from({length:22},()=>({x:Math.random(),y:Math.random(),r:Math.random()*6+4,v:Math.random()*.05+.025,q:Math.random()*7}));
function frame(ms){
  const s=calm?0:ms/1000,p=scrollY/Math.max(1,document.body.scrollHeight-H);
  a.clearRect(0,0,W,H);f.clearRect(0,0,W,H);rangoli(s,p);sculpture(s,p);
  petals.forEach((q,i)=>{
    f.save();f.translate(q.x*W+Math.sin(s+q.q)*30,((q.y+s*q.v)%1)*H);f.rotate(s+q.q);
    f.globalAlpha=.65;f.fillStyle=['#d9536a','#f3a6b3','#fff'][i%3];
    f.beginPath();f.ellipse(0,0,q.r,q.r*(.25+.3*Math.abs(Math.sin(s*2+q.q))),0,0,7);f.fill();f.restore();
  });
  sparks=sparks.filter(q=>q.l>0);
  f.lineWidth=2.5;f.lineCap='round';
  for(const q of sparks){q.x+=q.vx;q.y+=q.vy;q.vx*=.965;q.vy=q.vy*.965+.05;q.l-=.012;
    f.globalAlpha=Math.max(q.l,0);f.beginPath();f.moveTo(q.x-q.vx*5,q.y-q.vy*5);f.lineTo(q.x,q.y);
    if(q.c==='#ffffff'){f.strokeStyle='#a87000';f.lineWidth=5;f.stroke()}
    f.strokeStyle=q.c;f.lineWidth=2.8;f.stroke()}
  if(!calm&&ms-last>2600){last=ms;burst(Math.random()*W,H*.1+Math.random()*H*.35)}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
function tick(){
  let s=Math.max(0,Math.floor((new Date(2027,0,1)-new Date())/1000));
  $('timer').textContent=s?`${Math.floor(s/86400)} days ${Math.floor(s/3600)%24} hours ${Math.floor(s/60)%60} min ${s%60} sec`:'2027 is here!';
}
setInterval(tick,1000);tick();
addEventListener('pointerdown',e=>{if(!e.target.closest('input'))burst(e.clientX,e.clientY)});
$('env').onclick=()=>{const o=$('env').classList.toggle('open');if(o)burst(W/2,H*.3)};
function named(n){$('greet').textContent=n?`Happy New Year, ${n}`:'Happy New Year';$('to').textContent=n?`Dear ${n}`:'Dear friend'}
$('name').value=new URLSearchParams(location.search).get('to')||'';named($('name').value);
$('name').oninput=e=>named(e.target.value.trim());
$('share').onclick=async()=>{
  const u=new URL(location.href);u.searchParams.set('to',$('name').value.trim());
  try{await navigator.clipboard.writeText(u.href);$('share').textContent='Link copied'}catch{history.replaceState(null,'',u);$('share').textContent='Copy it from the address bar'}
};
$('boom').onclick=()=>{for(let i=0;i<24;i++)setTimeout(()=>burst(Math.random()*W,Math.random()*H*.75),i*220)};

// Extra effects: word-forming particles, rockets, lanterns and touch sparkles
const top3=document.createElement('canvas');top3.setAttribute('aria-hidden','true');top3.style.zIndex=2;document.body.append(top3);
const g=top3.getContext('2d'),off=document.createElement('canvas'),o=off.getContext('2d',{willReadFrequently:true});
const dots=Array.from({length:innerWidth<700?450:900},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:0,vy:0,tx:0,ty:0}));
let word=-1,rockets=[],trail=[],touch={x:-999,y:-999},prev=0;
const lamps=Array.from({length:12},()=>({x:Math.random(),y:Math.random(),s:Math.random()*.6+.6,v:Math.random()*.025+.015}));
function shape(text){
  off.width=W;off.height=H;
  const lines=text.split('|'),size=Math.min(W*.9/Math.max(...lines.map(l=>l.length))*1.7,H/4);
  o.font=`${size}px 'Rozha One', serif`;o.textAlign='center';o.textBaseline='middle';
  lines.forEach((l,i)=>o.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*size*1.1,W*.94));
  const d=o.getImageData(0,0,W,H).data,pts=[];
  for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)if(d[(y*W+x)*4+3]>128)pts.push([x,y]);
  if(pts.length)dots.forEach((q,i)=>{[q.tx,q.ty]=pts[Math.floor(i*pts.length/dots.length)]});
}
addEventListener('resize',()=>{word=-1;fit()});
function fit(){const d=Math.min(devicePixelRatio||1,innerWidth<700?1.25:1.75);top3.width=W*d;top3.height=H*d;g.setTransform(d,0,0,d,0,0)}
fit();
addEventListener('pointermove',e=>{touch={x:e.clientX,y:e.clientY};if(!calm)for(let i=0;i<3;i++)trail.push({x:e.clientX,y:e.clientY,vx:Math.random()*2-1,vy:Math.random()*2-1,l:1})});
function extra(ms){
  g.clearRect(0,0,W,H);
  const s=calm?0:ms/1000;
  lamps.slice(0,4).forEach(l=>{
    const x=l.x*W+Math.sin(s*.7+l.s*9)*20,y=H+60-((l.y+s*l.v)%1)*(H+120),r=13*l.s;
    g.globalAlpha=.75;g.fillStyle='#ffb31f';
    g.beginPath();g.moveTo(x-r,y-r);g.quadraticCurveTo(x,y-r*2,x+r,y-r);g.lineTo(x+r*.65,y+r);g.lineTo(x-r*.65,y+r);g.fill();
    g.shadowBlur=0;g.fillStyle='#fff6c8';g.fillRect(x-r*.3,y+r*.4,r*.6,r*.5);
  });
  const box=$('magic').getBoundingClientRect();
  if(box.top<H*.6&&box.bottom>H*.4){
    const name=$('name').value.trim(),words=['HAPPY','NEW|YEAR','2027',name?name.toUpperCase():'FOR YOU'];
    const n=Math.floor(s/2.8)%words.length;
    if(n!==word){word=n;shape(words[n])}
    g.globalAlpha=1;
    dots.forEach((q,i)=>{
      if(calm){q.x=q.tx;q.y=q.ty}else{
        q.vx=(q.vx+(q.tx-q.x)*.012)*.88;q.vy=(q.vy+(q.ty-q.y)*.012)*.88;
        const dx=q.x-touch.x,dy=q.y-touch.y,far=Math.hypot(dx,dy);
        if(far<70&&far>0){q.vx+=dx/far*3;q.vy+=dy/far*3}
        q.x+=q.vx;q.y+=q.vy}
      g.fillStyle=['#8a5200','#c88700','#e59a00'][i%3];g.fillRect(q.x-1.5,q.y-1.5,3.4,3.4);
    });
  }else word=-1;
  if(false){prev=ms;rockets.push({x:Math.random()*W,y:H,end:H*(.1+Math.random()*.35)})}
  rockets=rockets.filter(r=>{
    r.y-=9;g.globalAlpha=1;g.fillStyle='#b87700';g.fillRect(r.x-2,r.y,4,22);
    if(r.y>r.end)return true;
    burst(r.x,r.y);return false;
  });
  trail=trail.filter(q=>q.l>0);
  for(const q of trail){q.x+=q.vx;q.y+=q.vy;q.l-=.03;g.globalAlpha=Math.max(q.l,0);g.fillStyle='#d99a00';g.beginPath();g.arc(q.x,q.y,4*Math.max(q.l,0),0,7);g.fill()}
  requestAnimationFrame(extra);
}
requestAnimationFrame(extra);

// Save the greeting card as a picture
$('save').onclick=()=>{
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const k=c.getContext('2d');
  const bg=k.createLinearGradient(0,0,0,1350);bg.addColorStop(0,'#fde3a0');bg.addColorStop(1,'#fff');
  k.fillStyle=bg;k.fillRect(0,0,1080,1350);k.strokeStyle='#b88310';
  k.lineWidth=8;k.strokeRect(35,35,1010,1280);k.lineWidth=2;k.strokeRect(55,55,970,1240);
  k.textAlign='center';k.fillStyle='#96600a';
  k.font="300px 'Rozha One', serif";k.fillText('2027',540,620,900);k.fillStyle='#4d2d00';
  k.font="90px 'Rozha One', serif";k.fillText('Happy New Year 2027',540,860,940);
  k.font="56px 'Rozha One', serif";k.fillText($('to').textContent,540,965,900);
  k.font="40px Mukta, sans-serif";
  let line='',y=1055;
  for(const word of $('wishText').textContent.split(' ')){
    if(k.measureText(line+word).width>840){k.fillText(line,540,y);line='';y+=58}
    line+=word+' ';
  }
  k.fillText(line,540,y);k.fillText('With love, Kiran Kumar Nayak',540,1245);
  const link=document.createElement('a');link.download='new-year-2027.png';link.href=c.toDataURL('image/png');link.click();
};


