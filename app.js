const $ = s => document.querySelector(s)
const services = [
 ['Anti-Wrinkle & Skin Care','Refresh your skin with personalized facial and skincare treatments.','12.png'],
 ['Spa & Relaxation','Relax, refresh, and recharge with our soothing spa treatments.','p00.jpg'],
 ['Nail Care & Art','Give your hands and nails the care and attention they deserve.','p01.jpg'],
 ['Hair Spa & Therapy','Nourish your hair and enjoy a relaxing scalp-care experience.','p04.jpg'],
 ['Dark Circle & Eye Care','Give the delicate eye area extra attention with refreshing treatments.','p03.jpg']
]
const form=$('form'), date=form.elements.date, time=form.elements.time
services.forEach(([name,description,image],index)=>{
 $('#cards').insertAdjacentHTML('beforeend',`<button class="tile bookService" data-id="${index}"><img alt="" src="assets/${image}">${name}<small>${description}</small></button>`)
 $('#list').insertAdjacentHTML('beforeend',`<button class="bookService" data-id="${index}">${name}</button>`)
 $('select').add(new Option(name))
})
const features=['Easy Online Appointment Booking','Personalized Treatments','Experienced Beauty Professionals','Premium Beauty Products','Comfortable & Hygienic Environment']
features.forEach((title,i)=>$('#features').insertAdjacentHTML('beforeend',`<div class="tile"><img alt="" src="assets/p${[16,15,'08',11,10][i]}.jpg">${title}</div>`))
const dubaiNow=()=>new Date(Date.now()+4*3600000).toISOString().slice(0,16)
document.querySelectorAll('.book,.bookService').forEach(b=>b.onclick=()=>{
 date.min=dubaiNow().slice(0,10)
 $('select').selectedIndex=Number(b.dataset.id||0)
 $('#booking').showModal()
})
$('#privacy').onclick=()=>$('#policy').showModal()
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.parentElement.close())
form.oninput=()=>time.setCustomValidity('')
form.onsubmit=e=>{
 e.preventDefault()
 if(date.value+'T'+time.value<=dubaiNow()){
  time.setCustomValidity('Please choose a future time in Dubai.')
  return time.reportValidity()
 }
 const body=`Hello Élan,\nPlease confirm availability for ${$('select').value} on ${date.value} at ${time.value} (Dubai time).\nThank you,\n${form.elements.client.value}`
 location.href='mailto:hello@elanbeautystudio.com?subject=Appointment%20request&body='+encodeURIComponent(body)
}
function toggleMenu(){
 $('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
}
$('#menu').onclick=toggleMenu
$('nav').onclick=()=>{if($('nav').classList.contains('open'))toggleMenu()}
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('nav').classList.contains('open'))toggleMenu()})
let current=0
const photos=['18','01','10','12','04','00','03']
photos.forEach((id,i)=>{
 const b=document.createElement('button')
 b.innerHTML=`<img src="assets/p${id}.jpg" alt="${['Facial','Manicure','Spa','Skin care','Hair treatment','Massage','Face mask'][i]}">`
 b.onclick=()=>showPhoto(i===current?i+1:i)
 $('#photos').append(b)
})
function showPhoto(index){
 current=(index+7)%7
 Array.from($('#photos').children).forEach((b,i)=>{
  const d=(i-current+10)%7-3
  b.style.transform=`translateX(${d*(matchMedia('(max-width:760px)').matches?22:38)}%) scale(${1-Math.abs(d)*.13})`
  b.style.zIndex=4-Math.abs(d)
  b.setAttribute('aria-current',i===current)
 })
}
$('#next').onclick=()=>showPhoto(current+1)
$('#prev').onclick=()=>showPhoto(current-1)
window.addEventListener('resize',()=>showPhoto(current))
showPhoto(0)
let start
$('#photos').ontouchstart=e=>start=e.touches[0].clientX
$('#photos').ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-start
 if(Math.abs(dx)>40)showPhoto(current-Math.sign(dx))
}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('reveal');observer.unobserve(target)}
}))
document.querySelectorAll('article,.split,.team,#reviews h2,#cards,.wide').forEach(el=>observer.observe(el))
