'use strict'
// Tombol pengeras suara: sakelar yang awalnya mati, jadi anak membaca sendiri lebih dulu.
// Diketuk sekali: kalimat yang tampil dan kalimat-kalimat berikutnya dibacakan. Diketuk lagi: berhenti.
// Tombolnya muncul bila suara kalimat itu ada di daftar-suara.js dan teksnya masih sama dengan yang dibacakan.
const VOICE_DIR='assets/audio/kalimat/',voice=new Audio(),cheer=new Audio()
// Kecepatan membaca, diatur dari panel Pengaturan (suara.js). 1 = kecepatan rekaman; awalnya lebih pelan untuk pembaca pemula.
let voiceSpeed=Number(localStorage.getItem('kiko-tempo'))||.8
let voiceLine=null,listening=false
// Dipanggil speak() (alur.js). finish: menyalakan kalimat utuh dan melanjutkan giliran, dijalankan setelah suara selesai.
// Hasil true berarti kalimat langsung dibacakan, sehingga sorotan tanpa suara tidak diperlukan.
function offerVoice(k,key,parts,token,finish){
 const [text,starts]=SUARA_KALIMAT[key]||[]
 if(text!==k.teks||starts.length!==parts.length){voiceLine=null;return false}
 voiceLine={key,parts,token,finish,starts,playing:false}
 voice.src=VOICE_DIR+key+'.mp3';$('dengar').hidden=false
 if(listening)hear()
 return listening
}
// Seruan umpan balik ("Luar biasa! Kamu bisa!") adalah efek suara: berbunyi sendiri walau pengeras suara mati,
// kecepatannya selalu normal, dan kerasnya mengikuti penggeser Efek. Kalimat menunggu seruannya selesai.
function shout(kind){
 const key='seru-'+kind;if(SUARA_KALIMAT[key]?.[0]!==STORY.seruan[kind])return
 cheer.src=VOICE_DIR+key+'.mp3';cheer.volume=volume.efek
 cheer.play().catch(e=>{if(e.name!=='AbortError')cheer.onended?.()})
}
function dropVoice(){voice.pause();$('dengar').hidden=true;$('dengar').classList.remove('berbunyi')}
// Saat papan pilihan tampil, juga setelah menu ditutup, kalimatnya tidak diulang tetapi tetap bisa didengar.
function restoreVoice(){if(voiceLine){voiceLine.token=track;voiceLine.playing=false;$('dengar').hidden=false}}
// Menyelesaikan kalimat satu kali. Bila papan pilihan sudah tampil, giliran tidak dijalankan lagi.
function endVoice(v){
 if(!v.playing)return
 v.playing=false;$('dengar').classList.remove('berbunyi')
 if(!v.chosen)v.finish()
}
function hear(){
 const v=voiceLine;if(!v||v.token!==track)return
 v.chosen=stage.classList.contains('memilih');v.playing=true
 cancelAnimationFrame(glow);holdTurn();if(!v.chosen)clearTimeout(autoTimer)
 $('teks').classList.remove('utuh');for(const p of v.parts)p.classList.remove('aktif')
 sample.pause();voice.volume=volume.menu;voice.playbackRate=voiceSpeed;voice.currentTime=0
 const current=()=>v.playing&&v.token===track
 const begin=()=>{cheer.onended=null;if(current())playVoice(v,current)}
 if(cheer.paused||cheer.ended)begin();else cheer.onended=begin
}
function playVoice(v,current){
 voice.play().then(()=>{
  if(!current())return
  $('dengar').classList.add('berbunyi')
  sweep(v.parts,v.token,voice.duration,()=>voice.ended?Infinity:voice.currentTime,()=>endVoice(v),v.starts)
 }).catch(e=>{
  // AbortError: putaran ini dihentikan oleh ketukan berikutnya, bukan kegagalan.
  if(e.name!=='AbortError'&&current()){notice('Suara belum bisa diputar.');endVoice(v)}
 })
}
function setListening(on){
 listening=on;$('dengar').setAttribute('aria-pressed',on)
 if(on){hear();return}
 voice.pause();cancelAnimationFrame(glow)
 $('teks').querySelector('.aktif')?.classList.remove('aktif')
 if(voiceLine?.token===track)endVoice(voiceLine)
}
$('dengar').innerHTML=svg('ulang');$('dengar').setAttribute('aria-pressed',false)
$('dengar').onclick=()=>setListening(!listening)
