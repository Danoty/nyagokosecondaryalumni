const titles=["Beside the classrooms","A familiar handshake","Around the table","Lunch beneath the trees","Catching up over lunch","A moment in the shade"],descriptions=["A speaker addresses former students seated outside the classrooms, with the school motto on the wall behind them.","A handshake brings two former students face to face as friends gather on the school grounds.","Tables form a circle beside the playing field so alumni can listen to each other and take turns speaking.","Classmates gather at the serving table under the trees after spending time together on campus.","With plates in hand, alumni pause to talk outside the classroom block.","Three alumni step away from the crowd for a quiet break in the shade."];
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)})
const dialog=$('dialog'),hero=$('.hero')
if(dialog||hero){
const photo=(dialog||hero).querySelector('img')
let index=0,sequence=[0,1,2,3,4,5]
function display(n){
index=n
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
if(dialog&&!dialog.open)return
if(e.key==='ArrowRight')step(1)
if(e.key==='ArrowLeft')step(-1)
})
const surface=dialog||hero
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
if($('#draft')){
const draft=$('#draft'),feedback=$('#status')
const messages=[draft.value,'Hello Nyagoko classmates! I’m [name], class of [year]. Would you like to meet at [place] on [date]? Let me know what time works for you and bring a favourite school memory.','Hello, I’m [name], a former Nyagoko student working in [field]. I’d be happy to speak with students about [topic]. Could you help me arrange a suitable time with a teacher?']
let prior=0
$('#kind').onchange=e=>{messages[prior]=draft.value;prior=e.target.selectedIndex;draft.value=messages[prior];feedback.textContent=''}
draft.oninput=()=>feedback.textContent=''
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft.value);feedback.textContent='Copied. Paste your message into your class chat.'}catch{draft.select();feedback.textContent='Use Copy on the selected text.'}}
if(navigator.share)$('#share').textContent='Share message ↗'
$('#share').onclick=async()=>{if(navigator.share)try{await navigator.share({text:draft.value});return}catch(e){if(e.name==='AbortError')return}
location.href='mailto:?subject=Nyagoko%20Alumni&body='+encodeURIComponent(draft.value)}
}
