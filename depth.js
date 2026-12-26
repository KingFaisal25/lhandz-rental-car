/* Motion enhancement. Nothing here is required for checkout or navigation. */
(()=> {
  if(window.__depthInstalled) return;
  window.__depthInstalled=true
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const light=()=>reduced.matches||navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2
  let frame=0,current=null,point
  const target=e=>e.target.closest?.('[data-depth]')
  function reset(){
    cancelAnimationFrame(frame);frame=0
    if(current){current.style.removeProperty('--turn');current.style.removeProperty('--pitch');current.style.removeProperty('--beam');current.removeAttribute('data-tilting')}
    current=null
  }
  function update(e){
    if(light())return reset()
    const el=target(e)
    if(el!==current)reset()
    if(!el)return
    if(e.pointerType!=='mouse'&&!e.buttons)return
    current=el;point=e
    if(!frame)frame=requestAnimationFrame(()=>{
      frame=0
      const box=el.getBoundingClientRect()
      const u=Math.max(-1,Math.min(1,(point.clientX-box.left)/box.width*2-1))
      const v=Math.max(-1,Math.min(1,(point.clientY-box.top)/box.height*2-1))
      el.dataset.tilting='1'
      el.style.setProperty('--turn',(u*8).toFixed(2)+'deg')
      el.style.setProperty('--pitch',(-v*5).toFixed(2)+'deg')
      el.style.setProperty('--beam',(u*40+50)+'%')
    })
  }
  for(const k of ['pointermove','pointerdown'])document.addEventListener(k,update,{passive:true})
  for(const k of ['pointerup','pointercancel','scroll','visibilitychange'])document.addEventListener(k,reset,{passive:true})
  document.addEventListener('pointerout',e=>{if(current&&!current.contains(e.relatedTarget))reset()})
  window.addEventListener('blur',reset)
  if(light())document.documentElement.classList.add('flat-mode')
})()
