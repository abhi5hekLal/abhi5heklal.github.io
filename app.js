const root=document.documentElement,light=document.querySelector('#lights')
function theme(dark){root.classList.toggle('dark',dark);light.textContent=dark?'Lights on':'Lights off'}
theme((localStorage.theme|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark')
light.onclick=()=>{theme(!root.classList.contains('dark'));localStorage.theme=root.classList.contains('dark')?'dark':'light'}
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata'})}
clock();setInterval(clock,1000)
const ctx=document.querySelector('canvas').getContext('2d')
function r(x,y,w,h,c){ctx.fillStyle='#'+c;ctx.fillRect(x,y,w,h)}
const ink='192034',cream='ffe4ac',shade='b17b63',teal='65f7c5'
;['37305c','644279','a65678','df6868','ff905c','ffba6b','ffd383'].forEach((c,i)=>r(0,i*9,100,10,c))
for(let i=0;i<30;i++)r(i*37%100,i*19%26,1,1,cream)
for(let y=-13;y<=13;y++){let w=Math.round(Math.sqrt(169-y*y));r(78-w,37+y,2*w+1,1,'ffe396')}
for(let i=0;i<3;i++)for(let x=0;x<100;x++){let h=Math.floor(13-i*6+6*Math.sin(x/8+i*2)+Math.sin(x*3));r(x,60-h,1,34+h,['ab4661','613458','312847'][i])}
r(0,80,100,20,'9a4b44');r(0,82,100,2,'f38b53');r(5,89,87,6,ink)
r(13,23,56,63,ink);r(15,25,42,59,cream);r(57,25,10,59,shade);r(16,27,39,55,'e3b782')
r(18,30,35,33,shade);r(20,32,31,29,ink);r(22,34,27,25,'174049')
for(let y=35;y<59;y+=2)r(22,y,27,1,'1b4b4b')
for(let i=0;i<5;i++)r(26+2*Math.min(i,4-i),40+2*i,3,2,teal)
r(35,48,8,2,teal);r(20,71,4,4,ink);r(32,71,20,2,ink)
for(let i=0;i<4;i++)r(59+2*i,61,1,13,ink)
r(11,86,48,8,ink);r(12,86,45,6,cream)
for(let i=0;i<10;i++)r(14+i*4,87,3,2,shade)
r(76,70,15,14,ink);r(78,72,11,11,'ee7648');r(90,73,5,8,ink);r(91,75,2,4,shade);r(80,64,1,4,cream);r(84,61,1,5,cream)

const stamp=document.querySelector('.postage canvas')
stamp.getContext('2d').drawImage(ctx.canvas,0,0)
const postcard=document.querySelector('#contact')
const launcher=document.querySelector('#write')
const thanks=document.querySelector('#thanks')
launcher.onclick=()=>postcard.showModal()
document.querySelector('#dismiss').onclick=()=>postcard.close()
postcard.onclick=event=>{
  if(event.target!==postcard)return
  const rect=postcard.getBoundingClientRect()
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)postcard.close()
}
postcard.onclose=()=>{
  if(!thanks.hidden){
    thanks.hidden=true
    form.hidden=false
    feedback.textContent=''
  }
  launcher.focus({preventScroll:true})
}
function openContactLink(){
  if(location.hash==='#contact'){
    if(!postcard.open)postcard.showModal()
    history.replaceState(null,'',location.pathname+location.search)
  }
}
window.addEventListener('hashchange',openContactLink)
openContactLink()
const form=document.querySelector('#contact form')
const message=form.elements['fi-text-message']
const send=form.querySelector('button')
const feedback=form.querySelector('[role=status]')
message.oninput=()=>message.setCustomValidity(message.value.trim()?'':'Please enter a message.')
form.onsubmit=async event=>{
  event.preventDefault()
  if(send.disabled)return
  send.disabled=true
  feedback.textContent='Sending…'
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),15000)
  try{
    const response=await fetch(form.action,{
      method:'POST',headers:{Accept:'application/json'},
      body:new FormData(form),signal:controller.signal
    })
    if(!response.ok || (await response.json()).success!==true)throw Error()
    form.reset()
    form.hidden=true
    thanks.hidden=false
  }catch{
    feedback.textContent='Couldn’t confirm delivery. Your message is still here. Please try again later.'
  }finally{
    clearTimeout(timer)
    send.disabled=false
  }
}

// Keep cards visible by default and animate only their first entrance.
const touchMotion=matchMedia('(hover: none) and (prefers-reduced-motion: no-preference)')
if(touchMotion.matches && 'IntersectionObserver' in window && Element.prototype.animate){
  const entrances=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue
      const card=entry.target
      entrances.unobserve(card)
      if(!touchMotion.matches || card.matches(':focus-within'))continue
      card.animate([
        {opacity:0,transform:'translateY(14px)'},
        {opacity:1,transform:'translateY(0)'}
      ],{duration:340,easing:'ease-out'})
    }
  })
  document.querySelectorAll('#work article, #projects article').forEach(card=>entrances.observe(card))
}
