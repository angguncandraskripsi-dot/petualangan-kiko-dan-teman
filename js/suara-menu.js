'use strict'
// Suara pembuat di menu awal. Suara kalimat cerita ada di suara-kalimat.js.
// Mengganti rekamannya: timpa assets/audio/menu.mp3. Kosongkan SUARA_MENU untuk mematikannya.
const SUARA_MENU='assets/audio/menu.mp3'
const menuVoice=SUARA_MENU?new Audio(SUARA_MENU):null
// Penggeser Suara mengatur suara menu ini dan suara kalimat (suara-kalimat.js).
$('vol-menu').parentElement.hidden=!menuVoice&&!Object.keys(SUARA_KALIMAT).length
let heard=false
// Dipanggil muat.js begitu game selesai dimuat, dan saat menu diketuk.
function greet(){
 if(!menuVoice||!stage.classList.contains('beranda')||stage.classList.contains('memuat'))return
 menuVoice.volume=volume.menu;menuVoice.currentTime=0
 menuVoice.play().then(()=>{heard=true},()=>{})
}
if(menuVoice){
 // Browser bisa menahan suara sampai layar disentuh, jadi yang tertahan diputar pada ketukan pertama di menu.
 // PLAY, LANJUTKAN, dan halaman pilih cerita tidak memulainya, dan menghentikannya bila sedang berbunyi.
 document.addEventListener('click',e=>{
  if(e.target.closest('#play,#lanjutkan,#pilih-cerita'))stopMenuVoice()
  else if(!heard)greet()
 },{capture:true})
 // Muka Kiko diketuk: diputar lagi.
 $('muka').addEventListener('click',()=>{if(heard)greet()})
}
function stopMenuVoice(){menuVoice?.pause()}
