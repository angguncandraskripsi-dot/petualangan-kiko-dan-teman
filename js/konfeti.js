'use strict'
// Kertas warna-warni seperti pesta ulang tahun: setelah mini game selesai dan di akhir cerita.
// Kanvas berada di depan tokoh tetapi di belakang tulisan dan tombol, tidak bisa diketuk, dan hilang sendiri.
const KERTAS=['#ffd84a','#f0533f','#3fa7e0','#4fb35a','#ff9a2e','#fff8df']
let confettiRun=0
// bursts: jumlah tembakan beruntun dari kiri dan kanan bawah.
function confetti(bursts=1){
 clearConfetti();if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const run=confettiRun,canvas=document.createElement('canvas'),g=canvas.getContext('2d'),papers=[]
 canvas.className='konfeti';canvas.width=1920;canvas.height=1080;$('cerita').prepend(canvas)
 let fired=0,last=performance.now();const begin=last
 function fire(){
  fired++;sfx('letupan',.7)
  for(const side of [-1,1])for(let i=0;i<75;i++){
   const angle=(52+Math.random()*34)*Math.PI/180,speed=1100+Math.random()*1000
   papers.push({x:960+side*930,y:900,vx:-side*Math.cos(angle)*speed,vy:-Math.sin(angle)*speed,w:20+Math.random()*20,h:13+Math.random()*13,turn:Math.random()*6,spin:Math.random()*10-5,color:KERTAS[i%KERTAS.length]})
  }
 }
 function step(now){
  if(run!==confettiRun)return
  const dt=Math.min(.04,(now-last)/1000);last=now
  if(fired<bursts&&now-begin>=fired*800)fire()
  g.clearRect(0,0,1920,1080)
  for(const p of papers){
   // Hambatan udara membuat kertas cepat naik lalu melayang turun.
   p.vx*=1-1.5*dt;p.vy+=(900-1.5*p.vy)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.turn+=p.spin*dt
   g.save();g.translate(p.x,p.y);g.rotate(p.turn);g.scale(1,Math.cos(p.turn*2.3));g.fillStyle=p.color;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()
  }
  if(fired<bursts||papers.some(p=>p.y<1100))requestAnimationFrame(step);else clearConfetti()
 }
 requestAnimationFrame(step)
}
function clearConfetti(){confettiRun++;document.querySelector('.konfeti')?.remove()}
