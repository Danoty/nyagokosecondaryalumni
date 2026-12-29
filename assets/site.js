const titles=["Beside the classrooms","A familiar handshake","Around the table","Lunch beneath the trees","Catching up over lunch","A moment in the shade"],descriptions=["A speaker addresses former students seated outside the classrooms, with the school motto on the wall behind them.","A handshake brings two former students face to face as friends gather on the school grounds.","Tables form a circle beside the playing field so alumni can listen to each other and take turns speaking.","Classmates gather at the serving table under the trees after spending time together on campus.","With plates in hand, alumni pause to talk outside the classroom block.","Three alumni step away from the crowd for a quiet break in the shade."];
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)})
const dialog=$('#album'),hero=$('.hero')
if(dialog||hero){
const photo=(dialog||hero).querySelector('img')
let index=0,sequence=[0,1,2,3,4,5]
function display(n){
index=n;photo.classList.remove("zoomed");if(dialog)$("#zoom").textContent="Zoom +"
photo.src='assets/'+(n+1)+'.jpg'
photo.alt=descriptions[n]
$('#number').textContent='0'+(sequence.indexOf(n)+1)+' / 0'+sequence.length
if(dialog){
$('#caption').textContent=descriptions[n]
if(!dialog.open)dialog.showModal()
}else $('#scene').textContent=titles[n]
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{opacity:.45},{opacity:1}],{duration:350})
}
function step(d){display(sequence[(sequence.indexOf(index)+d+sequence.length)%sequence.length])}
$('#next').onclick=()=>step(1)
$('#prev').onclick=()=>step(-1)
document.addEventListener('keydown',e=>{
if(dialog&&!dialog.open||document.querySelector("#find[open],#letter[open]"))return
if(e.key==='ArrowRight')step(1)
if(e.key==='ArrowLeft')step(-1)
})
const surface=dialog||hero
let timer
function play(on){
clearInterval(timer)
if(on)timer=setInterval(()=>{if(!document.hidden&&!$('#find').open&&!$('#letter').open)step(1)},8000)
$('.play').textContent=hero?(on?'Ⅱ':'▶'):(on?'Pause slideshow':'Play slideshow')
$('.play').ariaLabel=on?'Pause slideshow':'Play slideshow'
$('.play').setAttribute('aria-pressed',on)
}
$('.play').onclick=()=>play($('.play').getAttribute('aria-pressed')!=='true')
play(!!hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
if(dialog){
dialog.onclose=()=>play(false)
$('#zoom').onclick=()=>{play(false);$('#zoom').textContent=photo.classList.toggle('zoomed')?'Zoom −':'Zoom +'}
}
let start
surface.ontouchstart=e=>start=e.touches[0]
surface.ontouchend=e=>{if(!start)return
let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))step(dx>0?-1:1)
start=null}
if(dialog){
$('#close').onclick=()=>dialog.close()
const tiles=all('.tile')
tiles.forEach((b,i)=>b.onclick=()=>display(i))
all('.filters button').forEach((b,i)=>b.onclick=()=>{
all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b))
tiles.forEach(x=>x.hidden=i!==0&&Number(x.dataset.group)!==i)
sequence=tiles.map((x,j)=>x.hidden?-1:j).filter(j=>j>=0)
$('#next').hidden=$('#prev').hidden=sequence.length===1
})
if(/^#photo-[1-6]$/.test(location.hash))display(Number(location.hash.slice(-1))-1)
}}
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const root=document.documentElement
function theme(n){root.dataset.theme=n;$('#theme').textContent=n==='dark'?'☀':'☾'}
try{theme(localStorage.getItem('nyagokoTheme')||'light')}catch{}
$('#theme').onclick=()=>{theme(root.dataset.theme==='dark'?'light':'dark');try{localStorage.setItem('nyagokoTheme',root.dataset.theme)}catch{}}
function scrollProgress(){$('#progress').style.width=100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%'}
addEventListener('scroll',scrollProgress,{passive:true});scrollProgress()
if(motion&&'IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
if(!isIntersecting)return
observer.unobserve(target)
if(target.dataset.count){
let k=0;const timer=setInterval(()=>{target.textContent=++k;if(k>=+target.dataset.count)clearInterval(timer)},110)
}else target.animate([{opacity:.35,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:550})
}))
all('main section,[data-count]').forEach(el=>observer.observe(el))
}
const find=$('#find'),query=$('#find input'),letter=$('#letter'),text=$('#letter textarea')
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
function item(parent,tag,value){const el=document.createElement(tag);el.textContent=value;parent.append(el);return el}
function search(){
const results=$('#results');results.replaceChildren()
const terms=query.value.toLowerCase().trim().split(/\s+/)
catalog.forEach(([name,url,body])=>{if(terms.every(t=>(name+' '+body).toLowerCase().includes(t)))item(results,'a',name+' ↗').href=url})
if(!results.children.length)results.textContent='No matching pages. Try a shorter phrase.'
}
query.oninput=search
$('#search').onclick=()=>{menu(false);find.showModal();query.focus();search()}
const cfg=settings
function draft(value){
$('#note').textContent=cfg.alumniEmail?'Review your message and send it from your email app.':'No alumni inbox is listed. Copy this draft or choose a trusted recipient in your own email app.'
text.value=value;$('#letter output').textContent='';letter.showModal()
}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(text.value);$('#letter output').textContent='Copied'}catch{text.select();$('#letter output').textContent='Use Copy on the selected text.'}}
$('#send').onclick=()=>location.href='mailto:'+cfg.alumniEmail+'?subject=Nyagoko%20Alumni&body='+encodeURIComponent(text.value)
all('[data-message]').forEach(b=>b.onclick=()=>draft(b.dataset.message))
$('#subscribe').onclick=()=>cfg.newsletterURL?location.assign(cfg.newsletterURL):draft('Please subscribe me to Nyagoko alumni news and reunion notices at [email address].')
if(cfg.newsletterURL)$('#subscribe').textContent='Subscribe ↗'
if($('#office'))$('#office').textContent=cfg.alumniEmail||'A separate alumni inbox has yet to be published. Prepare a message for a class representative you know.'
const shareText='Nyagoko Secondary School Alumni'+(location.protocol.startsWith('http')?' '+location.href:'')
$('.wa').href='https://wa.me/'+cfg.whatsapp+'?text='+encodeURIComponent(cfg.whatsapp?'Hello, I have a question about Nyagoko alumni.':shareText)
if(cfg.whatsapp)$('.wa').title='Message alumni on WhatsApp'
$('#social').onclick=async()=>{if(navigator.share)try{await navigator.share({text:shareText});return}catch(e){if(e.name==='AbortError')return}draft(shareText)}
function list(selector,rows,empty){
const el=$(selector);if(!el)return
el.replaceChildren()
if(!rows.length){item(el,'p',empty);return}
const grid=item(el,'div','');grid.className='cards'
rows.forEach(([title,detail])=>{let card=item(grid,'article','');item(card,'h3',title);item(card,'p',detail)})
}
list('#leaders',cfg.leaders.map(x=>[x.name,x.role+' · '+x.bio]),'')
list('#stories',cfg.stories.map(x=>[x.title,x.body]),'')
if($('#people')){
const filter=()=>{let words=$('#people').value.toLowerCase().trim().split(/\s+/)
list('#members',cfg.members.filter(m=>words.every(w=>[m.name,m.year,m.profession].join(' ').toLowerCase().includes(w))).map(m=>[m.name,'Class of '+m.year+' · '+m.profession]),cfg.members.length?'No matches. Try a different year or name.':'No alumni have been listed publicly yet. Only profiles approved for public sharing belong here.')}
$('#people').oninput=filter;filter()
}
if($('#join')){
const name=$('#person'),year=$('#year'),form=$('#join')
year.max=new Date().getFullYear()
form.oninput=()=>{$('#personal h3').textContent=name.value||'Your name';$('#personal span').textContent='Class of '+(year.value||'—')}
if(cfg.registrationURL)$('#join button').textContent='Continue to registration ↗'
form.onsubmit=e=>{e.preventDefault();if(cfg.registrationURL){location.assign(cfg.registrationURL);return}
draft('I would like to join Nyagoko Secondary School Alumni.\nName: '+name.value+'\nClass of '+year.value+'\nInterest: '+$('#career').value+'\nReply email: '+$('#email').value+'\nI understand the membership fee is KSh 500. Please send the confirmed registration and M-Pesa instructions.')}
$('#download').onclick=()=>{
if(!form.reportValidity())return
let c=document.createElement('canvas');c.width=1200;c.height=700
let g=c.getContext('2d');g.fillStyle='#04382f';g.fillRect(0,0,1200,700)
g.strokeStyle='#e4c182';g.lineWidth=3;g.strokeRect(32,32,1136,636)
for(let i=0;i<6;i++){g.beginPath();g.arc(1120,640,180+30*i,0,Math.PI*2);g.stroke()}
g.fillStyle='#e4c182';g.font='bold 32px Arial';g.fillText('NYAGOKO SECONDARY SCHOOL ALUMNI',85,130)
g.fillStyle='#ffffff';g.font='76px Georgia';g.fillText(name.value,85,325,990)
g.font='italic 48px Georgia';g.fillText('Class of '+year.value,85,415)
g.font='22px Arial';g.fillText('PERSONAL KEEPSAKE   /   NOT PROOF OF MEMBERSHIP',85,600)
const a=document.createElement('a');a.href=c.toDataURL();a.download='Nyagoko-Class-'+year.value+'.png';a.click()
}}
all('.plan').forEach(plan=>plan.onchange=()=>{const n=plan.querySelectorAll(':checked').length;plan.querySelector('progress').value=n;plan.querySelector('output').textContent=n+' of 3'})
if($('#giving')){
if(cfg.donationURL){let a=item($('#giving'),'a','Open verified giving page ↗');a.href=cfg.donationURL;a.className='link'}
else item($('#giving'),'p','No payment channel has been published here. This page does not collect money.')
}
const events=cfg.events.map(e=>({...e,date:new Date(e.start)})).filter(e=>e.date>=new Date()).sort((a,b)=>a.date-b.date)
const local=d=>d.toLocaleString('en-GB',{timeZone:'Africa/Nairobi',dateStyle:'long',timeStyle:'short'})+' EAT'
if($('#upcoming')&&events.length){
const el=$('#upcoming'),e=events[0];el.hidden=false
function count(){const seconds=Math.floor((e.date-Date.now())/1000);if(seconds<0){el.hidden=true;return}
el.textContent=e.title+' · '+Math.floor(seconds/86400)+' days '+Math.floor(seconds/3600%24)+' hours '+Math.floor(seconds/60%60)+' minutes '+seconds%60+' seconds'}
count();setInterval(count,1000)}
if($('#days')){
const key=d=>d.toLocaleDateString('sv-SE',{timeZone:'Africa/Nairobi'})
let chosen=new Date(key(events[0]?.date||new Date())+'T12:00:00+03:00'),month=new Date(chosen)
month.setUTCDate(1)
const label=d=>d.toLocaleDateString('en-GB',{timeZone:'Africa/Nairobi',dateStyle:'full'})
list('#dates',events.map(e=>[e.title,local(e.date)+' · '+e.place]),'No upcoming dates have been announced.')
function draw(){
$('#month').textContent=month.toLocaleString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})
const days=$('#days');days.replaceChildren()
for(const l of 'MTWTFSS')item(days,'span',l)
for(let i=0;i<(month.getUTCDay()+6)%7;i++)item(days,'span','')
for(let i=1;i<=31;i++){
const d=new Date(month);d.setUTCDate(i);if(d.getUTCMonth()!==month.getUTCMonth())break
const b=item(days,'button',i);b.ariaLabel=label(d);b.setAttribute('aria-pressed',key(chosen)===key(d))
if(events.some(e=>key(e.date)===key(d)))b.className='booked'
b.onclick=()=>{chosen=d;draw()}
}
$('#selected').textContent=label(chosen)+' '+events.filter(e=>key(e.date)===key(chosen)).map(e=>e.title).join(', ')
}
$('#back').onclick=()=>{month.setUTCMonth(month.getUTCMonth()-1);draw()}
$('#forward').onclick=()=>{month.setUTCMonth(month.getUTCMonth()+1);draw()}
$('#invite').onclick=()=>draft('Hello Nyagoko classmates! Could we meet on '+label(chosen)+' at [place and time]? Please let me know if you can make it.')
draw()}
