
// ═══════════════════════════════════
// CURSOR ENGINE + TRAIL
// ═══════════════════════════════════
const curEl=document.getElementById('cursor');
const caEl=document.getElementById('cursor-aura');
const trailContainer=document.getElementById('trail-container');
const hasFinePointer=window.matchMedia("(pointer: fine)").matches;
let mx=0,my=0,cx=0,cy=0;

if(hasFinePointer){
    document.addEventListener('mousemove',e=>{
        mx=e.clientX; my=e.clientY;
        curEl.style.left=mx+'px'; curEl.style.top=my+'px';
        spawnTrail(mx,my);
    });
    document.addEventListener('mousedown',()=>curEl.classList.add('click'));
    document.addEventListener('mouseup',()=>curEl.classList.remove('click'));
    (function animCursor(){
        cx+=(mx-cx)*0.1; cy+=(my-cy)*0.1;
        caEl.style.left=(cx-25)+'px'; caEl.style.top=(cy-25)+'px';
        requestAnimationFrame(animCursor);
    })();

    let lastTrail=0;
    function spawnTrail(x,y){
        const now=Date.now();
        if(now-lastTrail<40) return;
        lastTrail=now;
        const p=document.createElement('div');
        p.className='trail-particle';
        const size=Math.random()*4+2;
        p.style.cssText=`width:${size}px;height:${size}px;left:${x-size/2}px;top:${y-size/2}px;opacity:${Math.random()*0.4+0.1};`;
        trailContainer.appendChild(p);
        setTimeout(()=>p.remove(),800);
    }
}

// ═══════════════════════════════════
// CURSOR HOVER EFFECTS
// ═══════════════════════════════════
function bindCursorHover(){
    if(!hasFinePointer) return;
    document.querySelectorAll('a,button,.magnetic,.nav-link,.play-btn,.expand-trigger,.select-trigger,.filter-pill,.pub-filter-btn,.disc-item,.faq-question,.logo,.menu-toggle,.cal-day.available,.dest-item,.reel-img,.award-flip-card,.journal-card,.ig-thumb').forEach(el=>{
        el.onmouseenter=()=>{caEl.style.transform='scale(1.8)';caEl.style.borderColor='var(--gold)';caEl.style.backgroundColor='rgba(212,175,55,0.05)';};
        el.onmouseleave=()=>{caEl.style.transform='scale(1)';caEl.style.borderColor='rgba(255,255,255,0.15)';caEl.style.backgroundColor='transparent';};
    });
}
bindCursorHover();

// ═══════════════════════════════════
// HERO CANVAS PARTICLES
// ═══════════════════════════════════
const canvas=document.getElementById('hero-canvas');
const ctx=canvas.getContext('2d');
let particles=[];
function resizeCanvas(){canvas.width=canvas.offsetWidth;canvas.height=canvas.offsetHeight;}
resizeCanvas();
window.addEventListener('resize',resizeCanvas);
for(let i=0;i<80;i++){particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+0.3,vx:(Math.random()-0.5)*0.4,vy:(Math.random()-0.5)*0.4,a:Math.random()*0.4+0.05});}
function animParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;
        if(p.y<0)p.y=canvas.height;if(p.y>canvas.height)p.y=0;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(212,175,55,${p.a})`;ctx.fill();
    });
    requestAnimationFrame(animParticles);
}
animParticles();

// ═══════════════════════════════════
// PARALLAX HERO
// ═══════════════════════════════════
window.addEventListener('scroll',()=>{
    const s=window.scrollY;
    const p1=document.getElementById('para1');
    const p2=document.getElementById('para2');
    if(p1) p1.style.transform=`translateY(${s*0.3}px)`;
    if(p2) p2.style.transform=`translateY(${s*0.2}px)`;
});

// ═══════════════════════════════════
// PRELOADER
// ═══════════════════════════════════
window.addEventListener('load',()=>{
    const bar=document.getElementById('p-bar');
    const loader=document.getElementById('preloader');
    const counter=document.getElementById('p-counter');
    let pct=0;
    const iv=setInterval(()=>{pct+=2;counter.textContent=pct+'%';if(pct>=100)clearInterval(iv);},25);
    setTimeout(()=>bar.style.width='100%',100);
    setTimeout(()=>loader.classList.add('pre-hidden'),1800);
    setTimeout(()=>loader.remove(),2600);
    setTimeout(()=>showToast('WELCOME TO AARAMBHA'),3000);
});

// ═══════════════════════════════════
// TOAST SYSTEM
// ═══════════════════════════════════
function showToast(msg,isGold=false){
    const wrap=document.getElementById('toast-wrap');
    const t=document.createElement('div');
    t.className='toast'+(isGold?' gold':'');
    t.textContent=msg;
    wrap.appendChild(t);
    setTimeout(()=>t.remove(),3000);
}

// ═══════════════════════════════════
// CONFETTI
// ═══════════════════════════════════
let confettiFired=false;
function launchConfetti(){
    if(confettiFired) return;
    confettiFired=true;
    const colors=['#d4af37','#e8c96b','#fff','#ffd700','#fffacd'];
    for(let i=0;i<60;i++){
        const c=document.createElement('div');
        c.className='confetti-piece';
        c.style.cssText=`left:${Math.random()*100}vw;top:-20px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>0.5?'50%':'2px'};width:${Math.random()*8+4}px;height:${Math.random()*8+4}px;animation-duration:${Math.random()*1+1}s;animation-delay:${Math.random()*0.5}s;`;
        document.body.appendChild(c);
        setTimeout(()=>c.remove(),2000);
    }
}

// ═══════════════════════════════════
// NAV SCROLL
// ═══════════════════════════════════
window.addEventListener('scroll',()=>{
    const nav=document.getElementById('main-nav');
    if(nav) nav.classList.toggle('scrolled',window.scrollY>100);
    const backTop=document.getElementById('back-top');
    if(backTop) backTop.classList.toggle('visible',window.scrollY>500);
    const total=document.body.scrollHeight-window.innerHeight;
    const bar=document.getElementById('sp-bar');
    if(bar) bar.style.height=(window.scrollY/total*100)+'%';
});

// ═══════════════════════════════════
// MOBILE NAV
// ═══════════════════════════════════
function toggleMobileNav(){
    document.getElementById('nav-links').classList.toggle('active');
    document.querySelector('.menu-toggle').classList.toggle('active');
    document.getElementById('mobile-nav-overlay').classList.toggle('active');
}

// ═══════════════════════════════════
// MAGNETIC BUTTONS
// ═══════════════════════════════════
function initMagnetic(){
    if(!hasFinePointer) return;
    document.querySelectorAll('.magnetic').forEach(el=>{
        el.addEventListener('mousemove',e=>{
            const r=el.getBoundingClientRect();
            const x=e.clientX-r.left-r.width/2;
            const y=e.clientY-r.top-r.height/2;
            el.style.transform=`translate(${x*0.3}px,${y*0.3}px)`;
        });
        el.addEventListener('mouseleave',()=>el.style.transform='translate(0,0)');
    });
}
initMagnetic();

// ═══════════════════════════════════
// 3D TILT CARDS
// ═══════════════════════════════════
function initTilt(){
    if(!hasFinePointer) return;
    document.querySelectorAll('.stat-card,.price-card,.journal-card,.award-flip-card').forEach(card=>{
        card.addEventListener('mousemove',e=>{
            const r=card.getBoundingClientRect();
            const x=(e.clientX-r.left)/r.width-0.5;
            const y=(e.clientY-r.top)/r.height-0.5;
            card.style.transform=`perspective(1000px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateZ(5px)`;
        });
        card.addEventListener('mouseleave',()=>{
            card.style.transform='perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
        });
    });
}
initTilt();

// ═══════════════════════════════════
// SCROLL PROGRESS + HORIZONTAL
// ═══════════════════════════════════
const scrollWrapper=document.getElementById('scroll-wrapper');
const scrollTrack=document.getElementById('scroll-track');
window.addEventListener('scroll',()=>{
    if(window.innerWidth>768&&scrollWrapper&&scrollTrack){
        const rect=scrollWrapper.getBoundingClientRect();
        const prog=-rect.top/(rect.height-window.innerHeight);
        if(prog>=0&&prog<=1){
            const maxS=scrollTrack.scrollWidth-window.innerWidth+100;
            scrollTrack.style.transform=`translateX(-${prog*maxS}px)`;
        }
    }
});

// ═══════════════════════════════════
// BEFORE/AFTER SLIDER
// ═══════════════════════════════════
const baSlider=document.getElementById('ba-slider');
const baAfter=document.getElementById('ba-after');
const baHandle=document.getElementById('ba-handle');
if(baSlider){
    const mv=(cx)=>{
        const r=baSlider.getBoundingClientRect();
        let x=Math.max(0,Math.min(cx-r.left,r.width));
        let p=(x/r.width)*100;
        baAfter.style.width=p+'%';
        baHandle.style.left=p+'%';
    };
    baSlider.addEventListener('mousemove',e=>mv(e.clientX));
    baSlider.addEventListener('touchmove',e=>mv(e.touches[0].clientX),{passive:true});
}

// ═══════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════
function initScrollReveal(){
    const obs=new IntersectionObserver(entries=>{
        entries.forEach(e=>{
            if(e.isIntersecting){e.target.classList.add('active');obs.unobserve(e.target);}
        });
    },{threshold:0.08,rootMargin:'0px 0px -40px 0px'});
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale,.price-card,.phil-img,.phil-text').forEach(el=>obs.observe(el));
}
initScrollReveal();

// ═══════════════════════════════════
// COUNTER ANIMATION
// ═══════════════════════════════════
function initCounters(){
    const obs=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                const card=entry.target;
                const target=parseInt(card.dataset.target);
                const counterEl=card.querySelector('.counter');
                let current=0;
                const step=target/60;
                const iv=setInterval(()=>{
                    current=Math.min(current+step,target);
                    counterEl.textContent=Math.floor(current);
                    if(current>=target) clearInterval(iv);
                },25);
                obs.unobserve(card);
            }
        });
    },{threshold:0.5});
    document.querySelectorAll('.stat-card[data-target]').forEach(el=>obs.observe(el));
}
initCounters();

// ═══════════════════════════════════
// TESTIMONIAL CAROUSEL + SWIPE
// ═══════════════════════════════════
let tcIdx=0,tcTotal=4;
const tcTrack=document.getElementById('tc-track');
const tcDotsEl=document.getElementById('tc-dots');
function setTestimonial(i){
    tcIdx=(i+tcTotal)%tcTotal;
    if(tcTrack) tcTrack.style.transform=`translateX(-${tcIdx*100}%)`;
    if(tcDotsEl) tcDotsEl.querySelectorAll('.tc-dot').forEach((d,di)=>d.classList.toggle('active',di===tcIdx));
}
function navTestimonial(dir){setTestimonial(tcIdx+dir);}
setInterval(()=>setTestimonial(tcIdx+1),6000);

// Swipe support for testimonials
let tsX=0;
if(tcTrack){
    tcTrack.addEventListener('touchstart',e=>tsX=e.touches[0].clientX,{passive:true});
    tcTrack.addEventListener('touchend',e=>{
        const diff=tsX-e.changedTouches[0].clientX;
        if(Math.abs(diff)>50) navTestimonial(diff>0?1:-1);
    });
}

// ═══════════════════════════════════
// DISCIPLINES
// ═══════════════════════════════════
function activateDisc(id,elem){
    document.querySelectorAll('.disc-bg').forEach(bg=>bg.classList.remove('active'));
    document.getElementById(`bg-${id}`).classList.add('active');
    document.querySelectorAll('.disc-item').forEach(item=>item.classList.remove('touch-active'));
    if(elem) elem.classList.add('touch-active');
}

// ═══════════════════════════════════
// FAQ
// ═══════════════════════════════════
function toggleFaq(btn){
    const parent=btn.parentElement;
    const was=parent.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(it=>it.classList.remove('active'));
    if(!was) parent.classList.add('active');
}

// ═══════════════════════════════════
// AMBIENT SOUND (Web Audio API)
// ═══════════════════════════════════
let audioCtx=null,gainNode=null,soundOn=false;
function toggleSound(){
    soundOn=!soundOn;
    document.getElementById('sound-toggle').classList.toggle('playing',soundOn);
    if(soundOn){
        try{
            if(!audioCtx){
                audioCtx=new(window.AudioContext||window.webkitAudioContext)();
                gainNode=audioCtx.createGain();
                gainNode.gain.value=0;
                gainNode.connect(audioCtx.destination);
                const freqs=[55,110,220,330];
                freqs.forEach((f,i)=>{
                    const osc=audioCtx.createOscillator();
                    osc.type='sine';
                    osc.frequency.value=f;
                    const g2=audioCtx.createGain();
                    g2.gain.value=0.02/(i+1);
                    osc.connect(g2);
                    g2.connect(gainNode);
                    osc.start();
                });
            }
            gainNode.gain.linearRampToValueAtTime(1,audioCtx.currentTime+1.5);
            showToast('AMBIENT SOUND ON',true);
        }catch(e){showToast('SOUND NOT SUPPORTED');}
    } else {
        if(gainNode&&audioCtx) gainNode.gain.linearRampToValueAtTime(0,audioCtx.currentTime+1);
        showToast('AMBIENT SOUND OFF');
    }
}

// ═══════════════════════════════════
// BOOKING MODAL
// ═══════════════════════════════════
let bmStep=1;
function openBooking(){
    document.getElementById('booking-modal').classList.add('active');
    document.body.style.overflow='hidden';
    bmStep=1;
    updateBmUI();
}
function closeBooking(){
    document.getElementById('booking-modal').classList.remove('active');
    document.body.style.overflow='';
}
function bmNext(step){
    bmStep=step;
    updateBmUI();
}
function updateBmUI(){
    document.querySelectorAll('.bm-panel').forEach(p=>p.classList.remove('active'));
    document.getElementById(`bm-panel-${bmStep}`).classList.add('active');
    [1,2,3].forEach(i=>{
        const dot=document.getElementById(`bms-${i}`);
        dot.classList.toggle('active',i===bmStep);
        dot.classList.toggle('done',i<bmStep);
    });
}
function bmSubmit(){
    closeBooking();
    showToast('INQUIRY SUBMITTED — WE WILL RESPOND WITHIN 24 HOURS',true);
    launchConfetti();
}
document.getElementById('booking-modal').addEventListener('click',e=>{
    if(e.target===document.getElementById('booking-modal')) closeBooking();
});

// ═══════════════════════════════════
// VIDEO PLAYER MODAL
// ═══════════════════════════════════
let fcInterval=null;
function openVPM(title){
    document.getElementById('vpm-title').textContent=title;
    document.getElementById('vpm').classList.add('active');
    document.body.style.overflow='hidden';
    let prog=30;
    fcInterval=setInterval(()=>{
        prog=Math.min(prog+0.1,100);
        const el=document.getElementById('fc-prog');
        if(el) el.style.width=prog+'%';
    },100);
}
function closeVPM(){
    document.getElementById('vpm').classList.remove('active');
    document.body.style.overflow='';
    clearInterval(fcInterval);
}

// ═══════════════════════════════════
// CALENDAR
// ═══════════════════════════════════
const bookedDays=[5,12,18,24,28];
const heldDays=[8,15,20];
let calYear=2026,calMonth=3;
const monthNames=['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
function renderCalendar(){
    const label=document.getElementById('cal-month-label');
    const grid=document.getElementById('cal-grid');
    if(!label||!grid) return;
    label.textContent=monthNames[calMonth]+' '+calYear;
    grid.innerHTML='';
    ['SUN','MON','TUE','WED','THU','FRI','SAT'].forEach(d=>{
        const el=document.createElement('div');
        el.className='cal-day-name';
        el.textContent=d;
        grid.appendChild(el);
    });
    const firstDay=new Date(calYear,calMonth,1).getDay();
    const daysInMonth=new Date(calYear,calMonth+1,0).getDate();
    const today=new Date();
    for(let i=0;i<firstDay;i++){const el=document.createElement('div');el.className='cal-day empty';grid.appendChild(el);}
    for(let d=1;d<=daysInMonth;d++){
        const el=document.createElement('div');
        const isBooked=bookedDays.includes(d);
        const isHeld=heldDays.includes(d);
        const isToday=today.getFullYear()===calYear&&today.getMonth()===calMonth&&today.getDate()===d;
        let cls='cal-day ';
        if(isHeld) cls+='held';
        else if(isBooked) cls+='booked';
        else if(isToday) cls+='today available';
        else cls+='available';
        el.className=cls.trim();
        el.textContent=d;
        if(cls.includes('available')){
            el.onclick=()=>{
                showToast(`INQUIRY INITIATED: ${monthNames[calMonth]} ${d}`,true);
                setTimeout(openBooking,500);
            };
        }
        grid.appendChild(el);
    }
}
function changeMonth(dir){
    calMonth+=dir;
    if(calMonth>11){calMonth=0;calYear++;}
    if(calMonth<0){calMonth=11;calYear--;}
    renderCalendar();
}

// ═══════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════
function handleContactSubmit(e){
    e.preventDefault();
    showToast('INQUIRY SENT — EXPECT A RESPONSE WITHIN 24 HOURS',true);
}

// ═══════════════════════════════════
// CURTAIN TRANSITION
// ═══════════════════════════════════
function curtainTransition(cb){
    const curtain=document.getElementById('curtain');
    curtain.classList.remove('in','out');
    void curtain.offsetWidth;
    curtain.classList.add('in');
    setTimeout(cb,275);
    setTimeout(()=>curtain.classList.remove('in','out'),550);
}

// ═══════════════════════════════════
// PHOTO DATA
// ═══════════════════════════════════
const photoData=[
    {id:1,type:'pre-wedding',person:'bride',stage:'getting-ready',url:'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=1200&fit=crop'},
    {id:2,type:'wedding',person:'groom',stage:'ceremony',url:'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop'},
    {id:3,type:'wedding',person:'bride',stage:'ceremony',url:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1000&h=1000&fit=crop'},
    {id:4,type:'wedding',person:'family',stage:'reception',url:'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&h=1200&fit=crop'},
    {id:5,type:'pre-wedding',person:'bride',stage:'pre-wedding',url:'https://images.unsplash.com/photo-1519225495810-7517c31230d6?w=1200&h=700&fit=crop'},
    {id:6,type:'editorial',person:'groom',stage:'getting-ready',url:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=1000&fit=crop'},
    {id:7,type:'wedding',person:'bride',stage:'reception',url:'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1000&h=1200&fit=crop'},
    {id:8,type:'editorial',person:'family',stage:'ceremony',url:'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=800&fit=crop'},
    {id:9,type:'wedding',person:'bride',stage:'ceremony',url:'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&h=1100&fit=crop'},
    {id:10,type:'editorial',person:'groom',stage:'reception',url:'https://images.unsplash.com/photo-1554046920-90dc5823c656?w=900&h=700&fit=crop'},
    {id:11,type:'pre-wedding',person:'family',stage:'pre-wedding',url:'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800&h=1000&fit=crop'},
    {id:12,type:'wedding',person:'groom',stage:'getting-ready',url:'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=1000&h=800&fit=crop'},
];

// ═══════════════════════════════════
// ROUTING
// ═══════════════════════════════════
let currentRoute='portfolio';
const ALL_PAGES=['portfolio','collections','films','about','services','journal','education','contact','login','dashboard'];
function route(id){
    if(id===currentRoute) return;
    curtainTransition(()=>{
        currentRoute=id;
        if(window.innerWidth<=768&&document.getElementById('nav-links').classList.contains('active')) toggleMobileNav();
        document.querySelectorAll('.spa-page').forEach(p=>{p.style.opacity='0';setTimeout(()=>p.classList.add('hidden'),50);});
        setTimeout(()=>{
            const target=document.getElementById(`page-${id}`);
            target.classList.remove('hidden');
            void target.offsetWidth;
            target.style.opacity='1';
            document.getElementById('progress').innerText=`PAGE STATUS: ${id.toUpperCase()}`;
            window.scrollTo(0,0);
            initScrollReveal();
            initCounters();
            initTilt();
            if(id==='dashboard'){applyFilters();setTimeout(initPortalTabs,150);}
            if(id==='collections') renderCollMasonry('all');
            if(id==='portfolio'){renderCalendar();}
            if(id==='journal') renderJournalGrid('all');
            if(id==='about') setTimeout(initAboutCounters,300);
            initMagnetic();
            bindCursorHover();
        },100);
    });
}

// ═══════════════════════════════════
// PUBLIC COLLECTIONS
// ═══════════════════════════════════
function filterPublic(type,btn){
    document.querySelectorAll('.pub-filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderPublicGrid(type);
}
function renderPublicGrid(type){
    const grid=document.getElementById('public-grid');
    grid.innerHTML='';
    let list=type==='all'?photoData:photoData.filter(p=>p.type===type);
    list.forEach((item,idx)=>{
        const div=document.createElement('div');
        div.className='photo-atom reveal';
        const img=new Image();img.src=item.url;img.loading='lazy';
        img.onload=()=>div.classList.add('loaded');
        div.innerHTML=`<div class="photo-overlay"></div><div class="expand-trigger magnetic" onclick="openPublicLightbox(${idx},'${type}')">⛶</div>`;
        div.prepend(img);grid.appendChild(div);
    });
    initMagnetic();initScrollReveal();bindCursorHover();
}

let publicListContext=[];
function openPublicLightbox(idx,type){
    publicListContext=type==='all'?photoData:photoData.filter(p=>p.type===type);
    lbActiveIndex=idx;isLightboxOpen=true;
    document.querySelector('.lb-sidebar').style.display='none';
    document.getElementById('lb-fav-btn').style.display='none';
    updateLightboxView(publicListContext);
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow='hidden';
}

// ═══════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════
let favorites=new Set(),clientNotes={},currentTab='all',activeFilters={person:null,stage:null};
let currentRenderedList=[],lbActiveIndex=0,isLightboxOpen=false,isZoomed=false;
let firstFavDone=false;

function setTab(t){
    currentTab=t;
    document.querySelectorAll('.tab-link').forEach(l=>l.classList.remove('active'));
    document.getElementById(`tab-${t}`).classList.add('active');
    applyFilters();
}
function toggleFilter(cat,val){
    if(activeFilters[cat]===val){activeFilters[cat]=null;document.getElementById(`flt-${cat}-${val}`).classList.remove('active');}
    else{if(activeFilters[cat])document.getElementById(`flt-${cat}-${activeFilters[cat]}`).classList.remove('active');activeFilters[cat]=val;document.getElementById(`flt-${cat}-${val}`).classList.add('active');}
    applyFilters();
}
function resetFilters(){activeFilters={person:null,stage:null};document.querySelectorAll('.filter-pill').forEach(p=>p.classList.remove('active'));applyFilters();}
function toggleSelectAll(){currentRenderedList.forEach(item=>favorites.add(item.id));document.getElementById('count-fav').innerText=favorites.size;applyFilters();}
function clearAllSelection(){currentRenderedList.forEach(item=>favorites.delete(item.id));document.getElementById('count-fav').innerText=favorites.size;applyFilters();}
function dashboardSubmit(){showToast('SELECTION SYNCED TO STUDIO',true);}
function applyFilters(){
    let list=currentTab==='all'?photoData:photoData.filter(p=>favorites.has(p.id));
    if(activeFilters.person) list=list.filter(p=>p.person===activeFilters.person);
    if(activeFilters.stage) list=list.filter(p=>p.stage===activeFilters.stage);
    currentRenderedList=list;renderDashboardGrid(list);
}
function renderDashboardGrid(list){
    const grid=document.getElementById('photo-grid');grid.innerHTML='';
    list.forEach((item,idx)=>{
        const isFav=favorites.has(item.id);
        const hasNote=clientNotes[item.id]&&clientNotes[item.id].trim()!=='';
        const div=document.createElement('div');div.className='photo-atom reveal';
        const img=new Image();img.src=item.url;img.loading='lazy';
        img.onload=()=>div.classList.add('loaded');
        div.innerHTML=`<div class="photo-overlay"></div>
            <div class="expand-trigger magnetic" onclick="openDashboardLightbox(${idx},event)">⛶</div>
            ${hasNote?'<div style="position:absolute;top:15px;left:15px;background:var(--gold);color:#000;font-size:0.6rem;font-family:\'Syncopate\';padding:5px 10px;border-radius:20px;pointer-events:none;">NOTE</div>':''}
            <div id="fav-trigger-${item.id}" class="select-trigger magnetic ${isFav?'active':''}" onclick="toggleFav(${item.id},event)">${isFav?'♥':'+'}</div>`;
        div.prepend(img);grid.appendChild(div);
    });
    document.getElementById('count-all').innerText=photoData.length;
    document.getElementById('count-fav').innerText=favorites.size;
    initMagnetic();initScrollReveal();bindCursorHover();
}
function toggleFav(id,event){
    if(event) event.stopPropagation();
    if(favorites.has(id)) favorites.delete(id);
    else{
        favorites.add(id);
        if(!firstFavDone){firstFavDone=true;launchConfetti();showToast('IMAGE SELECTED',true);}
    }
    document.getElementById('count-fav').innerText=favorites.size;
    if(currentTab!=='fav'){
        const t=document.getElementById(`fav-trigger-${id}`);
        if(t){const f=favorites.has(id);t.classList.toggle('active',f);t.innerHTML=f?'♥':'+';}
    } else {
        applyFilters();
        if(isLightboxOpen){if(currentRenderedList.length===0)closeLightbox();else{if(lbActiveIndex>=currentRenderedList.length)lbActiveIndex=currentRenderedList.length-1;updateLightboxView(currentRenderedList);}}
    }
}

// ═══════════════════════════════════
// LIGHTBOX
// ═══════════════════════════════════
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lb-image');
const lbFavBtn=document.getElementById('lb-fav-btn');
const lbNoteInput=document.getElementById('lb-note-input');

function openDashboardLightbox(idx,event){
    if(event) event.stopPropagation();
    lbActiveIndex=idx;isLightboxOpen=true;
    document.querySelector('.lb-sidebar').style.display='flex';
    document.getElementById('lb-fav-btn').style.display='flex';
    updateLightboxView(currentRenderedList);
    lightbox.classList.add('active');
    document.body.style.overflow='hidden';
}
function closeLightbox(){
    isLightboxOpen=false;isZoomed=false;
    lbImg.classList.remove('zoomed');
    lightbox.classList.remove('active');
    document.body.style.overflow='auto';
    if(currentRoute==='dashboard') renderDashboardGrid(currentRenderedList);
}
function navLightbox(dir){
    if(!isLightboxOpen) return;
    isZoomed=false;lbImg.classList.remove('zoomed');
    let list=currentRoute==='dashboard'?currentRenderedList:publicListContext;
    lbActiveIndex=(lbActiveIndex+dir+list.length)%list.length;
    updateLightboxView(list);
}
function updateLightboxView(list){
    const item=list[lbActiveIndex];if(!item) return;
    lbImg.style.opacity='0';
    setTimeout(()=>{lbImg.src=item.url;lbImg.style.opacity='1';},150);
    lbImg.style.transition='opacity 0.3s';
    if(currentRoute==='dashboard'){
        const f=favorites.has(item.id);
        lbFavBtn.classList.toggle('active-fav',f);
        lbFavBtn.innerHTML=f?'<span>♥</span> <span>Selected</span>':'<span>♡</span> <span>Select</span>';
        lbNoteInput.value=clientNotes[item.id]||'';
        document.getElementById('note-saved-msg').style.opacity='0';
    }
}
function saveNote(){
    const item=currentRenderedList[lbActiveIndex];
    clientNotes[item.id]=lbNoteInput.value;
    const msg=document.getElementById('note-saved-msg');
    msg.style.opacity='1';
    setTimeout(()=>msg.style.opacity='0',2000);
    showToast('NOTE SAVED',true);
}
function toggleZoom(){isZoomed=!isZoomed;lbImg.classList.toggle('zoomed',isZoomed);}
function toggleFavFromLightbox(){
    if(currentRoute!=='dashboard') return;
    const item=currentRenderedList[lbActiveIndex];
    toggleFav(item.id);updateLightboxView(currentRenderedList);
}
function downloadCurrent(){
    let list=currentRoute==='dashboard'?currentRenderedList:publicListContext;
    showToast('INITIATING HIGH-RES DOWNLOAD',true);
}
function shareImage(){
    const url=window.location.href;
    if(navigator.clipboard){
        navigator.clipboard.writeText(url).then(()=>showToast('LINK COPIED TO CLIPBOARD',true));
    } else {
        showToast('SHARE: '+url.substring(0,30)+'...');
    }
}

// ═══════════════════════════════════
// KEYBOARD
// ═══════════════════════════════════
document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
        if(isLightboxOpen) closeLightbox();
        if(document.getElementById('booking-modal').classList.contains('active')) closeBooking();
        if(document.getElementById('vpm').classList.contains('active')) closeVPM();
        return;
    }
    if(!isLightboxOpen) return;
    if(document.activeElement===lbNoteInput) return;
    switch(e.key.toLowerCase()){
        case 'arrowright': navLightbox(1); break;
        case 'arrowleft': navLightbox(-1); break;
        case 'z': case ' ': e.preventDefault();toggleZoom(); break;
        case 's': if(currentRoute==='dashboard') toggleFavFromLightbox(); break;
        case 'd': downloadCurrent(); break;
    }
});
lbImg.addEventListener('click',e=>{e.stopPropagation();toggleZoom();});

// ═══════════════════════════════════
// ACCESS
// ═══════════════════════════════════
function checkAccess(){
    const code=document.getElementById('access-code').value;
    if(code==='1234') route('dashboard');
    else{
        document.getElementById('access-code').style.borderColor='rgba(255,50,50,0.8)';
        showToast('ACCESS DENIED. TRY 1234.');
        setTimeout(()=>{document.getElementById('access-code').style.borderColor='var(--border)';},1500);
    }
}

// ═══════════════════════════════════
// INIT PORTFOLIO
// ═══════════════════════════════════
renderCalendar();

// Fake video player controls
const fcProg=document.getElementById('fc-prog');
if(fcProg){
    fcProg

// ═══════════════════════════════════
// ENHANCED VIDEO PLAYER
// ═══════════════════════════════════
let vpmPlaying=false,vpmProgress=0,vpmInterval=null;
const vpmData={
  'THE SHARMA ROYALE':{img:'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600',dur:'08:12'},
  'JAMES & SARAH':{img:'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600',dur:'06:45'},
  'A TUSCAN DREAM':{img:'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600',dur:'09:30'},
  'THE ENGAGEMENT':{img:'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1600',dur:'04:22'},
  'EDITORIAL MOTION':{img:'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=1600',dur:'05:18'},
  'RAJASTHAN SAGA':{img:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600',dur:'11:02'},
};
function openVPM(title){
  const el=document.getElementById('vpm');
  const d=vpmData[title]||{img:'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600',dur:'08:12'};
  document.getElementById('vpm-title').textContent=title;
  document.getElementById('vpm-img').src=d.img;
  document.getElementById('vpm-time').textContent='00:00 / '+d.dur;
  document.getElementById('vpm-fill').style.width='0%';
  vpmProgress=0;vpmPlaying=false;
  el.style.opacity='0';el.style.display='flex';
  setTimeout(()=>{el.style.opacity='1';el.style.pointerEvents='all';},10);
}
function closeVPM(){
  const el=document.getElementById('vpm');
  el.style.opacity='0';el.style.pointerEvents='none';
  setTimeout(()=>{el.style.display='none';},400);
  if(vpmInterval){clearInterval(vpmInterval);vpmInterval=null;}vpmPlaying=false;
}
function toggleVpmPlay(){
  vpmPlaying=!vpmPlaying;
  document.querySelectorAll('.vpm-pbtn,.vpm-center-play').forEach(b=>b.textContent=vpmPlaying?'⏸':'▶');
  if(vpmPlaying){
    vpmInterval=setInterval(()=>{
      vpmProgress=Math.min(100,vpmProgress+0.15);
      document.getElementById('vpm-fill').style.width=vpmProgress+'%';
      const secs=Math.floor(vpmProgress*0.0812*60);
      const m=Math.floor(secs/60).toString().padStart(2,'0');
      const s=(secs%60).toString().padStart(2,'0');
      document.getElementById('vpm-time').textContent=m+':'+s+' / 08:12';
      if(vpmProgress>=100){clearInterval(vpmInterval);vpmPlaying=false;}
    },200);
  } else {
    if(vpmInterval){clearInterval(vpmInterval);vpmInterval=null;}
  }
}

// ═══════════════════════════════════
// PORTAL TABS
// ═══════════════════════════════════
function initPortalTabs(){
  document.querySelectorAll('.ptab').forEach(t=>{
    t.onclick=()=>{
      document.querySelectorAll('.ptab').forEach(x=>x.classList.remove('active'));
      document.querySelectorAll('.ptab-panel').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      const panel=document.getElementById('pp-'+t.dataset.tab);
      if(panel) panel.classList.add('active');
      if(t.dataset.tab==='facematch') initFaceMatch();
      if(t.dataset.tab==='moodboard') initMoodboard();
    };
  });
}

// ═══════════════════════════════════
// FACE MATCH SYSTEM
// ═══════════════════════════════════
const faceProfiles=[
  {name:'BRIDE',img:'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200',count:87},
  {name:'GROOM',img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',count:64},
  {name:'FAMILY',img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',count:42},
  {name:'GUESTS',img:'https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=200',count:31},
];
const faceMatchPhotos=[
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=400',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=400',
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400',
  'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=400',
  'https://images.unsplash.com/photo-1470290378661-f0cd79038e2f?w=400',
  'https://images.unsplash.com/photo-1526080676457-4544bf0ebba9?w=400',
  'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400',
  'https://images.unsplash.com/photo-1580394693186-d5b03c471370?w=400',
  'https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?w=400',
  'https://images.unsplash.com/photo-1610173826608-cf5a6f9c8e96?w=400',
];
function initFaceMatch(){
  const wrap=document.getElementById('fm-faces-row');
  if(!wrap) return;
  if(wrap.innerHTML.trim()) return;
  faceProfiles.forEach((fp,i)=>{
    const chip=document.createElement('div');
    chip.className='fm-face-chip';
    chip.innerHTML=`<div class="fm-face-avatar"><img src="${fp.img}" loading="lazy"></div><div class="fm-name">${fp.name}</div><div class="fm-count">${fp.count} photos</div>`;
    chip.onclick=()=>runFaceMatch(fp,chip);
    wrap.appendChild(chip);
  });
  // Upload zone
  const uz=document.getElementById('fm-upload-zone');
  if(uz){
    uz.onclick=()=>{
      const inp=document.createElement('input');
      inp.type='file';inp.accept='image/*';
      inp.onchange=(e)=>{
        const f=e.target.files[0];if(!f) return;
        const url=URL.createObjectURL(f);
        const customFace={name:'CUSTOM',img:url,count:Math.floor(Math.random()*30)+10};
        runFaceMatch(customFace,null);
      };
      inp.click();
    };
    uz.ondragover=(e)=>{e.preventDefault();uz.classList.add('drag');};
    uz.ondragleave=()=>uz.classList.remove('drag');
    uz.ondrop=(e)=>{
      e.preventDefault();uz.classList.remove('drag');
      const f=e.dataTransfer.files[0];if(!f||!f.type.startsWith('image/')) return;
      const url=URL.createObjectURL(f);
      runFaceMatch({name:'UPLOADED',img:url,count:Math.floor(Math.random()*40)+15},null);
    };
  }
}
function runFaceMatch(profile,chipEl){
  // Deselect all
  document.querySelectorAll('.fm-face-chip').forEach(c=>c.classList.remove('sel'));
  if(chipEl) chipEl.classList.add('sel');
  // Show scanning overlay
  const modal=document.getElementById('fm-scan-modal');
  const scanImg=document.getElementById('fm-scan-img');
  scanImg.src=profile.img;
  modal.classList.add('on');
  let pct=0;
  const fill=document.getElementById('fm-fill');
  const pctEl=document.getElementById('fm-pct');
  const interval=setInterval(()=>{
    pct+=Math.random()*4+1;
    if(pct>=100){pct=100;clearInterval(interval);
      setTimeout(()=>{
        modal.classList.remove('on');
        showFaceMatchResults(profile);
      },400);
    }
    fill.style.width=pct+'%';
    pctEl.textContent=Math.floor(pct)+'%';
  },80);
}
function showFaceMatchResults(profile){
  const area=document.getElementById('fm-results-area');
  if(!area) return;
  const count=profile.count||Math.floor(Math.random()*40)+15;
  const scores=['99%','97%','95%','93%','91%','89%','88%','86%','85%','83%','82%','80%'];
  let grid='';
  const shuffled=[...faceMatchPhotos].sort(()=>Math.random()-0.5);
  shuffled.slice(0,Math.min(count,12)).forEach((url,i)=>{
    grid+=`<div class="fm-match-cell" onclick="openPubLb('${url}')">
      <img src="${url}" loading="lazy">
      <div class="fm-match-score">${scores[i]||'75%'}</div>
      <div class="fm-match-ring"></div>
    </div>`;
  });
  area.innerHTML=`
    <div class="fm-results-info">
      <div class="fm-ref-thumb"><img src="${profile.img}"></div>
      <div><h4>${profile.name} — ${count} MATCHES FOUND</h4><p>AI identified ${count} photographs featuring this person across your entire gallery.</p></div>
    </div>
    <div class="fm-match-grid">${grid}</div>`;
  showToast(count+' MATCHES FOUND','gold');
}
function openPubLb(url){
  // Open the existing lightbox or just toast
  showToast('OPENING FULL RESOLUTION','gold');
}

// ═══════════════════════════════════
// MOODBOARD
// ═══════════════════════════════════
let mbDragging=null,mbOffX=0,mbOffY=0;
const mbPhotos=[
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=300',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=300',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=300',
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=300',
  'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=300',
  'https://images.unsplash.com/photo-1470290378661-f0cd79038e2f?w=300',
  'https://images.unsplash.com/photo-1526080676457-4544bf0ebba9?w=300',
];
function initMoodboard(){
  const thumbs=document.getElementById('mb-thumbs');
  if(!thumbs||thumbs.innerHTML.trim()) return;
  mbPhotos.forEach((url,i)=>{
    const t=document.createElement('div');
    t.className='mb-src-thumb';
    t.innerHTML=`<img src="${url}" loading="lazy">`;
    t.onclick=()=>addToMoodboard(url);
    thumbs.appendChild(t);
  });
  const canvas=document.getElementById('mb-canvas');
  if(canvas){
    canvas.addEventListener('mousemove',(e)=>{
      if(!mbDragging) return;
      const r=canvas.getBoundingClientRect();
      mbDragging.style.left=(e.clientX-r.left-mbOffX)+'px';
      mbDragging.style.top=(e.clientY-r.top-mbOffY)+'px';
    });
    canvas.addEventListener('mouseup',()=>mbDragging=null);
    canvas.addEventListener('mouseleave',()=>mbDragging=null);
  }
}
function addToMoodboard(url){
  const canvas=document.getElementById('mb-canvas');
  if(!canvas) return;
  const div=document.createElement('div');
  div.className='mb-photo';
  const w=120+Math.random()*80;
  div.style.cssText=`width:${w}px;height:${w*.75}px;left:${Math.random()*(canvas.offsetWidth-w-20)}px;top:${Math.random()*(Math.max(canvas.offsetHeight,400)-100)}px;transform:rotate(${(Math.random()-0.5)*8}deg);z-index:${Date.now()%1000+10};`;
  div.innerHTML=`<img src="${url}"><div class="mb-del" onclick="this.parentNode.remove()">✕</div>`;
  div.addEventListener('mousedown',(e)=>{
    if(e.target.classList.contains('mb-del')) return;
    mbDragging=div;
    const r=div.getBoundingClientRect();
    mbOffX=e.clientX-r.left;mbOffY=e.clientY-r.top;
    div.style.zIndex=Date.now()%9999+100;
    div.style.transform='rotate(0deg)';
  });
  canvas.appendChild(div);
  showToast('ADDED TO MOODBOARD');
}
function clearMoodboard(){
  const canvas=document.getElementById('mb-canvas');
  if(canvas) canvas.querySelectorAll('.mb-photo').forEach(p=>p.remove());
  showToast('MOODBOARD CLEARED');
}

// ═══════════════════════════════════
// COLLECTIONS ENHANCED
// ═══════════════════════════════════
const collPhotos=[
  {url:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600',type:'wedding',label:'The Sharma Royale'},
  {url:'https://images.unsplash.com/photo-1519741497674-611481863552?w=600',type:'wedding',label:'Golden Hour Ceremony'},
  {url:'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600',type:'wedding',label:'Chapel Vows'},
  {url:'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600',type:'pre-wedding',label:'Santorini Sunrise'},
  {url:'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600',type:'pre-wedding',label:'Rajasthan Desert'},
  {url:'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=600',type:'editorial',label:'Vogue Shoot 2024'},
  {url:'https://images.unsplash.com/photo-1470290378661-f0cd79038e2f?w=600',type:'destination',label:'Amalfi Cliffs'},
  {url:'https://images.unsplash.com/photo-1526080676457-4544bf0ebba9?w=600',type:'destination',label:'Kyoto Blossoms'},
  {url:'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600',type:'editorial',label:'Harpers Bazaar'},
  {url:'https://images.unsplash.com/photo-1580394693186-d5b03c471370?w=600',type:'wedding',label:'Beachfront Vows'},
  {url:'https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?w=600',type:'pre-wedding',label:'Tuscany Fields'},
  {url:'https://images.unsplash.com/photo-1610173826608-cf5a6f9c8e96?w=600',type:'destination',label:'Paris Rooftops'},
  {url:'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=600',type:'wedding',label:'Garden Reception'},
  {url:'https://images.unsplash.com/photo-1623594660635-eb6d3a7d55e3?w=600',type:'editorial',label:'Studio Portrait'},
  {url:'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600',type:'destination',label:'Maldives Escape'},
];
function renderCollMasonry(type){
  const grid=document.getElementById('coll-masonry-grid');
  if(!grid) return;
  grid.innerHTML='';
  const list=type==='all'?collPhotos:collPhotos.filter(p=>p.type===type);
  const cnt=document.getElementById('coll-count-label');
  if(cnt) cnt.textContent=list.length+' WORKS';
  list.forEach((item,idx)=>{
    const div=document.createElement('div');
    div.className='coll-item reveal';
    div.innerHTML=`<img src="${item.url}" loading="lazy" alt="${item.label}">
      <div class="coll-item-overlay"><div class="coll-item-info"><div class="coll-item-label">${item.label}</div></div></div>`;
    div.onclick=()=>{showToast(item.label.toUpperCase(),'gold');};
    grid.appendChild(div);
  });
  setTimeout(initScrollReveal,50);
}
function collFilterTab(type,btn){
  document.querySelectorAll('.coll-filter-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderCollMasonry(type);
}

// ═══════════════════════════════════
// FILMS FILTER
// ═══════════════════════════════════
function filmsFilter(type,btn){
  document.querySelectorAll('.films-cat-pill').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const tiles=document.querySelectorAll('.film-tile');
  tiles.forEach(t=>{
    if(type==='all'||t.dataset.type===type){t.style.display='block';}
    else{t.style.display='none';}
  });
}

// ═══════════════════════════════════
// JOURNAL
// ═══════════════════════════════════
const journalPosts=[
  {cat:'DESTINATION',img:'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600',title:'Why Santorini Remains Our Most Requested Destination',excerpt:'The blue-domed churches, the volcanic cliffs, the light at golden hour — Santorini offers a backdrop that simply cannot be fabricated.',date:'MAR 2026',read:'8 MIN READ'},
  {cat:'TECHNIQUE',img:'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600',title:'Shooting with Medium Format in 2026: A Complete Guide',excerpt:"We made the switch to medium format three years ago. Here's everything we've learned — the rewards, the tradeoffs, and the workflow.",date:'FEB 2026',read:'12 MIN READ'},
  {cat:'BEHIND THE LENS',img:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600',title:'The Vogue India Feature: A Story Behind the Story',excerpt:'When Vogue India called, we said yes before they finished the sentence. What followed was three days of controlled chaos and beautiful light.',date:'JAN 2026',read:'6 MIN READ'},
  {cat:'PHILOSOPHY',img:'https://images.unsplash.com/photo-1519741497674-611481863552?w=600',title:'On Stillness: Why the Quiet Moments Make the Best Photographs',excerpt:'Every photographer chases the decisive moment. But there is another kind of magic — slower, quieter, and somehow more true.',date:'DEC 2025',read:'5 MIN READ'},
  {cat:'GEAR',img:'https://images.unsplash.com/photo-1525824617522-e0b06f0a1c39?w=600',title:'Our Complete Equipment List for Destination Weddings',excerpt:'Traveling to shoot a wedding in Tuscany requires a very different kit than a Mumbai reception. Here is what we pack, and why.',date:'NOV 2025',read:'10 MIN READ'},
  {cat:'EDITING',img:'https://images.unsplash.com/photo-1607861716497-e65ab29fc7ac?w=600',title:'Our Film Emulation Process: From RAW to Finished Image',excerpt:'The way we process images has evolved considerably. This is our current workflow — honest, detailed, and reproducible.',date:'OCT 2025',read:'9 MIN READ'},
];
function renderJournalGrid(cat){
  const grid=document.getElementById('journal-main-grid');
  if(!grid) return;
  const list=cat==='all'?journalPosts:journalPosts.filter(p=>p.cat===cat);
  grid.innerHTML='';
  list.forEach(p=>{
    const card=document.createElement('div');
    card.className='jcard reveal';
    card.innerHTML=`<div class="jcard-img"><img src="${p.img}" loading="lazy" alt="${p.title}"></div>
      <div class="jcard-body">
        <div class="jcard-cat">${p.cat}</div>
        <h3>${p.title}</h3>
        <p>${p.excerpt}</p>
        <div class="jcard-foot"><span class="jcard-date">${p.date} &nbsp;·&nbsp; ${p.read}</span><span class="jcard-arrow">→</span></div>
      </div>`;
    card.onclick=()=>showToast('OPENING: '+p.title.substring(0,30).toUpperCase()+'...','gold');
    grid.appendChild(card);
  });
  setTimeout(initScrollReveal,50);
}
function filterJournal(cat,btn){
  document.querySelectorAll('.jcat-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderJournalGrid(cat==='ALL'?'all':cat);
}

// ═══════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════
function submitContactForm(){
  const name=document.getElementById('cf-name');
  const email=document.getElementById('cf-email');
  if(!name||!name.value.trim()){showToast('PLEASE ENTER YOUR NAME');return;}
  if(!email||!email.value.trim()){showToast('PLEASE ENTER YOUR EMAIL');return;}
  showToast("INQUIRY SUBMITTED — WE'LL RESPOND WITHIN 24 HOURS','gold");
  if(name) name.value='';if(email) email.value='';
}

// ═══════════════════════════════════
// ABOUT COUNTERS
// ═══════════════════════════════════
function initAboutCounters(){
  const counters=document.querySelectorAll('[data-about-count]');
  counters.forEach(el=>{
    const target=parseInt(el.dataset.aboutCount);
    let current=0;
    const step=Math.ceil(target/60);
    const t=setInterval(()=>{
      current=Math.min(current+step,target);
      el.textContent=current+(el.dataset.suffix||'');
      if(current>=target) clearInterval(t);
    },25);
  });
}

// ═══════════════════════════════════
// LOGIN ENHANCED
// ═══════════════════════════════════
function handleDigitInput(el,idx){
  el.classList.toggle('has',el.value.length>0);
  if(el.value.length===1){
    const next=document.getElementById('ld-'+(idx+1));
    if(next) next.focus();
    // Check complete
    const code=['ld-1','ld-2','ld-3','ld-4'].map(id=>{
      const d=document.getElementById(id);return d?d.value:'';
    }).join('');
    if(code.length===4) checkAccessCode(code);
  }
}
function handleDigitKey(el,idx,e){
  if(e.key==='Backspace'&&!el.value){
    const prev=document.getElementById('ld-'+(idx-1));
    if(prev){prev.focus();prev.value='';}
  }
}
function checkAccessCode(code){
  if(code==='1234'){
    showToast('ACCESS GRANTED','gold');
    setTimeout(()=>route('dashboard'),600);
  } else {
    ['ld-1','ld-2','ld-3','ld-4'].forEach(id=>{
      const d=document.getElementById(id);
      if(d){d.style.borderColor='rgba(255,50,50,0.8)';setTimeout(()=>{d.style.borderColor='var(--border)';d.value='';d.classList.remove('has');},1200);}
    });
    showToast('INVALID ACCESS CODE');
    setTimeout(()=>{const d=document.getElementById('ld-1');if(d)d.focus();},1300);
  }
}
function checkAccess(){
  const code=document.getElementById('access-code');
  if(code&&code.value==='1234') route('dashboard');
  else showToast('ACCESS DENIED. TRY 1234.');
}

// Init
renderCalendar();
setTimeout(()=>showToast("WELCOME TO AARAMBHA","gold"),3000);
}
