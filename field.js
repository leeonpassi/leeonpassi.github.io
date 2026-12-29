const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const motion=document.querySelector('#motion')
let angle=0, tilt=.85, active=!matchMedia('(prefers-reduced-motion: reduce)').matches, handle
const {sin,cos,PI}=Math
function draw(){
 const s=canvas.width
 ctx.clearRect(0,0,s,s)
 for(let i=0;i<112;i++){
  const u=i*2*PI/112
  for(let j=0;j<34;j++){
   const v=j*2*PI/34
   const r=.292+.097*cos(v)+.024*sin(3*u+angle)
   const x=r*cos(u), y=r*sin(u), z=.105*sin(v)+.074*cos(3*u+angle)
   const h=y*cos(tilt)-z*sin(tilt),depth=y*sin(tilt)+z*cos(tilt)
   ctx.fillStyle=j%6===0?'#e5ffbd':'#b4ff58'
   ctx.globalAlpha=.52+depth
   ctx.beginPath()
   ctx.arc(s*(.5+x*.94-h*.34),s*(.42+x*.34+h*.94),s*(.0022+depth*.002),0,2*PI)
   ctx.fill()
  }
 }
}
let visible=true,previous
function animate(time){
 if(previous===undefined||time-previous>=32){
   angle+=previous===undefined?0:Math.min(time-previous,100)*.00072
   previous=time
   draw()
 }
 handle=requestAnimationFrame(animate)
}
function sync(){
 cancelAnimationFrame(handle)
 motion.textContent=active?'Pause':'Play'
 previous=undefined
 if(active&&!document.hidden&&visible)handle=requestAnimationFrame(animate)
 else draw()
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
new ResizeObserver(()=>{canvas.width=Math.min(1200,canvas.clientWidth*2);canvas.height=canvas.width/1.18;draw()}).observe(canvas)
canvas.onpointermove=e=>{if(active)tilt=.32+e.offsetY/canvas.clientHeight}
motion.onclick=()=>{active=!active;sync()}
document.addEventListener('visibilitychange',sync)
sync()
