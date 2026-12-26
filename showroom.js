(()=>{
const $=s=>document.querySelector(s),cards=[...document.querySelectorAll('#fleet article[data-unit]')],image=$('#heroPhoto img'),frame=$('.hero-visual')
if(!cards.length||!frame)return
const sorted=cards.sort((a,b)=>a.dataset.unit==='zenix'?-1:b.dataset.unit==='zenix'?1:0)
let n=0,x=0,y=0,drag=false
$('#lrNo').textContent='01 / '+cards.length
$('.chip[data-filter=semua] b').textContent=cards.length
function show(add){
 n=(n+add+cards.length)%cards.length
 const car=sorted[n],img=car.querySelector('img'),name=car.querySelector('h3').textContent,price=car.querySelector('.price b').firstChild.textContent
 image.srcset=img.srcset;image.src=img.src;image.alt=img.alt
 $('#heroPhoto').dataset.foto=car.dataset.unit
 $('#heroPhoto').setAttribute('aria-label','Lihat '+name)
 $('#heroCapTitle').textContent=name;$('#heroPriceLabel').textContent=/driver|sopir/i.test(name+car.querySelector('.price').textContent)?'+ sopir':'Tarif unit';$('#heroPriceValue').firstChild.textContent=price
 $('#heroCapSub').textContent='Ketuk untuk melihat foto'
 $('.stage-word').textContent=name.split(' ')[1]||'Lhandz'
 $('#lrNo').textContent=String(n+1).padStart(2,'0')+' / '+cards.length
 $('#heroCta').lastChild.textContent=' Pesan '+name.split(' ·')[0]
 if(!document.documentElement.classList.contains('flat-mode')&&image.animate)image.animate([{opacity:.46,transform:'perspective(800px) rotateY('+add*8+'deg) scale(.95)'},{opacity:1,transform:'none'}],{duration:330})
}
$('#lrPrev').onclick=()=>show(-1);$('#lrNext').onclick=()=>show(1)
frame.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;drag=false})
frame.addEventListener('pointerup',e=>{let dx=e.clientX-x;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(e.clientY-y)*1.6){drag=true;show(dx>0?-1:1)}})
$('#heroPhoto').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();if(!drag)sorted[n].querySelector('.photo-btn').click();drag=false},true)
$('#heroCta').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();sorted[n].querySelector('.car-cta').click()},true)
$('#heroCta').lastChild.textContent=' Pesan Innova Zenix'
const update=()=>{
 const q=$('#lrName').value.trim().toLowerCase(),limit=+$('#lrBudget').value||Infinity
 let count=0
 const cat=$('.chip[aria-pressed=true][data-filter]')?.dataset.filter||'semua'
 for(const a of cards){
  const pass=a.textContent.toLowerCase().includes(q)&&+a.dataset.harga<=limit
  a.classList.toggle('lr-hide',!pass)
  if(pass&&(cat==='semua'||a.dataset.cat===cat))count++
 }
 $('#fleetCount').textContent=count?count+' pilihan tarif':'Belum ada hasil. Coba nama atau tarif lain.'
}
for(const k of ['#lrName','#lrBudget','#sortHarga'])$(k).addEventListener('input',()=>requestAnimationFrame(update))
$('.filters').addEventListener('click',()=>requestAnimationFrame(update))
update()
$('#chatWa1').textContent='0857 2460 5592';$('#chatWa2').textContent='0895 0516 3928'
})()
