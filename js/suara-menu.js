'use strict'
// Suara pembuat di menu awal. Suara kalimat cerita ada di suara-kalimat.js.
// Mengganti rekamannya: timpa assets/audio/menu.mp3. Kosongkan SUARA_MENU untuk mematikannya.
const SUARA_MENU='assets/audio/menu.mp3'
const menuVoice=SUARA_MENU?new Audio(SUARA_MENU):null
// Penggeser Suara mengatur suara menu ini dan suara kalimat (suara-kalimat.js).
$('vol-menu').parentElement.hidden=!menuVoice&&!Object.keys(SUARA_KALIMAT).length
// Dipanggil saat MAIN diketuk di halaman pembuka (sampul.js) dan saat muka Kiko diketuk.
function greet(){
 if(!menuVoice||!stage.classList.contains('beranda')||stage.classList.contains('memuat'))return
 menuVoice.volume=volume.menu;menuVoice.currentTime=0
 menuVoice.play().catch(()=>{})
}
function stopMenuVoice(){menuVoice?.pause()}
$('muka').addEventListener('click',greet)
// PLAY, LANJUTKAN, dan memilih cerita menghentikannya.
document.addEventListener('click',e=>{if(e.target.closest('#play,#lanjutkan,#pilih-cerita'))stopMenuVoice()},{capture:true})
