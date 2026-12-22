const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const on=(els,fn)=>els.forEach((el,i)=>el.addEventListener('click',e=>{e.preventDefault();fn(el,i)}));
const pick=(list,el)=>list.forEach(x=>x.classList.toggle('active',x===el));
const body=document.body,stage=$('.showroom-image'),img=$('img',stage),modal=$('.product-modal');
const toast=body.appendChild(Object.assign(document.createElement('div'),{className:'toast'}));
toast.setAttribute('role','status');
let timer;const say=t=>{toast.textContent=t;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2200)};

/* Panels: only one drawer or modal open at a time */
const panels=['.ai-panel','.cart-panel','.studio-panel','.product-modal'].map(s=>$(s));
const close=()=>panels.forEach(p=>p.classList.remove('open'));
const open=s=>{close();$(s).classList.add('open')};
on($$('.ai-toggle'),()=>open('.ai-panel'));
on($$('.studio-toggle'),()=>open('.studio-panel'));
on($$('.cart'),()=>open('.cart-panel'));
on($$('.ai-close,.cart-close,.studio-close,.close-modal'),close);
modal.addEventListener('click',e=>{if(e.target===modal)close()});

/* Views */
const views=['home','rooms','products','design','about'],links=$$('.nav-menu a');
const view=i=>{close();body.dataset.view=views[i];pick(links,links[i]);if(views[i]==='design')open('.studio-panel')};
on(links,(_,i)=>view(i));on($$('.logo'),()=>view(0));on($$('.hero .primary-btn,.modal-actions .secondary-btn'),()=>view(2));
on($$('.hero .secondary-btn'),()=>{let i=0;view(1);const t=setInterval(()=>{room(++i%5);if(i===5)clearInterval(t)},2500)});

/* Rooms: add assets/showroom-<name>.png for each room */
const rooms=$$('.room-btn'),names=['living','bedroom','dining','office','outdoor'];
const spots=Array(5).fill([51,39,67,63,75,27]);
function room(i){pick(rooms,rooms[i]);$('#activeRoom').textContent=$('span',rooms[i]).textContent;
 img.style.opacity=0;setTimeout(()=>{const n=new Image(),src=`assets/showroom-${names[i]}.png`;
 n.onload=()=>{img.src=src;img.style.opacity=1};n.onerror=()=>{img.style.opacity=1;say('Add '+src+' to see this room')};n.src=src},400);
 $$('.hotspot').forEach((h,k)=>{h.style.setProperty('--x',spots[i][k*2]+'%');h.style.setProperty('--y',spots[i][k*2+1]+'%')})}
on(rooms,(_,i)=>room(i));

/* Hotspots open the product details. All three show the chair until you add product data. */
$$('.hotspot').forEach((h,i)=>h.setAttribute('aria-label','View product '+(i+1)));
on($$('.hotspot'),()=>open('.product-modal'));

/* Cart */
const items=$('.cart-items'),template=$('.cart-item').cloneNode(true);
const money=n=>'$'+n.toLocaleString('en-US');
function total(){let sum=0,count=0;$$('.cart-item',items).forEach(c=>{const q=+$('.quantity span',c).textContent;count+=q;sum+=q*+$('h5',c).textContent.replace(/\D/g,'')});
 $('.cart span').textContent=count;$$('.summary-row h4')[0].textContent=$('.total h3').textContent=money(sum)}
items.addEventListener('click',e=>{const b=e.target.closest('.quantity button');if(!b)return;const s=$('span',b.parentNode),q=+s.textContent+(b.textContent.trim()==='+'?1:-1);if(q<1)b.closest('.cart-item').remove();else s.textContent=q;total()});
on($$('.product-actions .primary-btn,.modal-actions .primary-btn'),()=>{let c=$$('.cart-item',items).find(c=>$('h4',c).textContent.trim()==='Aura Lounge Chair');
 if(c){const s=$('.quantity span',c);s.textContent=+s.textContent+1}else{c=template.cloneNode(true);$('h4',c).textContent='Aura Lounge Chair';$('img',c).src='assets/chair.png';$('img',c).alt='Aura Lounge Chair';items.append(c)}
 total();open('.cart-panel')});
total();
on($$('.checkout-btn'),()=>say('Checkout is not connected yet'));
on($$('.quote-btn'),()=>say('Quote requests are not connected yet'));
on($$('.product-actions .icon-btn,.nav-right .icon-btn:nth-child(2)'),b=>say(b.classList.toggle('liked')?'Saved to favourites':'Removed from favourites'));
on($$('.nav-right .icon-btn:first-child'),()=>{open('.ai-panel');setTimeout(()=>$('.ai-chat input').focus(),100)});

/* Keyboard access for colour swatches */
$$('.color,.wall').forEach(s=>{s.tabIndex=0;s.role='button';s.ariaLabel=s.dataset.color||s.classList[1];s.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();s.click()}}});
on($$('.color'),c=>{pick($$('.color'),c);say(c.classList[1]+' selected')});

/* Design studio */
on($$('.wall'),w=>{pick($$('.wall'),w);body.style.setProperty('--wall',w.dataset.color)});
const floors=['#b88a55','#4a2e1e','#e8e4de','#85827d'];
on($$('.floor-btn'),(b,i)=>{pick($$('.floor-btn'),b);body.style.setProperty('--floor',floors[i])});
const lights=['none','sepia(.45) saturate(1.3)','brightness(.5) saturate(.8)'];
on($$('.light-btn'),(b,i)=>{pick($$('.light-btn'),b);img.style.filter=lights[i];$('#lightingMode').textContent=b.textContent.trim()+' Mode'});
on($$('.style-grid button'),b=>pick($$('.style-grid button'),b));
on($$('.studio-btn'),()=>{close();say('Design applied')});

/* Scripted assistant (keyword matching, not a live AI) */
function ask(text){const t=text.toLowerCase(),i=['living','bed','dining','office','outdoor'].findIndex(k=>t.includes(k));
 const add=(msg,cls)=>{const m=$('.ai-message').cloneNode(true);m.className='ai-message '+cls;$('p',m).textContent=msg;$('.ai-suggestions').before(m);m.scrollIntoView({block:'nearest'})};
 add(text,'user');setTimeout(()=>{if(i>-1)room(i);add(i>-1?`I've opened the ${names[i]} room. Tap a + to explore a piece.`:'Try naming a room: living, bedroom, dining, office or outdoor.','')},600)}
on($$('.suggestion'),b=>ask(b.textContent.trim()));
const input=$('.ai-chat input'),send=()=>{if(input.value.trim()){ask(input.value.trim());input.value=''}};
input.setAttribute('aria-label','Ask LUXORA AI');
on($$('.ai-chat button'),send);input.addEventListener('keydown',e=>{if(e.key==='Enter')send()});

/* Shortcuts: Esc closes, 1-5 rooms, C cart, D design, A assistant */
addEventListener('keydown',e=>{if(e.key==='Escape')return close();if(e.target===input||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key>='1'&&e.key<='5')room(e.key-1);const s={c:'.cart-panel',d:'.studio-panel',a:'.ai-panel'}[e.key.toLowerCase()];if(s){e.preventDefault();open(s)}});

const clock=()=>$('#liveClock').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
clock();setInterval(clock,1000);

/* Cursor, magnetic buttons, parallax: mouse only */
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const dot=body.appendChild(Object.assign(document.createElement('div'),{className:'cursor'}));body.classList.add('has-cursor');
 addEventListener('pointermove',e=>{dot.style.translate=`${e.clientX}px ${e.clientY}px`;dot.classList.toggle('big',!!e.target.closest('button,a,.color,.wall'));
  img.style.transform=`translate(${(.5-e.clientX/innerWidth)*18}px,${(.5-e.clientY/innerHeight)*12}px)`});
 $$('.primary-btn,.quote-btn,.hotspot,.ai-toggle,.studio-toggle').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.x-r.width/2)*.2}px ${(e.clientY-r.y-r.height/2)*.3}px`};b.onpointerleave=()=>b.style.translate=''});
}
body.dataset.view='home';