'use strict'
// Panel Pengaturan: tombol roda gigi di kanan bawah membuka pilihan Manual/Otomatis (maju.js) dan penggeser suara
// (Suara = suara pembuat di menu dan suara kalimat, Musik = musik latar, Efek = SFX, Latar = suara sungai). Ketuk di batang atau geser naik-turun.
const soundBoard=$('papan-suara'),sample=new Audio()
$('ulangi').innerHTML=svg('putar')
function openSound(){
 closeMenu();soundBoard.hidden=false
 $('ulang').setAttribute('aria-expanded','true');$('ulang').classList.add('terbuka')
}
function closeSound(){
 soundBoard.hidden=true;sample.pause()
 $('ulang').setAttribute('aria-expanded','false');$('ulang').classList.remove('terbuka')
}
$('ulang').onclick=()=>soundBoard.hidden?openSound():closeSound()
// Suara sungai dan tangis (tangis.js) dipelankan selama kalimat dibacakan, supaya kalimatnya jelas terdengar.
const quiet=()=>voice.paused?1:.35
function setBackground(){river.volume=.3*volume.latar*quiet()}
voice.addEventListener('playing',setBackground);voice.addEventListener('pause',setBackground)
// Terapkan tingkat suara ke suara menu dan suara latar, lalu simpan.
function applyVolume(){
 if(menuVoice)menuVoice.volume=volume.menu
 voice.volume=volume.menu
 setBackground();setMusic()
 localStorage.setItem('kiko-volume',JSON.stringify(volume))
}
for(const kind of ['menu','musik','efek','latar']){
 const input=$('vol-'+kind)
 input.value=Math.round(volume[kind]*100)
 const show=()=>input.parentElement.style.setProperty('--isi',input.value+'%')
 show()
 input.oninput=()=>{volume[kind]=input.value/100;show();applyVolume()}
 // Contoh bunyi setelah penggeser dilepas, supaya guru langsung mendengar hasilnya.
 input.onchange=()=>{if(kind==='efek')sfx('ding',.6);if(kind==='latar'&&river.paused){river.currentTime=0;river.play().catch(()=>{});setTimeout(()=>ambience(placeOf(id)),1500)}}
}
applyVolume()
// Kecepatan suara kalimat: berlaku langsung, juga di tengah kalimat. Setelah dilepas, satu kalimat contoh dibacakan
// kecuali suara cerita sedang berbunyi. Penggesernya tampil bila suara kalimat sudah terpasang.
const tempo=$('tempo'),SAMPLE_LINE=Object.keys(SUARA_KALIMAT)[1]
function showTempo(){tempo.style.setProperty('--isi',(tempo.value-tempo.min)/(tempo.max-tempo.min)*100+'%')}
tempo.parentElement.hidden=!SAMPLE_LINE
tempo.value=Math.round(voiceSpeed*100);showTempo()
tempo.oninput=()=>{voiceSpeed=tempo.value/100;localStorage.setItem('kiko-tempo',voiceSpeed);voice.playbackRate=sample.playbackRate=voiceSpeed;showTempo()}
tempo.onchange=()=>{
 if(!voice.paused)return
 sample.src=VOICE_DIR+SAMPLE_LINE+'.mp3';sample.volume=volume.menu;sample.playbackRate=voiceSpeed;sample.play().catch(()=>{})
}
