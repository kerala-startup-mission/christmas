// The page itself: React components written with htm, so there is no build step.
{
const {useState,useEffect,useRef,useMemo}=React, html=htm.bind(React.createElement), {motion,AnimatePresence,MotionConfig,useScroll,useSpring,useInView}=Motion;

/* ---------- content ---------- */
// Shares its own address when hosted elsewhere (GitHub Pages, a KSUM server), otherwise the Claude link
const PAGE_URL=/^https?:$/.test(location.protocol)&&!/claude|localhost|127\.0\.0\.1/.test(location.hostname)?location.origin+location.pathname:'https://claude.ai/artifact/6xJ7sR6wYg8yoeCNZSNDyd';
const ist=(h,m)=>Date.parse(`2026-12-23T${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:00+05:30`);
const START=ist(12,30), END=ist(16,30);
const NAV=[['Home','home'],['Schedule','schedule'],['Secret Santa','secret-santa'],['Fun Zone','fun-zone'],['Checklist','checklist']];
const HIGHLIGHTS=[['lunch','Team Lunch'],['games','Fun Team Games'],['dance','Special Performance'],['santa','Secret Santa'],['prize','Prize Distribution'],['photo','Group Photo'],['cake','Cake Cutting']];
const AGENDA=[
 {venue:'Rose & Mango Restaurant',place:'Kalamassery',items:[
  [ist(12,30),ist(14,0),'12:30 PM - 2:00 PM','Team Lunch','utensils'],[ist(14,0),ist(15,0),'2:00 PM - 3:00 PM','Break','coffee']]},
 {venue:'ISC Amphitheater',items:[
  [ist(15,0),ist(15,5),'3:00 PM - 3:05 PM','Assemble & Welcome','hand-heart'],[ist(15,5),ist(15,45),'3:05 PM - 3:45 PM','Fun Team Games','gamepad-2'],
  [ist(15,45),ist(15,55),'3:45 PM - 3:55 PM','Group Dance by Housekeeping Team','sparkles'],[ist(15,55),ist(16,10),'3:55 PM - 4:10 PM','Secret Santa & Gift Exchange','gift'],
  [ist(16,10),ist(16,15),'4:10 PM - 4:15 PM','Prize Distribution & New Year Wishes','trophy'],[ist(16,15),ist(16,20),'4:15 PM - 4:20 PM','Group Photo','camera'],
  [ist(16,20),ist(16,30),'4:20 PM - 4:30 PM','Christmas Cake Cutting & Closing','cake-slice']]}];
const RULES=[['heart','Choose a thoughtful and appropriate gift'],['package-check','Wrap your gift neatly'],['calendar-check','Bring your gift on 23 December'],['eye-off','Keep your identity a secret'],['projector','Names will be revealed live on the projector'],['users','Make sure no one is left out']];
const SURPRISES=['Your gift is under approval!','Santa is waiting for three quotations!','Your happiness has been sanctioned!','Gift successfully forwarded for approval!','No utilisation certificate required!','Your surprise is currently in stealth mode!','Santa has approved your proposal!','Your gift has been marked as urgent!','Please find happiness attached!','Your Christmas grant has been released!'];
const BINGO=['Sent a gentle reminder','Attended a meeting about a meeting','Followed up on an e\u2011office file','Created a last-minute PPT','Worked during a weekend event','Used ChatGPT to draft an email','Asked for three quotations','Shared a startup opportunity','Followed up on reimbursement','Had lunch after 3 PM','Said "Let\u2019s connect offline"','Changed an event schedule','Attended two meetings simultaneously','Named a file FINAL_\u200bFINAL_V3','Requested an urgent approval','Survived Huddle Global'];
const persona=n=>n>15?'Official KSUM Unicorn':n>11?'KSUM Veteran':n>7?'Growth-Stage Professional':n>3?'Early-Stage Employee':'Freshly Incubated';
const QUOTES=['May your approvals be faster than Santa\u2019s sleigh.','All I want for Christmas is my reimbursement.','Santa doesn\u2019t need three quotations.','Dear Santa, please clear my pending files.','This Christmas, let\u2019s scale happiness.','Our only KPI today is laughter.','Today\u2019s agenda has been approved without corrections.','May 2027 bring fewer follow-ups and more holidays.','Even Santa has a better delivery timeline.','Christmas is the only event where everyone wants to be a beneficiary.','Santa has successfully completed his milestone.','Happiness has been approved in principle.','This celebration requires no post-event report.','Dear Santa, please increase the budget.','Christmas wishes have been forwarded to the concerned department.'];
const TODO=['Block your calendar','Pick your red or white outfit','Buy your Secret Santa gift','Wrap your gift','Bring your festive energy','Forget pending files for four hours'];
const FAQ=[['Who can participate?','All KSUM employees and team members.'],['What should I wear?','Red or white.'],['What should I bring?','Your wrapped Secret Santa gift and festive energy.'],['Where is the team lunch?','Rose & Mango Restaurant, Kalamassery.'],['Where are the celebrations?','ISC Amphitheater.'],['When will Secret Santa be revealed?','At 3:55 PM, live on the projector.'],['Can I discuss pending files during the celebration?','Santa recommends waiting until the next working day.'],['Is there a PowerPoint presentation?','Hopefully, no.'],['Is prior approval required to enjoy the celebration?','Already sanctioned.']];
const MAPS='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Rose & Mango Restaurant Kalamassery');
const CAL={title:'KSUM Christmas & New Year Celebration',where:'Rose & Mango Restaurant (lunch), then ISC Amphitheater, Kalamassery',about:'12:30 PM Team Lunch at Rose & Mango Restaurant. 3:00 PM Celebrations at ISC Amphitheater. Dress code: red or white. Bring your wrapped Secret Santa gift.'};
const enc=encodeURIComponent;
const GCAL=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(CAL.title)}&dates=20261223T070000Z/20261223T110000Z&ctz=Asia/Kolkata&location=${enc(CAL.where)}&details=${enc(CAL.about)}`;
const OUTLOOK=`https://outlook.office.com/calendar/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${enc(CAL.title)}&startdt=2026-12-23T07:00:00Z&enddt=2026-12-23T11:00:00Z&location=${enc(CAL.where)}&body=${enc(CAL.about)}`;
const ICS=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KSUM//Christmas 2026//EN','BEGIN:VEVENT','UID:ksum-christmas-2026@startupmission.in','DTSTAMP:20261222T170000Z','DTSTART:20261223T070000Z','DTEND:20261223T110000Z','SUMMARY:'+CAL.title,'LOCATION:'+CAL.where.replace(/,/g,'\\,'),'DESCRIPTION:'+CAL.about.replace(/,/g,'\\,'),'BEGIN:VALARM','TRIGGER:-PT1H','ACTION:DISPLAY','DESCRIPTION:'+CAL.title,'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
const WHATSAPP='https://wa.me/?text='+enc(`You're invited to the KSUM Christmas & New Year Celebration!\nFrom Startup Mode to Santa Mode.\n\nWednesday, 23 December 2026\n12:30 PM - 4:30 PM, Kalamassery\nDress code: red or white\n\n${PAGE_URL}`);

/* ---------- helpers ---------- */
const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('ksum26:'+k));return v??d}catch{return d}};
const useSaved=(k,d)=>{const[v,s]=useState(()=>read(k,d));useEffect(()=>{try{localStorage.setItem('ksum26:'+k,JSON.stringify(v))}catch{}},[v]);return[v,s]};
const Icon=({n,s=20})=>html`<svg className="ic" width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML=${{__html:ICONS[n]}}/>`;
const Art=({of,className='',style})=>{const h=useMemo(()=>of(),[of]);return html`<div className=${'art '+className} style=${style} aria-hidden="true" dangerouslySetInnerHTML=${{__html:h}}/>`};
const Rise=({children,className,d=0,y=28})=>html`<${motion.div} className=${className} initial=${{y}} whileInView=${{y:0}} viewport=${{once:true,margin:'0px 0px -8% 0px'}} transition=${{duration:.8,delay:d,ease:[.2,.7,.2,1]}}>${children}<//>`;
const goTo=id=>e=>{e?.preventDefault();const el=document.getElementById(id);el?.scrollIntoView({behavior:FX.calm.matches?'auto':'smooth',block:'start'})};
const useNow=()=>{const[n,s]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>s(Date.now()),1000);return()=>clearInterval(t)},[]);return n};
const pad=n=>String(n).padStart(2,'0');

/* ---------- 01 navigation ---------- */
function Tool({on,label,icon,onClick,className=''}){return html`<button type="button" className=${'tool '+className} aria-pressed=${on} aria-label=${label} title=${label} onClick=${onClick}><${Icon} n=${icon}/></button>`}
function Nav({snow,setSnow,music,toggleMusic,full,toggleFull,canFull}){
  const[open,setOpen]=useState(false),[solid,setSolid]=useState(false),[here,setHere]=useState('home');
  const{scrollYProgress}=useScroll(),bar=useSpring(scrollYProgress,{stiffness:140,damping:28});
  useEffect(()=>{const f=()=>{setSolid(scrollY>30);let h='home';for(const[,id]of NAV){const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.4)h=id}setHere(h)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
  useEffect(()=>{const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  const link=([t,id])=>html`<a key=${id} href=${'#'+id} aria-current=${here===id?'true':undefined} onClick=${e=>{setOpen(false);goTo(id)(e)}}>${t}</a>`;
  return html`<header className=${'nav'+(solid||open?' solid':'')}>
    <${motion.div} className="progress" style=${{scaleX:bar}}/>
    <div className="nav-in">
      <a className="logo" href="#home" onClick=${goTo('home')} aria-label="Kerala Startup Mission, back to top" dangerouslySetInnerHTML=${{__html:LOGO.black}}/>
      <nav className="links" aria-label="Main">${NAV.map(link)}</nav>
      <div className="tools">
        <${Tool} className="wide" on=${snow} label=${snow?'Turn snowfall off':'Turn snowfall on'} icon="snowflake" onClick=${()=>setSnow(!snow)}/>
        <${Tool} on=${music} label=${music?'Turn music off':'Play Christmas music'} icon="music" onClick=${toggleMusic}/>
        ${canFull&&html`<${Tool} className="wide" on=${full} label=${full?'Leave projector mode':'Projector mode (fullscreen)'} icon=${full?'minimize':'maximize'} onClick=${toggleFull}/>`}
        <button type="button" className="tool burger" aria-expanded=${open} aria-controls="menu" aria-label=${open?'Close menu':'Open menu'} onClick=${()=>setOpen(!open)}><${Icon} n=${open?'x':'menu'} s=${24}/></button>
      </div>
    </div>
    <${AnimatePresence}>${open&&html`<${motion.div} id="menu" className="menu" initial=${{opacity:0,y:-12}} animate=${{opacity:1,y:0}} exit=${{opacity:0,y:-12}} transition=${{duration:.25}}>
      <nav aria-label="Mobile">${NAV.map(link)}</nav>
      <div className="menu-tools">
        <button type="button" onClick=${()=>setSnow(!snow)}><${Icon} n="snowflake"/>${snow?'Turn snowfall off':'Turn snowfall on'}</button>
        ${canFull&&html`<button type="button" onClick=${()=>{setOpen(false);toggleFull()}}><${Icon} n=${full?'minimize':'maximize'}/>${full?'Leave projector mode':'Projector mode'}</button>`}
        <a href=${WHATSAPP} target="_blank" rel="noopener"><${Icon} n="message-circle"/>Share on WhatsApp</a>
      </div><//>`}<//>
  </header>`;
}

/* ---------- 02 hero ---------- */
function Calendar(){
  const[open,setOpen]=useState(false),[file,setFile]=useState(null),box=useRef();
  useEffect(()=>{ // On claude.ai a file is saved through the viewer; anywhere else the browser can do it
    if(window.claude?.use)window.claude.use('downloads').then(d=>d&&setFile(()=>()=>d.save({filename:'KSUM-Christmas-2026.ics',data:new Blob([ICS],{type:'text/calendar'})}).catch(()=>{}))).catch(()=>{});
    else setFile(()=>()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ICS],{type:'text/calendar'}));a.download='KSUM-Christmas-2026.ics';a.click()});
    const c=e=>{if(!box.current?.contains(e.target))setOpen(false)},k=e=>e.key==='Escape'&&setOpen(false);addEventListener('pointerdown',c);addEventListener('keydown',k);return()=>{removeEventListener('pointerdown',c);removeEventListener('keydown',k)}},[]);
  return html`<div className="cal" ref=${box}><button type="button" className="btn ghost" aria-expanded=${open} onClick=${()=>setOpen(!open)}><${Icon} n="calendar-plus"/>Add to Calendar</button>
    <${AnimatePresence}>${open&&html`<${motion.div} className="cal-pop" initial=${{opacity:0,y:8}} animate=${{opacity:1,y:0}} exit=${{opacity:0,y:8}} transition=${{duration:.18}}>
      <a href=${GCAL} target="_blank" rel="noopener">Google Calendar</a><a href=${OUTLOOK} target="_blank" rel="noopener">Outlook</a>
      ${file&&html`<button type="button" onClick=${()=>{file();setOpen(false)}}>Apple or other (.ics)</button>`}<//>`}<//></div>`;
}
const HANG=[ // [ornament, side, offset, thread length, width, tempo, class]
 ['redBands','l',14.5,27,9.2,6.2,''],['goldFlake','l',5.5,40,7,7.4,''],['star','l',22.8,14,6,5.6,'md'],['drop','l',.6,24,5.2,6.8,''],
 ['bell','r',24.5,12,5.4,6.4,'md'],['greenDots','r',17,30,7.6,7,''],['redSwirl','r',8.6,44,8.6,6,''],['ivory','r',1.6,25,7,7.8,''],['dropRed','r',13.2,16,4.4,5.4,'md']];
function Hero(){
  return html`<section id="home" className="hero"><div className="deck">
    <${Art} of=${ART.cornerL} className="cl"/><${Art} of=${ART.cornerR} className="cr"/>
    ${HANG.map(([k,side,x,len,w,t,c])=>html`<div key=${k} className=${`hang ${side} ${c}`} style=${{'--x':x,'--len':len,'--w':w,'--t':t+'s'}} aria-hidden="true"><i/><${Art} of=${ART.ornaments[k]}/></div>`)}
    <${Art} of=${ART.bow} className="hbow"/></div>
    <div className="hero-copy">
      <p className="invited">YOU'RE INVITED TO</p>
      <h1>Christmas &<br/>New Year Celebration</h1>
      <p className="script">From Startup Mode to Santa Mode!</p>
      <p className="lede">Let's take a break from deadlines, meetings, follow-ups and approval notes to celebrate the people who make Kerala Startup Mission special.</p>
      <dl className="facts"><div><dt>Wednesday, 23 December 2026</dt></div><div><dt>12:30 PM - 4:30 PM</dt></div><div><dt>Kalamassery</dt></div></dl>
      <div className="cta"><a className="btn" href="#countdown" onClick=${goTo('countdown')}>Explore the Celebration</a><${Calendar}/></div>
    </div>
    <${Art} of=${ART.giftStack} className="hgifts"/>
    <a className="scroll-cue" href="#countdown" onClick=${goTo('countdown')} aria-label="Scroll to the countdown"><i/></a>
    <svg className="drift" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C260 10 520 110 860 64C1180 20 1380 84 1600 40V120H0z" fill="#FFFCF5"/><path d="M0 70C260 10 520 110 860 64C1180 20 1380 84 1600 40" fill="none" stroke="#EADFC2" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg>
  </section>`;
}

/* ---------- 03 countdown ---------- */
function Countdown({now}){
  const live=now>=START&&now<END,done=now>=END,s=Math.max(0,Math.floor((START-now)/1000)),parts=[['Days',Math.floor(s/86400)],['Hours',Math.floor(s/3600)%24],['Minutes',Math.floor(s/60)%60],['Seconds',s%60]];
  return html`<section id="countdown" className="count ivory"><div className="wrap">
    <${Art} of=${ART.sprigLine} className="sprig"/>
    ${live||done?html`<h2 className="count-msg">${live?"We're Celebrating!":'Thank You for Making It Special!'}</h2>`:html`
    <h2>The Wait is Almost Over</h2>
    <div className="clock" role="timer" aria-label=${`${parts[0][1]} days, ${parts[1][1]} hours and ${parts[2][1]} minutes to go`}>${parts.map(([l,v])=>html`<div key=${l} aria-hidden="true"><b>${pad(v).split('').map((c,i)=>html`<span className="digit" key=${i}><${AnimatePresence} initial=${false} mode="popLayout"><${motion.span} key=${c} initial=${{y:'-45%',opacity:0}} animate=${{y:0,opacity:1}} exit=${{y:'45%',opacity:0}} transition=${{duration:.35}}>${c}<//><//></span>`)}</b><small>${l}</small></div>`)}</div>`}
    ${!done&&!live&&html`<p className="lede">Get your gifts wrapped, outfits ready and calendars blocked!</p>`}
  </div></section>`;
}

/* ---------- 04 highlights ---------- */
const Highlights=()=>html`<section className="high"><div className="wrap"><h2>A Little Bit of Everything</h2></div>
  <div className="string-row"><svg className="string" viewBox="0 0 1600 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6Q800 120 1600 6" fill="none" stroke="#D4AF37" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg>
  <ul>${HIGHLIGHTS.map(([k,t],i)=>html`<li key=${k} style=${{'--dip':[21,43,57,62,57,43,21][i]}} tabIndex="-1"><div className="swing"><i/><${Art} of=${()=>ART.highlight(k)}/><span>${t}</span></div></li>`)}</ul></div></section>`;

/* ---------- 05 schedule ---------- */
function Schedule({now}){
  return html`<section id="schedule" className="sched ivory"><div className="wrap split">
    <div className="stick"><h2>The Celebration Agenda</h2><p className="lede">Four hours. One team. Countless memories.</p><${Art} of=${ART.ornaments.redBands} className="sched-orn a"/><${Art} of=${ART.ornaments.star} className="sched-orn b"/></div>
    <div className="line">${AGENDA.map(v=>html`<div key=${v.venue} className="venue"><h3>${v.venue}${v.place&&html`<small>${v.place}</small>`}</h3><ol>
      ${v.items.map(([a,b,t,name,ic])=>{const on=now>=a&&now<b,past=now>=b;return html`<li key=${name} className=${on?'on':past?'past':''} aria-current=${on?'step':undefined}><span className="node"><${Icon} n=${past?'check':ic}/></span><div><time>${t}</time><p>${name}</p>${on&&html`<span className="now"><i/>Happening Now</span><span className="meter"><i style=${{width:(now-a)/(b-a)*100+'%'}}/></span>`}</div></li>`})}</ol></div>`)}</div>
  </div></section>`;
}

/* ---------- 06 lunch, 07 dress code ---------- */
const Lunch=()=>html`<section className="lunch"><${Art} of=${ART.table} className="table"/><div className="lunch-copy"><${Rise}><h2>Let's Eat Together</h2><p className="pull">Today's only agenda is food.</p><p className="lede">Good food, great company and absolutely no presentations.</p>
  <p className="where"><${Icon} n="map-pin"/>Rose & Mango Restaurant, Kalamassery</p><p className="where"><${Icon} n="clock"/>12:30 PM - 2:00 PM</p>
  <a className="btn" href=${MAPS} target="_blank" rel="noopener">Get Directions</a><//></div></section>`;
const Dress=()=>html`<section className="dress"><div className="wrap"><div className="dress-top"><div><h2>Dress to Celebrate</h2><p className="lede">Wear your festive best. Santa caps, Christmas accessories and big smiles are always welcome!</p></div>
  <div className="rw"><p>Red or White</p><div className="swatches"><span className="sw red"><i/>Christmas red</span><span className="sw white"><i/>Snow white</span></div></div></div>
  <${Art} of=${ART.outfits} className="rail"/></div></section>`;

/* ---------- 08 secret santa ---------- */
function Santa(){
  const[open,setOpen]=useState(false),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),box=useRef(),deck=useRef([]);
  const next=()=>{if(!deck.current.length)deck.current=[...SURPRISES].sort(()=>Math.random()-.5);let m=deck.current.pop();if(m===msg&&deck.current.length)m=deck.current.pop();return m};
  const reveal=()=>{setMsg(next());setOpen(true);setTimeout(()=>FX.burst(box.current),FX.calm.matches?0:260)};
  const click=()=>{if(busy)return;if(!open)return reveal();setBusy(true);setOpen(false);setTimeout(()=>{setBusy(false);reveal()},FX.calm.matches?50:620)};
  return html`<section id="secret-santa" className="santa" data-dark><div className="wrap santa-grid">
    <div className="santa-copy"><h2>Who's Your Secret Santa?</h2><p className="lede">Someone at KSUM is secretly shopping for you!</p></div>
    <div className="stage" ref=${box}>
      <button type="button" className=${'box'+(open?' open':'')} onClick=${click} aria-label=${open?'Open another surprise':'Open the gift box'}>
        <span className="inside"/>
        <${motion.span} className="note" initial=${false} animate=${open?{y:'0%',scale:1,opacity:1}:{y:'92%',scale:.8,opacity:0}} transition=${{type:'spring',stiffness:120,damping:15,delay:open?.18:0}}><${Art} of=${ART.star}/><span>${msg}</span><//>
        <${Art} of=${ART.boxBody} className="body"/>
        <${motion.span} className="lid" initial=${false} animate=${open?{y:'-76%',x:'15%',rotate:13}:{y:'0%',x:'0%',rotate:0}} transition=${{type:'spring',stiffness:110,damping:13}} whileHover=${open?undefined:{y:'-6%',rotate:-2}}><${Art} of=${ART.boxLid}/><//>
      </button>
      <p className="sr" role="status">${open?msg:''}</p>
      <button type="button" className="btn light" onClick=${click}><${Icon} n="gift"/>${open||busy?'Open Another Surprise':'Open Your Surprise'}</button>
    </div>
    <div className="rules"><h3>Guidelines</h3><ul>${RULES.map(([i,t])=>html`<li key=${t}><${Icon} n=${i} s=${22}/>${t}</li>`)}</ul></div>
    <p className="script secret">Keep it secret. Spread the joy.</p>
  </div></section>`;
}

/* ---------- 09 games ---------- */
const Games=()=>html`<section className="games"><div className="wrap games-grid"><div><h2>Game On!</h2><p className="pull">Leave your designation at the door.</p><p className="lede">Get ready for exciting team challenges, funny questions, unexpected surprises and plenty of laughter.</p></div>
  <p className="nos"><span>No proposals.</span><span>No approvals.</span><span>No PPTs.</span><b>Just fun!</b></p></div><${Art} of=${ART.team} className="team"/></section>`;

/* ---------- 10 bingo ---------- */
function Bingo(){
  const[picked,setPicked]=useSaved('bingo',[]),[shown,setShown]=useState(false),tree=useRef(),n=picked.length;
  const flip=i=>{setShown(false);setPicked(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i])};
  const reveal=()=>{setShown(true);n===16?FX.storm():FX.burst(tree.current)};
  return html`<section id="bingo" className="bingo ivory"><div className="wrap bingo-grid">
    <div className="bingo-side"><h2>How KSUM Are You?</h2><p className="lede">Select everything you've done at KSUM this year.</p>
      <div className="tree" ref=${tree} aria-hidden="true" dangerouslySetInnerHTML=${{__html:ART.bingoTree(picked)}}/></div>
    <div className="sheet-wrap"><div className="sheet" role="group" aria-label="KSUM bingo">${BINGO.map((t,i)=>html`<button key=${i} type="button" aria-pressed=${picked.includes(i)} onClick=${()=>flip(i)}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M58 7C24 2 5 24 6 52C7 82 32 95 58 93C84 90 96 70 94 46C92 20 72 5 40 9"/></svg><span>${t}</span></button>`)}</div>
      <div className="score"><p aria-live="polite"><b>${n}</b> of 16</p><div><button type="button" className="btn" onClick=${reveal}>Reveal My KSUM Personality</button><button type="button" className="link" onClick=${()=>{setPicked([]);setShown(false)}}><${Icon} n="rotate-ccw" s=${17}/>Reset</button></div></div>
      <div role="status"><${AnimatePresence} mode="wait">${shown&&html`<${motion.div} key=${persona(n)} className="persona" initial=${{opacity:0,y:24}} animate=${{opacity:1,y:0}} exit=${{opacity:0}} transition=${{duration:.45}}><span>You are</span><strong>${persona(n)}</strong><//>`}<//></div></div>
  </div></section>`;
}

/* ---------- 11 fun zone ---------- */
function FunZone(){
  const[i,setI]=useState(0),[play,setPlay]=useState(!FX.calm.matches),[hold,setHold]=useState(false),ref=useRef(),sec=useRef(),seen=useInView(sec,{amount:.3}),L=QUOTES.length;
  const show=k=>{const e=ref.current;if(!e)return;const t=(k+L)%L;e.scrollTo({left:t*e.clientWidth,behavior:FX.calm.matches||Math.abs(t-i)>1?'auto':'smooth'})};
  useEffect(()=>{if(!play||hold||!seen)return;const t=setTimeout(()=>show(i+1),5200);return()=>clearTimeout(t)},[i,play,hold,seen]);
  useEffect(()=>{const e=ref.current,o=new ResizeObserver(()=>e.scrollTo({left:cur.current*e.clientWidth,behavior:'instant'}));o.observe(e);return()=>o.disconnect()},[]);
  const cur=useRef(0);cur.current=i;
  return html`<section id="fun-zone" className="fun" ref=${sec}><div className="wrap"><h2>Meanwhile at KSUM...</h2></div>
    <div className="quotes" ref=${ref} tabIndex="0" role="region" aria-roledescription="carousel" aria-label="Christmas messages" onMouseEnter=${()=>setHold(true)} onMouseLeave=${()=>setHold(false)} onPointerDown=${()=>setHold(true)} onPointerUp=${e=>e.pointerType!=='mouse'&&setHold(false)} onPointerCancel=${()=>setHold(false)}
      onScroll=${e=>{const k=Math.round(e.currentTarget.scrollLeft/e.currentTarget.clientWidth);if(k!==i&&k<L)setI(k)}} onKeyDown=${e=>{if(e.key==='ArrowRight'){e.preventDefault();show(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();show(i-1)}}}>
      ${QUOTES.map((q,k)=>html`<figure key=${k} aria-hidden=${k!==i} className=${k===i?'cur':''}><blockquote>${q}</blockquote></figure>`)}</div>
    <div className="qctl"><button type="button" className="tool" aria-label="Previous message" onClick=${()=>show(i-1)}><${Icon} n="arrow-left" s=${22}/></button><span>${i+1} / ${L}</span><button type="button" className="tool" aria-label="Next message" onClick=${()=>show(i+1)}><${Icon} n="arrow-right" s=${22}/></button><button type="button" className="tool" aria-label=${play?'Pause automatic messages':'Play automatic messages'} onClick=${()=>setPlay(!play)}><${Icon} n=${play?'pause':'play'} s=${20}/></button></div>
    <div className="land"><${Art} of=${ART.hills} className="hills"/><div className="ride" style=${{left:`${i/(L-1)*100}%`,transform:`translateX(${-i/(L-1)*100}%)`}}><${Art} of=${ART.sleigh}/></div></div></section>`;
}

/* ---------- 12 checklist ---------- */
function Checklist(){
  const[done,setDone]=useSaved('ready',[]),pct=Math.round(done.length/TODO.length*100),box=useRef();
  const flip=i=>{const d=done.includes(i)?done.filter(x=>x!==i):[...done,i];setDone(d);if(d.length===TODO.length)FX.storm()};
  return html`<section id="checklist" className="check"><div className="wrap check-grid">
    <div className="cane-wrap" style=${{'--fill':pct}}><${Art} of=${ART.cane} className="cane"/><p className="pct" aria-hidden="true"><b>${pct}%</b><span>Christmas ready</span></p></div>
    <div ref=${box}><h2>Are You Christmas Ready?</h2>
      <div className="bar" role="progressbar" aria-label="Christmas readiness" aria-valuenow=${pct} aria-valuemin="0" aria-valuemax="100"><i style=${{width:pct+'%'}}/></div>
      <ul>${TODO.map((t,i)=>html`<li key=${i}><label><input id=${'todo-'+i} type="checkbox" checked=${done.includes(i)} onChange=${()=>flip(i)}/><span className="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7"/></svg></span><span className="t">${t}</span></label></li>`)}</ul>
      <div role="status"><${AnimatePresence}>${pct===100&&html`<${motion.div} className="ready" initial=${{opacity:0,y:20}} animate=${{opacity:1,y:0}} exit=${{opacity:0}}><strong>Congratulations!</strong><p>Your Christmas readiness has been approved by Santa.</p><p><b>Status: 100% Celebration Ready</b></p><//>`}<//></div>
    </div></div></section>`;
}

/* ---------- 13 faq ---------- */
function Faq(){const[o,setO]=useState(0);
  return html`<section className="faq ivory"><div className="wrap split"><div className="stick"><h2>Christmas FAQ</h2><${Art} of=${ART.ornaments.bell} className="faq-bell"/></div><div className="acc">${FAQ.map(([q,a],i)=>html`<div key=${q} className=${o===i?'open':''}><h3><button type="button" id=${'q'+i} aria-expanded=${o===i} aria-controls=${'a'+i} onClick=${()=>setO(o===i?-1:i)}>${q}<${Icon} n="plus" s=${22}/></button></h3><div className="ans" id=${'a'+i} role="region" aria-labelledby=${'q'+i} inert=${o===i?undefined:''}><p>${a}</p></div></div>`)}</div></div></section>`}

/* ---------- 14 closing, 15 footer ---------- */
const STARS=Array.from({length:34},(_,i)=>({left:(i%2?73:1)+(i*7.7)%25+'%',top:(i*i*7.3)%62+2+'%',width:(i%4===0?20:i%3===0?13:8)+'px','--d':(i%7)*.6+'s'}));
const Closing=()=>html`<section className="close" data-dark>
  <div className="stars" aria-hidden="true">${STARS.map((s,i)=>html`<${Art} key=${i} of=${ART.star} style=${s}/>`)}</div>
  ${[['l','goldFlake',5,17],['l','redBands',14,9],['r','redSwirl',6,20],['r','star',15,8]].map(([s,k,x,l])=>html`<div key=${k} className=${'hang '+s} style=${{'--x':x,'--len':l,'--w':6.5,'--t':'7s'}} aria-hidden="true"><i/><${Art} of=${ART.ornaments[k]}/></div>`)}
  <div className="wrap close-in"><h2>One Mission.<br/>One Team.<br/>One Celebration.</h2>
    <div className="close-text"><p>Behind every startup we support and every milestone we achieve is a team that makes it possible.</p><p>Let's celebrate our achievements, friendships, teamwork and all the memories we created together in 2026.</p><p>Thank you for making this journey special.</p></div>
    <p className="merry">Merry Christmas &<br/>Happy New Year!</p>
    <p className="cheers">Here's to bigger dreams, brighter ideas and fewer follow-ups in 2027!</p>
    <p className="love">With love,<br/><b>Kerala Startup Mission</b></p>
    <div className="cta"><button type="button" className="btn gold" onClick=${()=>FX.storm()}><${Icon} n="party-popper"/>Celebrate Again</button><a className="btn line" href=${WHATSAPP} target="_blank" rel="noopener"><${Icon} n="message-circle"/>Share on WhatsApp</a></div></div>
  <${Art} of=${ART.village} className="village"/></section>`;
const Footer=()=>html`<footer data-dark><div className="wrap foot"><div className="flogo" role="img" aria-label="Kerala Startup Mission" dangerouslySetInnerHTML=${{__html:LOGO.white}}/><p>Christmas & New Year Celebration 2026<br/><span>Made with love for the KSUM family</span></p><a className="top" href="#home" onClick=${goTo('home')}><${Icon} n="arrow-up"/>Back to top</a></div></footer>`;

/* ---------- app ---------- */
function App(){
  const now=useNow(),[snow,setSnow]=useSaved('snow',!FX.calm.matches),[music,setMusic]=useState(false),[full,setFull]=useState(false),cv=useRef(),ctl=useRef();
  const canFull=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
  useEffect(()=>{ctl.current=FX.snow(cv.current);const f=()=>setFull(!!(document.fullscreenElement||document.webkitFullscreenElement));document.addEventListener('fullscreenchange',f);document.addEventListener('webkitfullscreenchange',f);
    const l=document.getElementById('loader');setTimeout(()=>{l.classList.add('gone');setTimeout(()=>l.remove(),700)},350);
    const h=location.hash.slice(1);if(h)setTimeout(()=>document.getElementById(h)?.scrollIntoView(),60)},[]);
  useEffect(()=>{ctl.current(snow)},[snow]);
  useEffect(()=>{document.documentElement.classList.toggle('projector',full)},[full]);
  const toggleMusic=()=>{if(music){FX.music.stop();setMusic(false)}else FX.music.play().then(()=>setMusic(true)).catch(()=>setMusic(false))};
  const toggleFull=()=>{const d=document,e=d.documentElement;try{const p=full?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e);p?.catch?.(()=>{})}catch{}};
  return html`<${MotionConfig} reducedMotion="user"><canvas id="snow" ref=${cv} aria-hidden="true"/>
    <${Nav} ...${{snow,setSnow,music,toggleMusic,full,toggleFull,canFull}}/>
    <main><${Hero}/><${Countdown} now=${now}/><${Highlights}/><${Schedule} now=${now}/><${Lunch}/><${Dress}/><${Santa}/><${Games}/><${Bingo}/><${FunZone}/><${Checklist}/><${Faq}/><${Closing}/></main><${Footer}/><//>`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
}
