'use strict'
// Pergantian kalimat. Manual (awal): anak membaca keras-keras, lalu guru mengetuk panah atau menekan tombol keyboard.
// Otomatis: kalimat berganti sendiri setelah semua suku kata menyala dan jeda.
// Panahnya tampil di kedua mode; pada mode Otomatis ketukannya mempercepat. Pilihannya ada di panel Pengaturan.
const MODE='kiko-mode'
// Panah muncul sedikit setelah kalimatnya, supaya ketukan ganda tidak melompati kalimat dan gerak tokoh sempat terlihat.
const JEDA_PANAH=1200
let automatic=localStorage.getItem(MODE)==='otomatis',waiting=null,turnTimer,arrowTimer
// Dipanggil saat kalimat tampil. ms: jeda sebelum fn pada mode otomatis.
function offer(fn,ms=0){
 waiting={fn,ms,read:false}
 arrowTimer=setTimeout(showArrow,JEDA_PANAH)
}
function showArrow(){$('maju').hidden=!waiting}
// Dipanggil saat semua suku kata sudah menyala.
function readDone(){
 if(!waiting)return
 waiting.read=true
 if(automatic)turnTimer=setTimeout(proceed,waiting.ms)
}
// Suara kalimat sedang diputar: mode otomatis menunggu sampai readDone dipanggil lagi. Panahnya tetap ada.
function holdTurn(){if(waiting)waiting.read=false;if(automatic)clearTimeout(turnTimer)}
function dropTurn(){clearTimeout(turnTimer);clearTimeout(arrowTimer);waiting=null;$('maju').hidden=true}
function proceed(){const w=waiting;if(!w)return;stop();w.fn()}
function setMode(on){
 automatic=on;localStorage.setItem(MODE,on?'otomatis':'manual');markMode()
 // Pilihan baru langsung berlaku untuk kalimat yang sedang tampil.
 clearTimeout(turnTimer);showArrow()
 if(on&&waiting?.read)turnTimer=setTimeout(proceed,waiting.ms)
}
// Spasi, panah kanan, atau PageDown (penunjuk presentasi) sama dengan mengetuk panah, selama panahnya terlihat.
const TOMBOL_MAJU=[' ','ArrowRight','PageDown']
let tabbing=false
addEventListener('pointerdown',()=>{tabbing=false},{capture:true})
addEventListener('keydown',e=>{
 if(e.key==='Tab')tabbing=true
 if(!TOMBOL_MAJU.includes(e.key)||e.repeat||$('maju').hidden||!menuBoard.hidden||!soundBoard.hidden||document.querySelector('dialog[open]'))return
 // Tombol lain yang dipilih dengan Tab tetap bekerja seperti biasa.
 if(tabbing&&e.target!==$('maju')&&e.target.matches?.('button'))return
 e.preventDefault();proceed()
})
function markMode(){$('mode-manual').setAttribute('aria-pressed',!automatic);$('mode-otomatis').setAttribute('aria-pressed',automatic)}
$('maju').innerHTML=svg('lanjut');$('maju').onclick=()=>{if(!$('maju').hidden)proceed()}
$('mode-manual').insertAdjacentHTML('afterbegin',svg('lanjut'));$('mode-manual').onclick=()=>setMode(false)
$('mode-otomatis').insertAdjacentHTML('afterbegin',svg('play'));$('mode-otomatis').onclick=()=>setMode(true)
markMode()
