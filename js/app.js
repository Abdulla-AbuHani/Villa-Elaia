/* Villa Elaia: walkthrough app (React 18 + htm + Tailwind Play CDN). */
{
if(!window.React||!window.ReactDOM||!window.htm){
  const r=document.getElementById('root');
  if(r)r.firstElementChild.insertAdjacentHTML('beforeend','<p style="font:15px/1.5 system-ui,sans-serif;opacity:.7;margin-top:12px">The walkthrough could not load. Please refresh, or email info.deviro@gmail.com.</p>');
  throw new Error('Villa Elaia: libraries failed to load');
}
const {useState,useEffect,useRef,useCallback,memo}=React;
const html=htm.bind(React.createElement);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

const ZONES=[
 {id:'arrival',nav:'The Arrival',img:'img/01-arrival.jpg',alt:'Two-storey white villa with oak slat cladding, olive trees and a covered two-car carport at golden hour',
  cam:t=>({s:1.06+0.28*t,x:-1.5*t,y:-2*t})},
 {id:'living',nav:'Indoor-Outdoor Living',img:'img/02-living.jpg',alt:'Open-plan living room with cream sofas, travertine floor, oak slat screen and white marble kitchen island',
  floor:'Ground floor',title:'Indoor-outdoor living',
  body:'One continuous room runs from the kitchen to the pool deck. Floor-to-ceiling black-framed sliders pull back so travertine, oak and marble read as a single surface opening onto the garden.',
  facts:['Open-plan living, dining and kitchen','Full-height glazing to pool terrace','Travertine carried inside to out'],
  cam:t=>({s:1.18-0.06*t,x:5-10*t,y:0}),
  spots:[
   {k:'glass',x:27,y:40,name:'Black-framed sliding glass',text:'Slim minimal-frame sliders dissolve the corner of the room, so the garden and pool become part of the living space.'},
   {k:'oak',x:55,y:34,name:'Vertical oak slats',text:'Brushed oak battens screen the kitchen without closing it off, and echo the slatted cladding on the facade.'},
   {k:'marble',x:76,y:61,name:'White marble island',text:'A waterfall-edge island in veined white marble, matched by a full-height splashback set into oak joinery.'},
   {k:'linen',x:61,y:57,name:'Cream linen upholstery',text:'Soft cream textiles keep the palette to stone, oak and white, so the light does the decorating.'},
   {k:'trav',x:46,y:87,name:'Honed travertine floor',text:'Large-format travertine laid without a threshold change, running straight out onto the pool terrace.'}
  ]},
 {id:'pool',nav:'Horizon & Infinity Pool',img:'img/03-pool.jpg',alt:'Turquoise infinity pool beside a sunken fire-pit lounge with the villa behind and the sea on the horizon',
  floor:'Garden level',title:'Horizon and infinity pool',
  body:'The terrace steps down to a turquoise infinity edge that lines up with the sea. Beside it, a sunken lounge wraps a fire pit in built-in cream seating, sheltered by dry-stone walls and Mediterranean planting.',
  facts:['Infinity-edge pool aligned to the sea view','Sunken fire-pit lounge','Dry-stone walls and drought-tolerant planting'],
  cam:t=>({s:1.28-0.2*t,x:-2+3*t,y:3-4*t}),
  spots:[
   {k:'edge',x:88,y:70,name:'Infinity edge',text:'The water spills over a vanishing edge on the seaward side, so the pool surface appears to meet the horizon.'},
   {k:'lounge',x:62,y:82,name:'Sunken fire-pit lounge',text:'Built-in seating set below deck level around a linear fire pit, lined in local stone.'},
   {k:'clad',x:31,y:45,name:'Oak slat cladding',text:'Vertical oak panels break up the plastered volumes and warm the facade as the sun drops.'},
   {k:'roof',x:55,y:17,name:'Roof terrace balustrade',text:'Frameless glass at roof level keeps the silhouette clean and the panorama uninterrupted.'},
   {k:'sea',x:93,y:48,name:'Sea horizon',text:'The pool, terrace and main living rooms are oriented toward the coastline and the evening sun.'}
  ]},
 {id:'suite',nav:'Private Sanctuary',img:'img/04-suite.jpg',alt:'Master bedroom with oak-paneled wall, cream bedding, sea-view balcony and glass dressing room leading to a freestanding bath',
  floor:'First floor',title:'Private sanctuary',
  body:'The master suite sits behind a full-height oak wall. Beyond it, a glass-and-oak walk-in dressing room leads to a spa bathroom with a freestanding bath, and the bed faces a balcony over the sea.',
  facts:['Master bedroom with sea-view balcony','Walk-in glass and oak dressing room','En-suite spa bathroom'],
  cam:t=>({s:1.08+0.12*t,x:-3+6*t,y:0}),
  spots:[
   {k:'wall',x:55,y:27,name:'Oak-paneled bed wall',text:'Floor-to-ceiling oak veneer anchors the bed and hides the dressing room and bathroom behind it.'},
   {k:'dress',x:85,y:42,name:'Glass dressing room',text:'Smoked-glass wardrobe fronts with integrated warm lighting, framed in the same oak as the bed wall.'},
   {k:'bath',x:91,y:63,name:'Freestanding bath',text:'A sculptural stone-white tub set against travertine-toned walls in the spa bathroom.'},
   {k:'balc',x:22,y:46,name:'Sea-view balcony',text:'A full-width slider opens onto a glass-balustraded balcony looking across the coast.'},
   {k:'bed',x:50,y:63,name:'Cream linen bedding',text:'Layered linen in cream and sand keeps the room calm against the warm oak.'}
  ]},
 {id:'roof',nav:'Panoramic Sunset Deck',img:'img/05-roof.jpg',alt:'Roof terrace lounge under an oak pergola with cream sofas, glass balustrade and the Cyprus coastline at sunset',
  floor:'Roof terrace',title:'Panoramic sunset deck',
  body:'The flat roof becomes a third living level. An oak pergola shades a lounge of low cream sofas, framed by potted olives and a frameless glass balustrade that opens the whole coastline to the sunset.',
  facts:['Pergola-shaded roof lounge','Frameless glass balustrade','Uninterrupted coastal panorama'],
  cam:t=>({s:1.22-0.14*t,x:0,y:-8+10*t}),
  spots:[
   {k:'perg',x:32,y:14,name:'Oak pergola',text:'Slatted oak louvres cast moving shadow lines across the lounge through the day.'},
   {k:'bal',x:82,y:60,name:'Frameless glass balustrade',text:'Structural glass on a stone-capped parapet keeps the sightline open to the coast.'},
   {k:'coast',x:76,y:42,name:'Coastline view',text:'From roof level the view clears the surrounding treetops to the bay and the evening horizon.'},
   {k:'olive',x:6,y:56,name:'Potted olive trees',text:'Terracotta planters with olive and lavender bring the garden palette up to the roof.'},
   {k:'sofa',x:42,y:66,name:'Low outdoor lounge',text:'Weather-resistant cream upholstery on oak bases, arranged around a travertine table.'}
  ]}
];
const NAV=[...ZONES.map(z=>({id:z.id,label:z.nav})),{id:'inquire',label:'Start a Project'}];

function Emblem({size=28,className='',mono=false}){
  const g=mono?'currentColor':'#A68966';
  return html`<svg width=${size} height=${size} viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className=${'shrink-0 '+className}>
    <path d="M8 5.5v21" stroke=${g} strokeWidth="2.4"/>
    <path d="M12.5 5.5h4.5a10.5 10.5 0 0 1 0 21h-4.5" stroke="currentColor" strokeWidth="2.4"/>
    <path d="M12.5 11h4a5 5 0 0 1 0 10h-4" stroke=${g} strokeWidth="1.5" opacity=${mono?.75:1}/>
  </svg>`;
}

function Badge(){
  /* Flush to the physical bottom-right corner (covers the generator watermark); its content is padded
     clear of the iPhone home indicator / notch via safe-area insets. No backdrop-filter: it's opaque,
     and blur on 5 moving stages is costly on phones. */
  return html`<div aria-hidden="true" className="absolute right-0 bottom-0 flex items-center justify-end gap-3.5 pl-5
      pr-[calc(1rem+env(safe-area-inset-right))] sm:pr-[calc(1.5rem+env(safe-area-inset-right))] pb-[env(safe-area-inset-bottom)]
      h-[calc(48px+env(safe-area-inset-bottom))] md:h-[calc(max(54px,7.4dvh)+env(safe-area-inset-bottom))] md:w-[calc(max(230px,23.5vw)+env(safe-area-inset-right))]
      bg-[#9C805E]/[.97] border-t border-l border-[#C9AE8A]/60 rounded-tl-[3px] text-white shadow-[0_-8px_30px_-12px_rgba(26,25,23,.45)]">
    <${Emblem} size=${26} mono=${true}/>
    <span className="flex flex-col leading-none">
      <span className="font-sans font-bold uppercase tracking-[0.25em] text-white text-[13px] md:text-[15px]">ABH Group</span>
      <span className="font-sans font-bold uppercase tracking-[0.25em] text-white/85 text-[10px] md:text-[11px] mt-1.5">By Deviro</span>
    </span>
  </div>`;
}

function Spot({s,active,onPick}){
  return html`<button type="button" onClick=${()=>onPick(s.k)} aria-label=${s.name} aria-pressed=${active}
    className=${'spot absolute grid place-items-center w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full transition '+(active?'scale-110':'')}
    style=${{left:s.x+'%',top:s.y+'%'}}>
    <span className=${'block rounded-full border-2 border-alabaster shadow-lg transition-all '+(active?'w-5 h-5 bg-alabaster':'w-3.5 h-3.5 bg-oak')}></span>
  </button>`;
}

/* Responsive image: WebP 1344w/2688w (browser picks by screen size, pixel density and data-saver),
   JPG fallback for very old browsers. Fades in on load; dark fallback if a file fails. */
const IMG_SIZES='(max-aspect-ratio: 16/9) 178vh, 100vw';
function Img({base,alt,eager,onFail}){
  const [st,setSt]=useState('load');
  const ref=useRef(null);
  useEffect(()=>{const im=ref.current;if(im&&im.complete)setSt(im.naturalWidth>0?'ok':'err')},[]);
  useEffect(()=>{if(st==='err'&&onFail)onFail()},[st]);
  return html`<div className="absolute inset-0">
    ${st==='err'&&html`<div className="absolute inset-0 bg-gradient-to-br from-[#3b342c] via-[#241f1a] to-ink"></div>`}
    <picture>
      <source type="image/webp" srcSet=${`img/${base}-1344.webp 1344w, img/${base}-2688.webp 2688w`} sizes=${IMG_SIZES}/>
      <img ref=${ref} src=${`img/${base}.jpg`} alt=${alt} width="1920" height="1080" draggable="false" decoding="async"
        loading=${eager?'eager':'lazy'}
        onLoad=${()=>setSt('ok')} onError=${()=>setSt('err')}
        style=${{opacity:st==='ok'?1:0}}/>
    </picture>
  </div>`;
}

const Stage=memo(function Stage({z,i,refs,cur,setSpot}){
  const isHero=i===0;
  const [imgOk,setImgOk]=useState(true);
  const pick=k=>setSpot(p=>({...p,[z.id]:p[z.id]===k?null:k}));
  const det=z.spots&&z.spots.find(s=>s.k===cur);
  const base=z.img.replace(/^img\//,'').replace(/\.jpg$/,'');
  return html`<section id=${z.id} ref=${el=>{refs.sec[i]=el}} tabIndex="-1" aria-label=${z.nav} className="relative outline-none"
    style=${{height:isHero?'240vh':'300vh',marginTop:isHero?0:'-100vh',zIndex:i+1}}>
    <div ref=${el=>{refs.stick[i]=el}} className="sticky top-0 stage-h overflow-hidden bg-ink">
      <div ref=${el=>{refs.frame[i]=el}} className="absolute inset-0">
        <div className="cover">
          <div className="layer" ref=${el=>{refs.layer[i]=el}}>
            <${Img} base=${base} alt=${z.alt} eager=${i<2} onFail=${()=>setImgOk(false)}/>
            ${imgOk&&z.spots&&z.spots.map(s=>html`<${Spot} key=${s.k} s=${s} active=${cur===s.k} onPick=${pick}/>`)}
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ink/90 via-ink/55 md:from-ink/85 md:via-ink/25 to-transparent"></div>
      ${isHero&&html`<div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/50 to-transparent"></div>`}
      <div ref=${el=>{refs.badge[i]=el}} className="pointer-events-none absolute inset-0 z-[5]"><${Badge}/></div>
      <div ref=${el=>{refs.shade[i]=el}} className="pointer-events-none absolute inset-0 z-[6] bg-ink opacity-0"></div>

      ${isHero?html`
      <div ref=${el=>{refs.panel[i]=el}} className="pointer-events-none absolute z-[7] inset-x-0 bottom-0 safe-x pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-[calc(7rem+env(safe-area-inset-bottom))] text-alabaster">
        <p className="rise text-oak text-sm sm:text-base font-medium" style=${{animationDelay:'.1s'}}>Cyprus · Mediterranean coast</p>
        <h1 className="rise hero-title font-display font-medium leading-[.95] text-[clamp(56px,11vw,150px)] mt-2" style=${{animationDelay:'.25s'}}>Villa Elaia</h1>
        <p className="rise hide-short max-w-xl text-alabaster/80 text-[17px] mt-4" style=${{animationDelay:'.4s'}}>A modern Mediterranean villa in off-white plaster, warm oak and black-framed glass. Two floors and a panoramic roof terrace, composed around the light.</p>
        <dl className="rise tight-short mt-8 grid grid-cols-3 max-w-2xl border-t border-alabaster/25" style=${{animationDelay:'.55s'}}>
          ${[['450 m²','Plot'],['250 m²','Footprint'],['2 + Roof','Floors']].map(([v,l],n)=>html`
            <div key=${l} className=${'pt-4 '+(n?'pl-4 sm:pl-6 border-l border-alabaster/25':'')}>
              <dt className="text-alabaster/60 text-[13px]">${l}</dt>
              <dd className="font-display text-[clamp(26px,4vw,44px)] leading-none mt-1">${v}</dd>
            </div>`)}
        </dl>
        <p className="rise hide-short mt-10 text-[13px] text-alabaster/60 flex items-center gap-3" style=${{animationDelay:'.8s'}}>
          <span className="inline-block w-px h-8 bg-oak animate-pulse"></span>Scroll to walk through the villa</p>
      </div>`:html`
      <div ref=${el=>{refs.panel[i]=el}} className="zone-panel pointer-events-none absolute z-[7] inset-x-0 bottom-0 md:inset-y-0 md:right-auto md:w-[min(34rem,46vw)] flex flex-col justify-end md:justify-center safe-x pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pt-24 md:pb-[calc(3rem+env(safe-area-inset-bottom))] text-alabaster opacity-0">
        <div ref=${el=>{refs.pbody[i]=el}} className="pointer-events-auto">
          <p className="text-oak text-sm font-medium">${z.floor}</p>
          <h2 className="zone-title font-display font-medium text-[clamp(38px,5.2vw,64px)] leading-[1.02] mt-1">${z.title}</h2>
          <p className="hide-short text-alabaster/80 text-[15px] sm:text-[16.5px] mt-4 hidden sm:block">${z.body}</p>
          <ul className="hide-short mt-5 space-y-1.5 text-[14px] text-alabaster/85 hidden md:block">
            ${z.facts.map(f=>html`<li key=${f} className="flex gap-3 items-baseline"><span className="w-4 h-px bg-oak shrink-0 translate-y-[-3px]"></span>${f}</li>`)}
          </ul>
          <div className="chips tight-short mt-6 flex flex-wrap gap-2">
            ${z.spots.map(s=>html`<button key=${s.k} type="button" onClick=${()=>pick(s.k)} aria-pressed=${cur===s.k}
              className=${'min-h-[36px] px-3.5 rounded-full text-[13px] border transition '+(cur===s.k?'bg-alabaster text-ink border-alabaster':'border-alabaster/35 text-alabaster/90 hover:border-oak hover:text-alabaster')}>${s.name}</button>`)}
          </div>
          <div className="detail-slot mt-4 min-h-[88px]" aria-live="polite">
            ${det?html`<div key=${det.k} className="rise rounded-sm bg-alabaster/95 text-ink p-4 shadow-2xl max-w-md" style=${{animationDuration:'.5s'}}>
                <p className="font-display text-[22px] leading-tight">${det.name}</p>
                <p className="text-[14px] text-ink/75 mt-1">${det.text}</p></div>`
              :html`<p className="hint text-[13px] text-alabaster/55">Tap a marker on the image, or a label above, to inspect the material.</p>`}
          </div>
        </div>
      </div>`}
    </div>
  </section>`;
});

function SideNav({active,go,refs}){
  const light=active==='inquire';
  return html`<nav ref=${el=>{refs.nav=el}} aria-label="Walkthrough zones" className="hidden lg:block fixed right-[calc(1.5rem+env(safe-area-inset-right))] xl:right-[calc(2.5rem+env(safe-area-inset-right))] top-1/2 -translate-y-1/2 z-50">
    <div className=${'relative rounded-sm backdrop-blur-md px-5 py-5 text-alabaster transition-colors duration-500 '+(light?'bg-ink/90':'bg-ink/35')}>
      <div className="absolute left-[27px] top-7 bottom-7 w-px bg-alabaster/20"></div>
      <div ref=${el=>{refs.navFill=el}} className="absolute left-[27px] top-7 w-px bg-oak" style=${{height:0}}></div>
      <ol className="relative space-y-1">
        ${NAV.map(n=>{const on=n.id===active;return html`<li key=${n.id}>
          <button type="button" onClick=${()=>go(n.id)} aria-current=${on?'step':undefined}
            className="group flex items-center gap-4 min-h-[40px] text-left">
            <span className=${'block rounded-full transition-all duration-300 '+(on?'w-[11px] h-[11px] bg-oak ring-4 ring-oak/25 -ml-[2px]':'w-[7px] h-[7px] bg-alabaster/60 group-hover:bg-alabaster')}></span>
            <span className=${'text-[13px] transition-colors '+(on?'text-alabaster':'text-alabaster/60 group-hover:text-alabaster/90')}>${n.label}</span>
          </button></li>`})}
      </ol>
    </div>
  </nav>`;
}

/* ---------- Inquiry: validation, sanitising, mailto ---------- */
const MAIL='info.deviro@gmail.com';
const TYPES=['Interactive Property Showcase','Custom Web Application','Architectural Visualization','Full Digital Partnership'];
const LIM={name:80,company:100,email:254,details:1500};
const EMAIL_RE=/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;
// Remove tags, invisible direction/zero-width characters; everything is rendered as text anyway.
const strip=v=>String(v==null?'':v).normalize('NFC').replace(/<(script|style)\b[^>]*>[\s\S]*?(<\/\1\s*>|$)/gi,'').replace(/<\/?[A-Za-z!?][^>]*>?/g,'').replace(/[​-‏‪-‮⁦-⁩﻿]/g,'');
const line=(v,max)=>strip(v).replace(/[\u0000-\u001F\u007F]+/g,' ').replace(/\s+/g,' ').trim().slice(0,max);
const block=(v,max)=>strip(v).replace(/\r\n?/g,'\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim().slice(0,max);

function validate(raw){
  const d={name:line(raw.name,LIM.name),company:line(raw.company,LIM.company),email:line(raw.email,LIM.email),
    type:TYPES.includes(raw.type)?raw.type:'',details:block(raw.details,LIM.details)};
  const e={};
  if(d.name.length<2||!/\p{L}/u.test(d.name))e.name='Please enter your full name.';
  const local=d.email.split('@')[0]||'';
  if(!EMAIL_RE.test(d.email)||local.length>64)e.email='Please enter a valid email address, like name@studio.com.';
  if(!d.type)e.type='Please choose a project type.';
  if(d.details.length<10)e.details='Tell us a little about the project (at least 10 characters).';
  return {d,e};
}
const summaryFor=d=>`Hello ABH Group & Deviro,\n\nI'd like to discuss a project.\n\nFull name: ${d.name}\nCompany / studio: ${d.company||'-'}\nEmail: ${d.email}\nProject type: ${d.type}\n\nProject details:\n${d.details}\n\nSent from the Villa Elaia showcase.`;
const subjectFor=d=>`New project inquiry: ${d.type} (${d.company||d.name})`;
const mailtoFor=d=>`mailto:${MAIL}?subject=${encodeURIComponent(subjectFor(d))}&body=${encodeURIComponent(summaryFor(d))}`;

function legacyCopy(text){
  const ta=document.createElement('textarea');
  ta.value=text;ta.setAttribute('readonly','');ta.setAttribute('aria-hidden','true');
  ta.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none';
  document.body.appendChild(ta);ta.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(_){ok=false}
  ta.remove();return ok;
}
function useCopy(){
  const [state,setState]=useState('');
  const timer=useRef(0);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  const copy=async(text,key)=>{
    let ok=false;
    const pol=document.permissionsPolicy||document.featurePolicy;
    const allowed=!pol||!pol.allowsFeature||pol.allowsFeature('clipboard-write');
    try{if(allowed&&navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);ok=true}}catch(_){ok=false}
    if(!ok)ok=legacyCopy(text);
    setState(ok?key:'fail:'+key);
    clearTimeout(timer.current);timer.current=setTimeout(()=>setState(''),ok?2400:6000);
  };
  return [state,copy];
}

function Field({id,label,error,hint,children}){
  return html`<div>
    <label htmlFor=${id} className="block text-[13px] text-[var(--mute)]">${label}</label>
    ${children}
    ${error?html`<p id=${id+'-err'} className="text-[13px] text-[var(--err)] mt-1.5">${error}</p>`:hint?html`<p id=${id+'-hint'} className="text-[12px] text-[var(--mute)] mt-1.5">${hint}</p>`:null}
  </div>`;
}

/* ================== FORM SENDING SERVICE ==================
   Paste your key below to turn on direct sending to info.deviro@gmail.com.

   Option A, Web3Forms (default):
     1. Go to https://web3forms.com, enter info.deviro@gmail.com and copy the Access Key it emails you.
     2. Replace YOUR_WEB3FORMS_ACCESS_KEY below with it. (This key is designed to be public in page code.)
   Option B, Formspree:
     1. Create a form at https://formspree.io and copy its endpoint, e.g. https://formspree.io/f/abcdwxyz
     2. Set provider:'formspree' and endpoint to that URL (accessKey is ignored).
     3. In the Content-Security-Policy <meta> at the top, replace https://api.web3forms.com
        with https://formspree.io in BOTH connect-src and form-action.
   Until a real key is set, the form falls back to email-app / copy options and never fakes success.
   =========================================================== */
const FORM_SERVICE={
  provider:'web3forms',                          // 'web3forms' or 'formspree'
  endpoint:'https://api.web3forms.com/submit',   // Formspree: 'https://formspree.io/f/YOUR_FORM_ID'
  accessKey:'YOUR_WEB3FORMS_ACCESS_KEY',         // <-- paste your Web3Forms access key here
  timeoutMs:15000
};
const serviceReady=()=>FORM_SERVICE.provider==='formspree'
  ?/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(FORM_SERVICE.endpoint)&&!/YOUR_/.test(FORM_SERVICE.endpoint)
  :/^[0-9a-f-]{30,}$/i.test(FORM_SERVICE.accessKey);

const FAIL_TEXT={
  'not-configured':"Direct sending isn't switched on for this page yet.",
  offline:'You appear to be offline.',
  timeout:'The sending service took too long to respond.',
  network:"We couldn't reach the sending service.",
  rejected:"The sending service didn't accept the message.",
  cooldown:'Please wait a few seconds before sending again.'
};

async function deliver(d){
  if(!serviceReady())throw new Error('not-configured');
  if(navigator.onLine===false)throw new Error('offline');
  const fields={name:d.name,email:d.email,company:d.company||'-',project_type:d.type,message:summaryFor(d)};
  const payload=FORM_SERVICE.provider==='formspree'
    ?{...fields,_subject:subjectFor(d),_replyto:d.email}
    :{access_key:FORM_SERVICE.accessKey,subject:subjectFor(d),from_name:'Villa Elaia showcase',replyto:d.email,...fields};
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),FORM_SERVICE.timeoutMs);
  let res;
  try{
    res=await fetch(FORM_SERVICE.endpoint,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
      headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:ctrl.signal});
  }catch(err){throw new Error(err&&err.name==='AbortError'?'timeout':'network')}
  finally{clearTimeout(timer)}
  let json=null;
  try{json=await res.json()}catch(_){json=null}
  const ok=FORM_SERVICE.provider==='formspree'?res.ok&&!(json&&json.errors):res.ok&&!!json&&json.success===true;
  if(!ok)throw new Error('rejected');
}

function Privacy(){
  return html`<p className="flex gap-2.5 items-start text-[12.5px] leading-relaxed text-[var(--mute)] border-t border-[var(--line)] pt-4 mt-6">
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" className="shrink-0 mt-[3px]"><rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.4"/></svg>
    <span>Privacy: your inquiry is sent over an encrypted connection through our form-delivery service (${FORM_SERVICE.provider==='formspree'?'Formspree':'Web3Forms'}) straight to ${MAIL}, and is used only to reply to you. This page sets no cookies, runs no tracking or analytics, and doesn't save your details: they're cleared when you start over or close the page.</span>
  </p>`;
}

function Spinner(){
  return html`<svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".3" strokeWidth="3"/><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>`;
}

function Inquiry(){
  const [status,setStatus]=useState('idle');   // idle | sending | sent | failed
  const [reason,setReason]=useState('');
  const [sent,setSent]=useState(null);
  const [draft,setDraft]=useState({type:TYPES[0]});
  const [errs,setErrs]=useState({});
  const [len,setLen]=useState(0);
  const [formKey,setFormKey]=useState(0);
  const [cs,copy]=useCopy();
  const cardRef=useRef(null);
  const headRef=useRef(null);
  const moved=useRef(false);
  const busy=useRef(false);
  const lastSend=useRef(0);
  const alive=useRef(true);
  useEffect(()=>()=>{alive.current=false},[]);
  const done=status==='sent'||status==='failed';
  useEffect(()=>{
    if(!moved.current){moved.current=true;return}
    if(status==='sending')return;
    const card=cardRef.current;if(!card)return;
    const r=card.getBoundingClientRect();
    if(r.top<80||r.top>window.innerHeight*0.6)card.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'});
    const target=done?headRef.current:document.getElementById('f-name');
    if(target)try{target.focus({preventScroll:true})}catch(_){}
  },[status,formKey]);

  const send=async d=>{
    if(busy.current)return;
    if(Date.now()-lastSend.current<8000){setReason('cooldown');setStatus('failed');return}
    busy.current=true;setStatus('sending');setReason('');
    try{await deliver(d);lastSend.current=Date.now();if(alive.current)setStatus('sent')}
    catch(err){if(alive.current){setReason(FAIL_TEXT[err&&err.message]?err.message:'network');setStatus('failed')}}
    finally{busy.current=false}
  };
  const submit=e=>{
    e.preventDefault();
    if(busy.current)return;
    const fd=new FormData(e.currentTarget);
    const {d,e:er}=validate({name:fd.get('name'),company:fd.get('company'),email:fd.get('email'),type:fd.get('type'),details:fd.get('details')});
    setErrs(er);
    const first=['name','email','type','details'].find(k=>er[k]);
    if(first){const el=document.getElementById('f-'+first);if(el)el.focus();return}
    setDraft(d);setSent(d);
    if(fd.get('botcheck')){setStatus('sent');return}   // honeypot: bots get a quiet no-op
    send(d);
  };
  const openMail=()=>{if(!sent)return;try{const a=document.createElement('a');a.href=mailtoFor(sent);a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove()}catch(_){}};
  const edit=()=>{setStatus('idle');setReason('');setErrs({});setLen(draft.details?draft.details.length:0);setFormKey(k=>k+1)};
  const reset=()=>{setStatus('idle');setReason('');setSent(null);setDraft({type:TYPES[0]});setErrs({});setLen(0);setFormKey(k=>k+1)};
  const clearErr=k=>{if(errs[k])setErrs(p=>{const n={...p};delete n[k];return n})};

  const field='w-full bg-transparent border-0 border-b border-[var(--line)] focus:border-oak outline-none py-2.5 text-[16px] text-[var(--ink)] placeholder:text-[var(--mute)] placeholder:opacity-70 disabled:opacity-60';
  const bad=k=>errs[k]?' !border-[var(--err)]':'';
  const aria=(k,hint)=>({'aria-invalid':errs[k]?'true':undefined,'aria-describedby':errs[k]?'f-'+k+'-err':hint?'f-'+k+'-hint':undefined});
  const btnSolid='inline-flex items-center justify-center gap-2 min-h-[44px] px-6 bg-[var(--ink)] text-[var(--bg)] text-[14px] hover:bg-oak hover:text-white transition';
  const btnLine='inline-flex items-center justify-center min-h-[44px] px-6 border border-[var(--line)] text-[14px] hover:border-oak transition';
  const sending=status==='sending';
  const longMail=sent&&mailtoFor(sent).length>1800;
  const copyLabel=cs==='msg'?'Copied':cs==='fail:msg'?'Copy blocked: select the text above':'Copy message';

  return html`<section id="inquire" tabIndex="-1" aria-label="Start a project" className="relative bg-[var(--bg)] text-[var(--ink)] outline-none pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]" style=${{marginTop:'-100vh',zIndex:10}}>
    <div className="max-w-[1240px] mx-auto px-5 sm:px-10 lg:pr-72 py-24 sm:py-28 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-14 lg:gap-20 min-h-[100svh] content-center">
      <div>
        <p className="text-oak text-[12px] font-bold uppercase tracking-[0.25em]">ABH Group × Deviro</p>
        <h2 className="font-display font-medium text-[clamp(40px,5.2vw,64px)] leading-[1.02] mt-3">Want a digital showcase like this for your next development?</h2>
        <p className="text-[var(--mute)] text-[17px] mt-5 max-w-md">ABH Group and Deviro design and build bespoke interactive web experiences, architectural walkthroughs and custom software for forward-thinking developers, architects and brands. Villa Elaia is one example of what we make.</p>
        <ul className="mt-8 max-w-md border-t border-[var(--line)]">
          ${[['Interactive property showcases','Scroll-driven walkthroughs like this one'],['Architectural visualization','3D and photoreal renders of unbuilt projects'],['Custom web applications','Sales tools, portals and configurators'],['Full digital partnership','Brand, site and software under one team']].map(([t,d])=>html`
            <li key=${t} className="flex gap-4 items-baseline py-3 border-b border-[var(--line)]">
              <span className="w-4 h-px bg-oak shrink-0 translate-y-[-4px]"></span>
              <span><span className="font-medium">${t}</span><span className="block text-[14px] text-[var(--mute)]">${d}</span></span></li>`)}
        </ul>
        <div className="mt-9">
          <p className="text-[13px] text-[var(--mute)]">Email us directly</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href=${'mailto:'+MAIL} rel="noopener noreferrer" className="font-display text-[clamp(26px,3.2vw,36px)] leading-none underline decoration-oak decoration-1 underline-offset-[6px] hover:text-oak transition break-all">${MAIL}</a>
            <button type="button" onClick=${()=>copy(MAIL,'mail')} className=${btnLine} aria-live="polite">
              ${cs==='mail'?'Copied':cs==='fail:mail'?'Copy blocked: select the address':'Copy email'}</button>
          </div>
        </div>
      </div>
      <div ref=${cardRef} className="scroll-mt-24 bg-[var(--card)] border border-[var(--line)] p-6 sm:p-9 self-center shadow-[0_30px_80px_-40px_rgba(26,25,23,.35)]">
        ${status==='sent'&&sent?html`<div key="ok" className="rise" role="status">
          <span className="inline-grid place-items-center w-11 h-11 rounded-full bg-oak text-white" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          <p ref=${headRef} tabIndex="-1" className="font-display text-[30px] leading-tight outline-none mt-4">Thank you, ${sent.name.split(' ')[0]}. Your inquiry is on its way.</p>
          <p className="text-[var(--mute)] mt-3 text-[15px]">It was sent to ${MAIL}. The ABH Group and Deviro team will reply to <span className="text-[var(--ink)] font-medium break-all">${sent.email}</span>.</p>
          <details className="mt-5 group">
            <summary className="cursor-pointer text-[14px] min-h-[44px] flex items-center hover:text-oak">View your message</summary>
            <pre tabIndex="0" aria-label="Your message" className="mt-2 p-4 bg-[var(--bg)] border border-[var(--line)] text-[13px] whitespace-pre-wrap break-words font-sans max-h-64 overflow-auto">${summaryFor(sent)}</pre>
          </details>
          <div className="flex flex-wrap gap-3 mt-5">
            <button type="button" onClick=${reset} className=${btnLine}>Send another inquiry</button>
          </div>
          <${Privacy}/></div>`
        :status==='failed'&&sent?html`<div key="fail" className="rise" role="alert">
          <p ref=${headRef} tabIndex="-1" className="font-display text-[30px] leading-tight outline-none">Your message wasn't sent.</p>
          <p className="text-[var(--err)] mt-3 text-[15px]">${FAIL_TEXT[reason]||FAIL_TEXT.network}</p>
          <p className="text-[var(--mute)] mt-2 text-[15px]">Nothing is lost. ${reason==='not-configured'?'Send it':'Try again, or send it'} from your own email app to ${MAIL} instead:</p>
          <pre tabIndex="0" aria-label="Your message" className="mt-5 p-4 bg-[var(--bg)] border border-[var(--line)] text-[13px] whitespace-pre-wrap break-words font-sans max-h-56 overflow-auto select-all">${summaryFor(sent)}</pre>
          ${longMail&&html`<p className="text-[12.5px] text-[var(--mute)] mt-2">Long message: some email apps shorten it. If yours does, use Copy message and paste it in.</p>`}
          <div className="flex flex-wrap gap-3 mt-5">
            ${reason!=='not-configured'&&html`<button type="button" onClick=${()=>send(sent)} className=${btnSolid}>Try again</button>`}
            <a href=${mailtoFor(sent)} target="_blank" rel="noopener noreferrer" onClick=${e=>{e.preventDefault();openMail()}} className=${reason==='not-configured'?btnSolid:btnLine}>Open in email app</a>
            <button type="button" onClick=${()=>copy(summaryFor(sent),'msg')} className=${btnLine} aria-live="polite">${copyLabel}</button>
            <button type="button" onClick=${edit} className=${btnLine}>Edit</button>
          </div>
          <p className="text-[13px] text-[var(--mute)] mt-4">Or paste the message into a new email to <span className="text-[var(--ink)] font-medium select-all">${MAIL}</span>.</p>
          <${Privacy}/></div>`
        :html`<form key=${formKey} onSubmit=${submit} noValidate autoComplete="on" aria-busy=${sending} className="space-y-5">
          <p className="font-display text-[28px] leading-tight">Start a project</p>
          <fieldset disabled=${sending} className="space-y-5 border-0 p-0 m-0 min-w-0">
            <legend className="sr-only">Project inquiry</legend>
            <${Field} id="f-name" label="Full name" error=${errs.name}>
              <input id="f-name" name="name" required maxLength=${LIM.name} autoComplete="name" defaultValue=${draft.name||''} onInput=${()=>clearErr('name')} className=${field+bad('name')} ...${aria('name')}/>
            <//>
            <${Field} id="f-company" label="Company / studio (optional)">
              <input id="f-company" name="company" maxLength=${LIM.company} autoComplete="organization" defaultValue=${draft.company||''} className=${field}/>
            <//>
            <${Field} id="f-email" label="Email" error=${errs.email}>
              <input id="f-email" name="email" type="email" inputMode="email" required maxLength=${LIM.email} autoComplete="email" spellCheck="false" autoCapitalize="off" defaultValue=${draft.email||''} onInput=${()=>clearErr('email')} className=${field+bad('email')} ...${aria('email')}/>
            <//>
            <${Field} id="f-type" label="Project type" error=${errs.type}>
              <select id="f-type" name="type" required defaultValue=${draft.type||TYPES[0]} onChange=${()=>clearErr('type')} className=${field+' cursor-pointer'+bad('type')} ...${aria('type')}>
                ${TYPES.map(t=>html`<option key=${t} value=${t}>${t}</option>`)}
              </select>
            <//>
            <${Field} id="f-details" label="Project details" error=${errs.details} hint=${len+' / '+LIM.details}>
              <textarea id="f-details" name="details" rows="4" required maxLength=${LIM.details} placeholder="Location, scale, timeline and what you'd like to build" defaultValue=${draft.details||''} onInput=${e=>{setLen(e.currentTarget.value.length);clearErr('details')}} className=${field+' resize-none'+bad('details')} ...${aria('details',true)}></textarea>
            <//>
            <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <label htmlFor="f-botcheck">Leave this empty</label>
              <input id="f-botcheck" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off"/>
            </div>
            <button type="submit" className="w-full min-h-[52px] inline-flex items-center justify-center gap-3 bg-[var(--ink)] text-[var(--bg)] text-[13px] font-bold uppercase tracking-[0.25em] hover:bg-oak hover:text-white transition mt-2 disabled:opacity-80 disabled:cursor-wait">
              ${sending?html`<span className="inline-flex items-center gap-3"><${Spinner}/><span>Sending…</span></span>`:'Send inquiry'}
            </button>
          </fieldset>
          <p className="text-[13px] text-[var(--mute)]" aria-live="polite">${sending?'Sending your inquiry securely…':'Sent directly to '+MAIL+'.'}</p>
          <${Privacy}/>
        </form>`}
      </div>
    </div>
    <footer className="bg-ink text-white pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-10 lg:pr-72 py-12 grid gap-10 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-start">
        <div>
          <p className="font-display text-[30px] leading-none">Villa Elaia</p>
          <p className="text-[13px] text-white/60 mt-3 max-w-xs">Cyprus · 450 m² plot · 250 m² footprint · 2 floors + roof terrace</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-oak">Developer</p>
          <p className="mt-3 font-bold uppercase tracking-[0.25em] text-[17px]">ABH Group</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-oak">Digital experience</p>
          <p className="mt-3 flex items-center gap-3 font-bold uppercase tracking-[0.25em] text-[17px]"><${Emblem} size=${24} mono=${true}/>Deviro</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-10 lg:pr-72 py-5 flex flex-wrap gap-x-8 gap-y-2 justify-between text-[13px] text-white/55">
          <span>Developed by ABH Group · Digital experience by Deviro</span>
          <span>Concept visualisations. Finishes, landscaping and views are indicative.</span>
        </div>
      </div>
    </footer>
  </section>`;
}

/* ---------- App: scroll engine ---------- */
function App(){
  const refs=useRef({sec:[],stick:[],frame:[],layer:[],shade:[],panel:[],pbody:[],badge:[],bar:null,navFill:null,nav:null,header:null,pill:null}).current;
  const [active,setActive]=useState('arrival');
  const [spot,setSpot]=useState({});
  const last=useRef('arrival');
  const IDS=NAV.map(n=>n.id);

  /* Instant or smooth scroll to a zone; deep links like .../villa-elaia/#pool land with the zone fully in view */
  const jump=useCallback((id,smooth)=>{
    const el=document.getElementById(id);if(!el)return false;
    const i=ZONES.findIndex(z=>z.id===id);
    const top=Math.max(0,el.getBoundingClientRect().top+window.scrollY+(i>0?window.innerHeight*0.15:0));
    const root=document.documentElement;
    if(smooth&&!reduce){window.scrollTo({top,behavior:'smooth'})}
    else{const prev=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,top);root.style.scrollBehavior=prev}
    return true;
  },[]);
  const setHash=id=>{
    try{
      const want=id==='arrival'?'':'#'+id;
      if(location.hash!==want)history.replaceState(history.state,'',want||(location.pathname+location.search));
    }catch(_){}
  };

  useEffect(()=>{
    let raf=0;
    const setInert=(el,v)=>{if(el&&el.inert!==v)el.inert=v};
    const near=[];
    const frame=()=>{
      raf=0;
      const vw=window.innerWidth||document.documentElement.clientWidth||1;
      const vh=window.innerHeight||document.documentElement.clientHeight||1;
      near.length=0;
      /* pass 1: writes only (transforms, opacity, inert) */
      for(let i=0;i<ZONES.length;i++){
        const z=ZONES[i],sec=refs.sec[i],st=refs.stick[i],layer=refs.layer[i],fr=refs.frame[i],sh=refs.shade[i],p=refs.panel[i],pb=refs.pbody[i],bd=refs.badge[i];
        if(!sec||!st||!layer||!fr||!sh)continue;
        const r=sec.getBoundingClientRect();
        const hero=i===0;
        const inRange=r.bottom>-vh*0.5&&r.top<vh*1.5;
        /* far-away stages: stop painting them and release GPU memory (matters on phones) */
        if(st.style.visibility!==(inRange?'':'hidden'))st.style.visibility=inRange?'':'hidden';
        if(layer.style.willChange!==(inRange&&!reduce?'transform':'auto'))layer.style.willChange=inRange&&!reduce?'transform':'auto';
        if(!inRange||r.bottom<-10||r.top>vh+10){setInert(p,true);if(!hero)setInert(layer,true);continue}
        const H=Math.max(r.height,vh+1);
        const t=hero?clamp(-r.top/(H-vh)):clamp((vh-r.top)/H);
        const enter=hero?1:clamp((vh-r.top)/vh);
        const exit=clamp((2*vh-r.bottom)/vh);
        const ex=1-enter;
        if(!reduce){
          const m=z.cam(t);
          layer.style.transform=`translate3d(${m.x.toFixed(3)}%,${(m.y-ex*5).toFixed(3)}%,0) scale(${(m.s+ex*0.15).toFixed(4)})`;
          const fs=`scale(${(1-exit*0.06).toFixed(4)})`;
          fr.style.transform=fs;
          if(bd)bd.style.transform=fs;
        }
        sh.style.opacity=(exit*0.6).toFixed(3);
        let off=false;
        if(p){
          const o=hero?clamp(1-clamp(-r.top/vh)*1.6):clamp((enter-0.55)/0.35)*(1-clamp(exit*1.8));
          p.style.opacity=reduce&&!hero?(o>0.2?'1':'0'):o.toFixed(3);
          p.style.transform=reduce?'':`translateY(${((1-o)*(hero?-40:28)).toFixed(1)}px)`;
          off=o<0.2;
          if(pb)pb.style.pointerEvents=off?'none':'';
          setInert(p,off);
          if(!hero)setInert(layer,off);
        }
        if(!hero&&!off)near.push(i);
      }
      /* pass 2: one layout read, then hide any pin that sits under the text panel, header, nav,
         progress pill, badge or screen edge, or crowds another pin (keeps every visible pin tappable) */
      if(near.length){
        const box=el=>{if(!el)return null;const q=el.getBoundingClientRect();return q.width&&q.height?q:null};
        const hb=box(refs.header);const top=hb?hb.bottom:64;
        const common=[box(refs.nav),refs.pill&&getComputedStyle(refs.pill).opacity!=='0'?box(refs.pill):null].filter(Boolean);
        const writes=[];
        for(const i of near){
          const obs=common.concat([box(refs.pbody[i]),box(refs.badge[i]&&refs.badge[i].firstElementChild)].filter(Boolean));
          const kept=[];
          for(const pin of refs.layer[i].querySelectorAll('.spot')){
            const q=pin.getBoundingClientRect();const cx=q.left+q.width/2,cy=q.top+q.height/2;
            let ok=cx>24&&cx<vw-24&&cy>top+20&&cy<vh-24;
            if(ok)ok=!obs.some(o=>cx>o.left-26&&cx<o.right+26&&cy>o.top-26&&cy<o.bottom+26);
            if(ok)ok=!kept.some(k=>Math.hypot(k[0]-cx,k[1]-cy)<48);
            if(ok)kept.push([cx,cy]);
            writes.push([pin,ok]);
          }
        }
        for(const [pin,ok] of writes){const v=ok?'':'hidden';if(pin.style.visibility!==v)pin.style.visibility=v}
      }
      let a='arrival';
      for(const n of NAV){const el=document.getElementById(n.id);if(el&&el.getBoundingClientRect().top<=vh*0.45)a=n.id}
      const max=document.documentElement.scrollHeight-vh;
      const pr=max>0?clamp(window.scrollY/max):0;
      if(refs.bar)refs.bar.style.transform=`scaleX(${pr.toFixed(4)})`;
      if(refs.navFill)refs.navFill.style.height=`calc((100% - 56px) * ${pr.toFixed(4)})`;
      if(a!==last.current){last.current=a;setActive(a)}
    };
    const req=()=>{if(!raf)raf=requestAnimationFrame(frame)};
    refs.req=req;
    /* re-check pin placement when a panel changes size (detail card opens, fonts load, rotation) */
    const ro=window.ResizeObserver?new ResizeObserver(req):null;
    if(ro)refs.pbody.forEach(el=>{if(el)ro.observe(el)});
    const onKey=e=>{if(e.key==='Escape')setSpot(p=>Object.values(p).some(Boolean)?{}:p)};
    const fromHash=smooth=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(_){h=''}if(IDS.includes(h))jump(h,smooth)};
    const onHash=()=>fromHash(true);
    window.addEventListener('scroll',req,{passive:true});
    window.addEventListener('resize',req,{passive:true});
    window.addEventListener('orientationchange',req);
    window.addEventListener('load',req);
    window.addEventListener('keydown',onKey);
    window.addEventListener('hashchange',onHash);
    if(window.visualViewport)visualViewport.addEventListener('resize',req,{passive:true});
    fromHash(false);
    frame();
    const settle=setTimeout(()=>{if(location.hash)fromHash(false);req()},350);
    return()=>{
      clearTimeout(settle);if(ro)ro.disconnect();refs.req=null;
      window.removeEventListener('scroll',req);window.removeEventListener('resize',req);
      window.removeEventListener('orientationchange',req);window.removeEventListener('load',req);
      window.removeEventListener('keydown',onKey);window.removeEventListener('hashchange',onHash);
      if(window.visualViewport)visualViewport.removeEventListener('resize',req);
      cancelAnimationFrame(raf);
    };
  },[]);

  useEffect(()=>{if(refs.req)refs.req()},[spot]);

  const go=useCallback(id=>{
    if(!jump(id,true))return;
    setHash(id);
    const el=document.getElementById(id);
    try{el.focus({preventScroll:true})}catch(_){}
  },[]);

  const onDark=active!=='inquire';
  const cur=NAV.find(n=>n.id===active)||NAV[0];
  return html`<div>
    <button type="button" onClick=${()=>go('inquire')} className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:bg-alabaster focus:text-ink focus:text-[14px]">Skip to Start a Project</button>
    <div className="fixed top-[env(safe-area-inset-top)] inset-x-0 h-[2px] z-[60] pointer-events-none" aria-hidden="true"><div ref=${el=>{refs.bar=el}} className="h-full bg-oak origin-left" style=${{transform:'scaleX(0)'}}></div></div>
    <header ref=${el=>{refs.header=el}} className=${'fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-500 '+(onDark?'text-alabaster':'hdr-solid text-[var(--ink)] backdrop-blur-md border-b border-[var(--line)]')}>
      <div className="safe-x flex items-center justify-between gap-4 h-16 sm:h-20">
        <button type="button" onClick=${()=>go('arrival')} className="flex flex-col items-start text-left leading-none" aria-label="Villa Elaia, an ABH Group development. Back to top">
          <span className=${'font-display text-[24px] sm:text-[27px] '+(onDark?'text-white':'')}>Villa Elaia</span>
          <span className=${'mt-1.5 font-bold uppercase tracking-[0.25em] text-[10px] sm:text-[11px] '+(onDark?'text-white/90':'text-oak')}>An ABH Group development</span>
        </button>
        <button type="button" onClick=${()=>go('inquire')} className=${'shrink-0 min-h-[44px] px-5 text-[14px] border transition '+(onDark?'border-alabaster/50 hover:bg-alabaster hover:text-ink':'border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]')}>Start a Project</button>
      </div>
    </header>
    <${SideNav} active=${active} go=${go} refs=${refs}/>
    <div ref=${el=>{refs.pill=el}} aria-hidden="true" className=${'progress-pill lg:hidden fixed left-[calc(1rem+env(safe-area-inset-left))] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 max-w-[calc(100vw-11rem)] truncate rounded-full px-4 py-2 text-[13px] backdrop-blur-md transition-opacity '+(onDark?'bg-ink/55 text-alabaster':'opacity-0 pointer-events-none')}>
      <span className="text-oak mr-2">${NAV.indexOf(cur)+1} / ${NAV.length}</span>${cur.label}
    </div>
    <main>
      ${ZONES.map((z,i)=>html`<${Stage} key=${z.id} z=${z} i=${i} refs=${refs} cur=${spot[z.id]||null} setSpot=${setSpot}/>`)}
      <${Inquiry}/>
    </main>
  </div>`;
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
}
