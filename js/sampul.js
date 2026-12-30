'use strict'
// Halaman pembuka: judul, tiga tokoh, dan bar selagi aset dimuat. Setelah siap, bar berganti tombol MAIN.
// Browser menahan suara sampai layar disentuh. Ketukan MAIN membukanya, jadi suara pembuka dan musik pasti berbunyi di menu.
const LAMA_SAMPUL=1200,coverBar=$('sampul-bar')
function showMain(){
 if(!$('masuk').hidden)return
 clearInterval(coverTimer);coverBar.hidden=true;$('masuk').hidden=false
}
const coverStart=performance.now(),coverTimer=setInterval(()=>{
 const time=performance.now()-coverStart,part=Math.min(time/LAMA_SAMPUL,loaded/loadWaits.length)
 coverBar.style.setProperty('--isi',part);coverBar.setAttribute('aria-valuenow',Math.round(part*100))
 // Aset yang macet tidak boleh menahan anak di halaman ini.
 if(part>=1||time>BATAS_MUAT)showMain()
},50)
function enterMenu(){
 if($('sampul').hidden)return
 showMain();$('sampul').hidden=true;startMusic();greet()
}
$('masuk').onclick=enterMenu
// Tombol kembali di menu awal: ke halaman pembuka, tanpa memuat ulang. MAIN membuka menu lagi.
$('ke-sampul').insertAdjacentHTML('afterbegin',svg('mundur'))
$('ke-sampul').onclick=()=>{closeSound();stopMenuVoice();stopMusic();$('sampul').hidden=false}
