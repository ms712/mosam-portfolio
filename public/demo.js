// ShopReply sample chat. Runs fully in the browser: no server, no AI model, no cost.
// Language detection and the "plain yes" check follow the same idea as the real bot.
{
const STOCK=[
 ['headphones','Wireless Headphones','black',2499,3,'music','deep bass and a 40-hour battery'],
 ['earbuds','Wireless Earbuds','white',1299,9,'music','clear calls and a pocket-size case'],
 ['watch','Fitness Smart Watch','black',2999,2,'fitness','step and heart-rate tracking'],
 ['speaker','Bluetooth Speaker','blue',1799,5,'music','loud sound and a splash-proof body'],
 ['power bank','Slim Power Bank','black',1599,6,'travel','slim body and two charging ports'],
 ['charger','Fast Charger','white',999,14,'travel','quick charging and foldable plug'],
 ['keyboard','Mechanical Keyboard','grey',3499,0,'work','soft-click keys and a backlight'],
 ['mouse','Silent Wireless Mouse','black',699,8,'work','silent clicks and a one-year battery']
].map(([kind,name,color,price,qty,use,why])=>({kind,name,color,price,qty,use,why}));
// Simple line drawings, 48 x 48
const ART={headphones:'<path d="M10 30v-6a14 14 0 0 1 28 0v6"/><rect x="7" y="27" width="8" height="13" rx="3"/><rect x="33" y="27" width="8" height="13" rx="3"/>',
 earbuds:'<rect x="9" y="22" width="30" height="17" rx="8"/><path d="M9 29h30M18 22v-7a4 4 0 1 0-6 3M30 22v-7a4 4 0 1 1 6 3"/>',
 watch:'<rect x="13" y="14" width="22" height="20" rx="5"/><path d="M17 14l2-8h10l2 8M17 34l2 8h10l2-8M17 25h4l2-5 3 9 2-4h3"/>',
 speaker:'<rect x="13" y="6" width="22" height="36" rx="5"/><circle cx="24" cy="29" r="7"/><circle cx="24" cy="14" r="3"/>',
 'power bank':'<rect x="14" y="6" width="20" height="36" rx="4"/><path d="M25 15l-5 9h8l-5 9"/>',
 charger:'<rect x="12" y="14" width="24" height="20" rx="4"/><path d="M19 14V7M29 14V7M24 34v8"/>',
 keyboard:'<rect x="5" y="14" width="38" height="21" rx="4"/><path d="M11 21h2M18 21h2M25 21h2M32 21h4M11 28h2M18 28h14M36 28h1"/>',
 mouse:'<rect x="14" y="7" width="20" height="34" rx="10"/><path d="M24 7v12M14 20h20"/>'};
const W={
 gu:'che chhe cho chho chhu kem shu su joie joiye joitu mane nathi aapo apo batavo haa kyare ketla ketlu ketli nu ma mate tamara tame thi biju bija biji levu saru hu mokalo thodu karu pachhi sudhi ochhu rakho',
 hi:'hai hain kya haan nahi mujhe chahiye kitne kitna kitni ka ki mera meri liye aur batao dikhao kahan kaise aap milega dijiye wala wali raha rakh lunga mein yeh ye kab andar kam karo',
 en:'the you have is are please keep for me yes what when where want need price available can how much show my it this in of to and would like do your one any under'};
const SET=Object.fromEntries(Object.entries(W).map(([k,v])=>[k,new Set(v.split(' '))]));
const NAME={gu:'Gujarati',hi:'Hindi',en:'English'};
function detect(s){
 if(/[\u0a80-\u0aff]/.test(s))return['gu','in its own script'];
 if(/[\u0900-\u097f]/.test(s))return['hi','in its own script'];
 const w=s.toLowerCase().split(/[^a-z]+/).filter(Boolean);
 const r=Object.keys(SET).map(k=>[k,w.filter(x=>SET[k].has(x)).length]).sort((a,b)=>b[1]-a[1]);
 return !r[0][1]||r[0][1]===r[1][1]?null:[r[0][0],r[0][0]==='en'?'':'typed in English letters'];
}
const T={
 en:{hi:'Hello! What are you looking for today, something for music, travel or work?',ask:'Sure! Is it for music, travel, work or fitness?',found:'Yes, we have {n} 👇',end:'Shall I keep one for you?',none:"We don't have that right now 🙏 The closest I can show you:",out:"{x} is out of stock right now 🙏 We'll message you on WhatsApp when it's back. Meanwhile, see this one:",conf:'{x}, {p}. We can keep it at the shop for you for 24 hours. Confirm?',kept:'{x} is kept for you for 24 hours ✅\nJust give your name when you come to the shop 🙏',disc:"The rate is already kept fair. {x} has {w}. Come and see it once, or shall I keep it for you?",no:'No problem 🙏 Tell us if you need anything else.',shop:"We're in Ahmedabad, open 10:30 am to 8:30 pm.",which:'Which one shall I keep for you?',wait:'One minute please, let me check 🙏',ty:'🙏',these:'these'},
 hi:{hi:'Ji boliye, kya dikhau? Music ke liye, travel ke liye ya kaam ke liye?',ask:'Zaroor! Music ke liye chahiye, travel ke liye ya kaam ke liye?',found:'Haan ji, ye dekhiye 👇',end:'Aapke liye rakh doon?',none:'Ye abhi stock mein nahi hai 🙏 Isse milta-julta ye hai:',out:'{x} abhi stock mein nahi hai 🙏 Aate hi aapko WhatsApp par bata denge. Tab tak ye dekhiye:',conf:'{x}, {p}. Aapke liye dukan par 24 ghante rakhenge. Confirm karu?',kept:'{x} aapke liye rakh diya hai ✅ 24 ghante tak.\nDukan par aakar apna naam bata dijiye 🙏',disc:'Rate pehle se hi theek rakha hai ji. {x} mein {w}. Ek baar aakar dekhiye, ya aapke liye rakh doon?',no:'Koi baat nahi 🙏 Aur kuch chahiye to bataiye.',shop:'Hum Ahmedabad mein hain, 10:30 se 8:30 tak khula hai.',which:'Kaunsi rakh doon aapke liye?',wait:'Ek minute ji, dekh ke batata hoon 🙏',ty:'🙏'},
 gu:{hi:'Haa bolo! Music mate joie, travel mate ke kaam mate?',ask:'Haa chokkas! Music mate joie, travel mate ke kaam mate?',found:'Haa, aa juo 👇',end:'Tamara mate rakhi dau?',none:'E hamna stock ma nathi 🙏 Ena jevu aa chhe:',out:'{x} hamna stock ma nathi 🙏 Aavse etle tamne WhatsApp par jaanavishu. Tya sudhi aa juo:',conf:'{x}, {p}. Tamara mate dukan par 24 kalak rakhishu. Confirm karu?',kept:'{x} tamara mate rakhyu chhe ✅ 24 kalak sudhi.\nDukan par aavo tyare naam kehjo 🙏',disc:'Rate pehla thi j fair rakhyo chhe. {x} ma {w}. Ek var aavi ne juo, ke tamara mate rakhi dau?',no:'Ok, koi vaandho nahi 🙏 Biju kai joitu hoy to kehjo.',shop:'Ame Ahmedabad ma chhie, 10:30 thi 8:30 khullu chhe.',which:'Kai rakhi dau tamara mate?',wait:'Ek minute, joi ne kahu chhu 🙏',ty:'🙏'}};
const TRIES=['Travel ke liye kuch hai 2000 ke andar?','Thodu ochhu karo ne','Keep it for me please','Yes, confirm','Keyboard che?','Shop kyare khule che?'];
const $=i=>document.getElementById(i),log=$('log'),trace=$('trace'),rs=n=>'₹'+n.toLocaleString('en-IN');
let lang='en',last=null,pending=null,held={},busy=false;
const left=p=>p.qty-(held[p.kind]||0);
const say=(k,p,l=lang)=>T[l][k].replace('{x}',p?.name).replace('{p}',p&&rs(p.price)).replace('{w}',p?.why);

function parse(s){
 const t=s.toLowerCase(),q={};
 const m=t.replace(/(\d),(?=\d)/g,'$1').match(/(\d{3,6}|\d{1,2}\s?k\b)/);
 if(m)q.max_price=/k/.test(m[1])?parseInt(m[1])*1000:+m[1];
 const k=Object.entries({headphones:/head\s?(phone|set)/,earbuds:/ear\s?(bud|phone)|\bbuds\b/,watch:/watch|ghadi/,speaker:/speaker/,'power bank':/power\s?bank/,charger:/charger|charging/,keyboard:/key\s?board/,mouse:/mouse/}).find(([,r])=>r.test(t));
 if(k)q.type=k[0];
 const c=Object.entries({black:/black|\bkal[aou]\b/,white:/white|safed/,blue:/blue|neela|vadli/,grey:/gr[ea]y/}).find(([,r])=>r.test(t));
 if(c)q.color=c[0];
 if(/music|song|gaana|geet/.test(t))q.use='music';
 else if(/travel|trip|safar|musafari/.test(t))q.use='travel';
 else if(/office|work|kaam|laptop/.test(t))q.use='work';
 else if(/fitness|gym|running|walking/.test(t))q.use='fitness';
 return q;
}
const fits=(p,q)=>(!q.type||p.kind===q.type)&&(!q.color||p.color===q.color)&&(!q.use||p.use===q.use);

function answer(s){
 const t=s.toLowerCase(),steps=[],photos=[];
 const d=detect(s);if(d)lang=d[0];
 steps.push([d?`Language: ${NAME[lang]}`:`Language: keeps ${NAME[lang]}`,d?(d[1]?`${d[1][0].toUpperCase()+d[1].slice(1)}, so the reply is too.`:'The reply uses the same language.'):'The message is too short to tell.']);
 const out=text=>({text,steps,photos});
 const yes=/(^|[^a-z])(haa+|ha|haan|yes|yep|ok|okay|confirm|done|pakka|sure|rakho|thik|theek)(?![a-z])|હા|हाँ|हां/i.test(t)&&!/[?\d]|(^|[^a-z])(no|not|nahi|nathi|cancel|change|but|pan|lekin|biju|dusra|other|wait|later|pachhi|price|photo)(?![a-z])/i.test(t);
 const own=(a,b)=>steps.push([a,b,1]);
 if(pending&&yes){const p=pending;pending=null;held[p.kind]=(held[p.kind]||0)+1;
  steps.push(['reserve_item, confirmed',`Code saves this yes itself and does not leave it to the model. ${left(p)} left to offer.`]);own('Alert to the owner',`New hold: ${p.name}, 24 hours.`);return out(say('kept',p))}
 if(/nathi joi|pachhi|baad me|abhi nahi|rehva do|not now|no thanks|don'?t want|^no\b|^nahi\b|^na\b/.test(t)){pending=null;steps.push(['customer_declined','The bot stops offering. No pushing.']);return out(say('no'))}
 if(/discount|last price|ochh|occh|kam kar|kam ho|sasta|cheaper|best price|\d[\d,]*\s*(ma|mein|me)\s*(aapo|apo|do|de|dedo|doge)/.test(t)){const p=last||STOCK[0];pending=null;
  steps.push(['notify_owner','The bot never promises a lower price. It keeps the customer talking.']);own('Alert to the owner',`Wants a discount on ${p.name}.`);return out(say('disc',p))}
 if(/address|kya aavel|kaha(n)? hai|where|timing|open|close|khul|kholo|bandh\b/.test(t)){steps.push(['get_shop_info','Address and opening hours from the shop settings.']);return out(say('shop'))}
 const q=parse(s),asked=Object.keys(q).length;
 if(/keep|hold|reserve|rakh|book|le lunga|lai lau|levu/.test(t)){
  const p=(q.type||q.color?STOCK.find(p=>fits(p,q)):null)||last;
  if(!p){steps.push(['No tool yet','It needs to know which piece first.']);return out(say('which'))}
  if(left(p)>0){last=p;pending=p;steps.push(['reserve_item','Stock checked. Nothing is held until the customer confirms.']);return out(say('conf',p))}
  const o=STOCK.find(x=>x.use===p.use&&left(x)>0&&x!==p)||STOCK[0];last=o;photos.push(o);steps.push(['notify_when_available',`Remembers this customer wants ${p.name}.`]);return out(say('out',p))}
 if(asked){
  const all=STOCK.filter(p=>fits(p,q)),hit=all.filter(p=>left(p)>0&&(!q.max_price||p.price<=q.max_price)).sort((a,b)=>b.price-a.price).slice(0,2);
  const desc=Object.entries(q).map(([k,v])=>`${k}: ${k==='max_price'?rs(v):v}`).join(', ');
  if(hit.length){steps.push(['search_stock',desc],[`${hit.length} ${hit.length>1?'matches':'match'} in the sample stock`,hit.map(p=>`${p.name}, ${left(p)} left`).join('. ')+'.']);last=hit[0];pending=null;photos.push(...hit);
   return out(say('found').replace('{n}',hit.length>1?'these':'this one')+'\n'+hit.map((p,i)=>`${hit.length>1?i+1+') ':''}${p.name}, ${rs(p.price)}`).join('\n')+'\n'+say('end'))}
  const gone=all.find(p=>left(p)<=0),near=STOCK.filter(p=>left(p)>0&&(!q.max_price||p.price<=q.max_price)).sort((a,b)=>fits(b,{use:q.use||gone?.use})-fits(a,{use:q.use||gone?.use})||b.price-a.price)[0]||STOCK[5];
  steps.push(['search_stock',desc],['notify_when_available',gone?`${gone.name} has 0 in stock. The customer joins its waiting list.`:'No match. The wish is saved for later.']);last=near;pending=null;photos.push(near);
  return out(gone?say('out',gone):say('none'))}
 if(/gadget|show|batav|dikha|dekh/.test(t)){steps.push(['No tool yet','The request is broad, so it asks one short question first.']);return out(say('ask'))}
 if(/^(hi+|hello|hey|kem ch|namaste|jai)/.test(t)){steps.push(['No tool needed','A greeting gets a greeting.']);return out(say('hi'))}
 if(/thank|dhanyavad|shukriya|^ok/.test(t)){steps.push(['No tool needed','Short thanks, short reply.']);return out(say('ty'))}
 steps.push(['notify_owner','It does not guess when it is unsure.']);own('Alert to the owner','A customer question needs your reply.');return out(say('wait'));
}
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
// Words on the left, the agent in the middle, tools on the right. The tools that ran light up.
const TOOLS=[['search_stock','Stock search'],['reserve_item','Hold an item'],['notify_owner','Owner alert'],['notify_when','Restock list'],['get_shop','Shop details'],['customer_dec','Accept a no']];
function graph(s,steps){
 const esc=x=>x.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),names=steps.map(x=>x[0]+(x[2]?' notify_owner':'')).join(' ');
 const w=s.split(/\s+/).slice(0,5).map(x=>[...x].length>9?[...x].slice(0,8).join('')+'…':x),y0=113-(w.length-1)*17;
 $('graph').innerHTML=w.map((x,i)=>{const y=y0+i*34;return`<g class="w"><path d="M74 ${y}C96 ${y} 96 113 116 113"/><text x="70" y="${y+4}" text-anchor="end">${esc(x)}</text></g>`}).join('')
  +TOOLS.map(([k,l],i)=>{const y=23+i*36;return`<g class="${names.includes(k)?'on':''}"><path d="M160 113C186 113 180 ${y} 198 ${y}"/><circle cx="202" cy="${y}" r="5"/><text x="213" y="${y+4}">${l}</text></g>`}).join('')
  +'<circle class="core" cx="138" cy="113" r="25"/><text class="ct" x="138" y="117" text-anchor="middle">Agent</text>';
}
function show(s,r){
 log.append(el('p','b',r.text));
 for(const p of r.photos){const f=el('figure'),c=el('figcaption');
  f.innerHTML=`<svg viewBox="0 0 48 48" fill="none" stroke="#4a3df0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[p.kind]}</svg>`;
  c.append(el('b','',p.name),`${rs(p.price)}, ${left(p)} left`);f.append(c);log.append(f)}
 graph(s,r.steps);
 trace.replaceChildren(...r.steps.map(([a,b,o])=>{const l=el('li',o?'own':'');l.append(el('b','',a),b);return l}));
 log.scrollTop=log.scrollHeight;trace.scrollTop=0;
}
function send(s,now){
 s=s.trim();if(!s||busy)return;
 log.append(el('p','c',s));log.scrollTop=log.scrollHeight;
 const r=answer(s);if(now)return show(s,r);
 busy=true;const w=el('p','b','typing…');log.append(w);log.scrollTop=log.scrollHeight;
 setTimeout(()=>{w.remove();show(s,r);busy=false;dispatchEvent(new Event('ai-pulse'))},550);
}
$('tries').append(...TRIES.map(s=>{const b=el('button','',s);b.type='button';b.onclick=()=>send(s);return b}));
$('f').addEventListener('submit',e=>{e.preventDefault();if(busy)return;send($('q').value);$('q').value=''});
$('copy').onclick=async e=>{try{await navigator.clipboard.writeText('mosamshah601@gmail.com');e.target.textContent='Copied'}catch{e.target.textContent='Select the address above to copy it'}};
send('Wireless earbuds under 1500?',true);
}
