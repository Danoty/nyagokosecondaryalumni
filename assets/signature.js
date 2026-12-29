(()=>{
const q=s=>document.querySelector(s)
q('#guide').onclick=()=>q('#sw').showModal()
if(q('#classyear')){
const input=q('#classyear')
input.max=new Date().getFullYear()
function year(){
const y=Number(input.value)
const years=[...new Set(cfg.members.map(m=>Number(m.year)))].sort((a,b)=>b-a)
const el=q('#cohort')
el.replaceChildren()
if(y&&input.validity.valid){
item(el,'h3','Class of '+y)
let peers=cfg.members.filter(m=>Number(m.year)===y)
if(!peers.length)item(el,'p','No published profiles for this year yet. You can still plan a class reunion.')
peers.forEach(m=>item(el,'p',m.name+' · '+m.profession))
let a=item(el,'a','Organise the class of '+y+' ↗');a.href='chapters.html?year='+y;a.className='btn'
}else item(el,'p',y?'Enter a valid leaving year.':years.length?'Available classes: '+years.join(', '):'Enter your leaving year to begin. Public listings require consent.')
}
input.oninput=year;year()
}
if(q('#stops')){
const stops=[[3,'The playing field','Look beyond the chairs to the open ground and a goalpost at the edge of the field. What did you play here after lessons?'],[1,'The classroom wall','The words above the group tell the school’s story. Read the core values on the left and look for the red motto by the blue window.'],[4,'Lunch beneath the trees','The shade beside the classrooms makes a natural meeting point. Alumni form a line at the serving table while others catch up on the grass.']]
const buttons=all('#stops button')
buttons.forEach((b,i)=>b.onclick=()=>{
const [n,t,p]=stops[i]
buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
q('#view').src='assets/'+n+'.jpg';q('#view').alt=descriptions[n-1]
q('#stopTitle').textContent=t;q('#stopBody').textContent=p
})
buttons[0].onclick()
}
if(q('#memory')){
const form=q('#memory'),input=q('#memory textarea'),status=q('#memory output'),wall=q('#wall')
let notes=[]
const key='nyagoko-wall-'+location.pathname
try{notes=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(notes));status.textContent='Updated on this device.'}catch{status.textContent='Storage unavailable. Download a copy before leaving.'}}
function render(){
wall.replaceChildren()
notes.forEach((note,i)=>{
const card=item(wall,'article','')
item(card,'strong',note.date);item(card,'p',note.body)
const row=item(card,'div','');row.className='actions'
item(row,'button','Save text ↓').onclick=()=>{
const url=URL.createObjectURL(new Blob([note.body],{type:'text/plain'}))
const a=document.createElement('a');a.href=url;a.download='nyagoko-memory.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
item(row,'button','Share draft ↗').onclick=()=>draft(note.body)
item(row,'button','Delete').onclick=()=>{if(confirm('Remove this memory from this browser?')){notes.splice(i,1);save();render()}}
})
}
form.onsubmit=e=>{e.preventDefault();if(!input.value.trim())return;notes.unshift({body:input.value.trim(),date:new Date().toLocaleDateString('en-GB')});input.value='';save();render()}
render()
}
if(q('#awards'))list('#awards',cfg.honours.map(a=>[a.name,a.story]),'Nominations are welcome. Honourees will appear here once confirmed.')
function board(input,target,rows,empty){
if(!q(input))return
const show=()=>{const term=q(input).value.trim().toLowerCase()
list(target,rows.filter(row=>row.join(' ').toLowerCase().includes(term)),rows.length?'No matches. Try a different search.':empty)}
q(input).oninput=show;show()
}
board('#job','#jobs',cfg.jobs.map(j=>[j.title,[j.employer,j.place,j.deadline,j.apply].join(' · ')]),'No vacancies have been published yet. Try an interview question below or propose a listing.')
board('#service','#businesses',cfg.businesses.map(b=>[b.name,[b.service,b.place,b.contact].join(' · ')]),'No businesses have been listed yet. Submit a draft for review through an alumni representative.')
if(q('#practice')){
const prompts=[q('#question').textContent,'What first drew you to this work?','Describe a disagreement you helped resolve.','Which skill have you taught yourself recently?','What would you like to learn in your first month?','When did feedback change the way you worked?']
let n=0;q('#practice').onclick=()=>q('#question').textContent=prompts[++n%prompts.length]
}
if(q('#reunion')){
const year=q('#ryear')
year.max=new Date().getFullYear()
year.value=new URLSearchParams(location.search).get('year')||''
q('#when').min=new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Nairobi'})
q('#reunion').onsubmit=e=>{
e.preventDefault()
const date=new Date(q('#when').value+'T'+q('#hour').value+':00+03:00')
draft('Hello Nyagoko class of '+year.value+'! Can we meet on '+local(date)+' at '+q('#place').value+'? Please confirm if you can attend and bring one favourite school memory.')}
}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=q('#install');b.hidden=false;b.onclick=async()=>{await e.prompt();b.hidden=true}})
})()
