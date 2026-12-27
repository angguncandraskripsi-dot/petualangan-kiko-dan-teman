'use strict'
// Pergantian kalimat. Manual (awal): setelah kalimat selesai dibaca, cerita menunggu tombol panah diketuk.
// Otomatis: kalimat berganti sendiri setelah jeda. Pilihannya ada di panel Pengaturan dan disimpan di peramban.
const MODE='kiko-mode'
let automatic=localStorage.getItem(MODE)==='otomatis',waiting=null
// Dipanggil saat satu kalimat selesai. ms: jeda sebelum fn pada mode otomatis.
function turn(fn,ms=0){
 waiting={fn,ms};clearTimeout(autoTimer)
 $('maju').hidden=automatic
 if(automatic)later(proceed,ms)
}
function dropTurn(){waiting=null;$('maju').hidden=true}
function proceed(){const w=waiting;if(!w)return;dropTurn();w.fn()}
function setMode(on){
 automatic=on;localStorage.setItem(MODE,on?'otomatis':'manual');markMode()
 // Pilihan baru langsung berlaku untuk kalimat yang sedang menunggu.
 if(waiting)turn(waiting.fn,waiting.ms)
}
function markMode(){$('mode-manual').setAttribute('aria-pressed',!automatic);$('mode-otomatis').setAttribute('aria-pressed',automatic)}
$('maju').innerHTML=svg('lanjut');$('maju').onclick=proceed
$('mode-manual').insertAdjacentHTML('afterbegin',svg('lanjut'));$('mode-manual').onclick=()=>setMode(false)
$('mode-otomatis').insertAdjacentHTML('afterbegin',svg('play'));$('mode-otomatis').onclick=()=>setMode(true)
markMode()
