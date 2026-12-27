'use strict'
// Suara pembuat di menu awal. Suara kalimat cerita ada di suara-kalimat.js.
// Setelah rekamannya ada: simpan sebagai assets/audio/menu.mp3, lalu isi SUARA_MENU dengan 'assets/audio/menu.mp3'.
const SUARA_MENU=''
const menuVoice=SUARA_MENU?new Audio(SUARA_MENU):null
// Penggeser Suara mengatur suara menu ini dan suara kalimat (suara-kalimat.js).
$('vol-menu').parentElement.hidden=!menuVoice&&!Object.keys(SUARA_KALIMAT).length
if(menuVoice){
 let heard=false
 const greet=()=>{
  if(!stage.classList.contains('beranda')||stage.classList.contains('memuat'))return
  menuVoice.volume=volume.menu;menuVoice.currentTime=0
  return menuVoice.play().then(()=>{heard=true},()=>{})
 }
 // Browser biasanya menahan suara sampai layar disentuh, jadi yang tertahan diputar pada ketukan pertama di menu.
 greet()
 document.addEventListener('click',()=>{if(!heard)greet()},{capture:true})
 // Muka Kiko diketuk: diputar lagi.
 $('muka').addEventListener('click',()=>{if(heard)greet()})
}
function stopMenuVoice(){menuVoice?.pause()}
