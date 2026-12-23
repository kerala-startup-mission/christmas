// Snow, confetti and the music box. No libraries.
{
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const COL=['#B91C1C','#124734','#D4AF37','#F0DC93','#D8453F','#2F6B50'];

/* ---------- snow: pale on the light sections, white over the dark ones ---------- */
function snow(canvas){
  const c=canvas.getContext('2d');let W,H,D,fl=[],raf=0,on=false,last=0,dark=[],tick=0;
  const size=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*D;canvas.height=H*D;
    const n=Math.round(Math.min(110,24+W*H/17000));fl=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,r:1.2+Math.random()*2.6,v:14+Math.random()*26,p:Math.random()*6.3,w:8+Math.random()*18,k:i%13===0?2:i%6===0?1:0,a:Math.random()*6.3}))};
  const draw=t=>{raf=on?requestAnimationFrame(draw):0;const dt=Math.min(.05,(t-last)/1000||0);last=t;
    if(tick++%10===0)dark=[...document.querySelectorAll('[data-dark]')].map(e=>{const b=e.getBoundingClientRect();return[b.top,b.bottom]});
    c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    for(const f of fl){f.y+=f.v*dt;f.p+=dt*.7;f.a+=dt*.4;if(f.y>H+12){f.y=-12;f.x=Math.random()*W}
      const x=f.x+Math.sin(f.p)*f.w,dk=dark.some(b=>f.y>b[0]&&f.y<b[1]);
      if(f.k===2){star(c,x,f.y,f.r+2.6,f.a,dk?'rgba(240,220,147,.95)':'rgba(212,175,55,.75)')}
      else if(f.k===1){c.strokeStyle=dk?'rgba(255,255,255,.75)':'rgba(176,164,132,.6)';c.lineWidth=1.1;c.beginPath();for(let i=0;i<3;i++){const q=f.a+i*Math.PI/3,R=f.r+3;c.moveTo(x-Math.cos(q)*R,f.y-Math.sin(q)*R);c.lineTo(x+Math.cos(q)*R,f.y+Math.sin(q)*R)}c.stroke()}
      else{c.fillStyle=dk?'rgba(255,255,255,.8)':'rgba(214,204,178,.62)';c.beginPath();c.arc(x,f.y,f.r,0,6.3);c.fill()}}};
  size();addEventListener('resize',()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>120)size()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(on&&!raf)raf=requestAnimationFrame(draw)});
  return v=>{on=v;if(v&&!raf)raf=requestAnimationFrame(draw);if(!v){cancelAnimationFrame(raf);raf=0;c.clearRect(0,0,W*D,H*D)}};
}
function star(c,x,y,R,a,col){c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const q=a+i*Math.PI/5,m=i%2?R*.42:R;c.lineTo(x+Math.cos(q)*m,y+Math.sin(q)*m)}c.fill()}

/* ---------- confetti ---------- */
let cv,cx,bits=[],run=0,prev=0;
const setup=()=>{if(!cv){cv=document.createElement('canvas');cv.id='confetti';cv.setAttribute('aria-hidden','true');document.body.append(cv);cx=cv.getContext('2d')}const D=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*D;cv.height=innerHeight*D;cx.setTransform(D,0,0,D,0,0)};
const add=(x,y,ang,spread,pow,n)=>{for(let i=0;i<n;i++){const q=ang+(Math.random()-.5)*spread,v=pow*(.45+Math.random()*.75);bits.push({x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,s:5+Math.random()*7,c:COL[Math.random()*6|0],k:Math.random()*5|0,a:Math.random()*6.3,va:(Math.random()-.5)*9,f:Math.random()*6.3,life:3.2+Math.random()*2.2})}};
const paint=b=>{cx.save();cx.globalAlpha=Math.min(1,b.life);cx.translate(b.x,b.y);cx.rotate(b.a);
  if(b.k===0)star(cx,0,0,b.s,0,'#D4AF37');
  else if(b.k===1){cx.strokeStyle=b.c;cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.moveTo(-9,0);cx.quadraticCurveTo(-4,-8,0,0);cx.quadraticCurveTo(4,8,9,0);cx.stroke()}
  else{cx.scale(1,Math.cos(b.f));cx.fillStyle=b.c;cx.fillRect(-b.s/2,-b.s/3,b.s,b.s*.66)}cx.restore()};
const step=t=>{const dt=Math.min(.04,(t-prev)/1000||.016);prev=t;cx.clearRect(0,0,innerWidth,innerHeight);
  bits=bits.filter(b=>{b.vy+=620*dt;b.vx*=1-1.5*dt;b.vy*=1-1.5*dt;b.x+=b.vx*dt+Math.sin(b.f)*.6;b.y+=b.vy*dt;b.a+=b.va*dt;b.f+=8*dt;b.life-=dt;if(b.life<=0||b.y>innerHeight+30)return false;paint(b);return true});
  if(bits.length||pending)run=requestAnimationFrame(step);else{run=0;cx.clearRect(0,0,innerWidth,innerHeight)}};
let pending=0;
const go=()=>{if(!run){prev=performance.now();run=requestAnimationFrame(step)}};
// People who ask for less motion get a still scatter that fades, not a storm
const still=()=>{setup();for(let i=0;i<90;i++){add(Math.random()*innerWidth,Math.random()*innerHeight,0,0,0,1)}bits.forEach(b=>{b.life=1;paint(b)});bits=[];cv.style.transition='opacity 1s';cv.style.opacity=1;setTimeout(()=>cv.style.opacity=0,900);setTimeout(()=>{setup();cv.style.transition='';cv.style.opacity=1},2000)};
function burst(el){if(calm.matches)return still();if(!run)setup();const b=el?.getBoundingClientRect(),x=b?b.left+b.width/2:innerWidth/2,y=b?b.top+b.height*.4:innerHeight*.5;add(x,y,-Math.PI/2,2.2,980,110);go()}
function storm(){if(calm.matches)return still();if(!run)setup();const P=Math.max(900,Math.min(1900,innerHeight*1.75)),n=innerWidth<600?45:80;pending++;
  [0,350,700,1150,1700,2300].forEach((d,i)=>setTimeout(()=>{add(0,innerHeight*.95,-1.05,.8,P,n);add(innerWidth,innerHeight*.95,-Math.PI+1.05,.8,P,n);if(i%2)add(innerWidth*(.25+Math.random()*.5),innerHeight*.35,-Math.PI/2,6.3,620,n);go();if(i===5)pending--},d))}

/* ---------- music box: four carols long out of copyright, played live ---------- */
const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, hz=s=>{const m=s.match(/^([A-G])(#?)(\d)$/);return 440*2**((N[m[1]]+(m[2]?1:0)+(m[3]-4)*12-9)/12)};
const CH={C:['C3','G3','E4'],F:['F3','C4','A3'],G:['G3','D4','B3'],A:['A3','E4','C4'],D:['D3','A3','F4'],E:['E3','B3','G4']};
// [bpm, beats per bar, chord per bar, melody as note:beats, pickup beats]
const SONGS=[
 [92,3,'CCCCGGCCFFCCFFCCGGCCCGCC','G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 F5:1.5 D5:.5 B4 C5:3 E5:3 C5 G4 E4 G4:1.5 F4:.5 D4 C4:3 -:3',0],
 [176,4,'CCCCFCDGCCCCFCGC','E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 E5 D5 D5 E5 D5:2 G5:2 E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 G5 G5 F5 D5 C5:4',0],
 [138,4,'CCGCCCGCGCGGCCFC','G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2 G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2 D5:1.5 E5:.5 F5 D5 E5:1.5 F5:.5 G5 D5 E5:.5 F#5:.5 G5 A5:.5 B5:.5 C6 B5 A5 G5:2 G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5 D5 C5:2',0],
 [150,3,'CFDGEAGC','G4 C5 C5:.5 D5:.5 C5:.5 B4:.5 A4 A4 A4 D5 D5:.5 E5:.5 D5:.5 C5:.5 B4 G4 G4 E5 E5:.5 F5:.5 E5:.5 D5:.5 C5 A4 G4:.5 G4:.5 A4 D5 B4 C5:3',1]];
const events=([bpm,bar,ch,mel,pick])=>{const b=60/bpm,o=[];let t=0;for(const w of mel.split(' ')){const[n,l='1']=w.split(':');if(n!=='-')o.push([t*b,hz(n),.2]);t+=+l}
  [...ch].forEach((c,i)=>{const s=pick+i*bar;if(s>=t)return;CH[c].forEach((n,j)=>o.push([(s+(bar===3?j:[0,2,2][j]))*b,hz(n),j?.045:.075]))});return[o.sort((a,b)=>a[0]-b[0]),t*b+1.6]};
let ac,out,timer,song=0,q=[],start=0;
const pluck=(t,f,v)=>{for(const[m,g,d]of[[1,1,1.7],[2,.22,.9],[4.01,.1,.35]]){const o=ac.createOscillator(),e=ac.createGain();o.frequency.value=f*m;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*g,t+.006);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(out);o.start(t);o.stop(t+d+.05)}};
const load=at=>{const[ev,len]=events(SONGS[song++%SONGS.length]);q.push(...ev.map(e=>[at+e[0],e[1],e[2]]));start=at+len};
const feed=()=>{if(start<ac.currentTime+1.5)load(Math.max(start,ac.currentTime+.1));while(q.length&&q[0][0]<ac.currentTime+.6){const n=q.shift();pluck(Math.max(n[0],ac.currentTime),n[1],n[2])}};
const music={async play(){const A=window.AudioContext||window.webkitAudioContext;if(!A)throw 0;
    if(!ac){ac=new A();out=ac.createGain();out.gain.value=.75;const d=ac.createDelay(1),fb=ac.createGain(),lp=ac.createBiquadFilter();d.delayTime.value=.27;fb.gain.value=.26;lp.type='lowpass';lp.frequency.value=2600;out.connect(ac.destination);out.connect(d);d.connect(lp).connect(fb).connect(d);lp.connect(ac.destination)}
    await ac.resume();clearInterval(timer);feed();timer=setInterval(feed,200)},
  stop(){clearInterval(timer);ac?.suspend()}};
window.FX={snow,burst,storm,music,calm};
}
