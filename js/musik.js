'use strict'
// Musik latar pelan, berulang sejak MAIN diketuk (sampul.js). Kerasnya diatur penggeser Musik di Pengaturan.
// Selama ada suara yang bicara, musik dipelankan lagi supaya kalimatnya jelas.
const music=new Audio('assets/audio/musik.mp3'),MUSIK_KERAS=.5,MUSIK_SAAT_BICARA=.35
music.loop=true;music.preload='auto'
const speakers=[voice,cheer,menuVoice].filter(Boolean)
let musicOn=false
function setMusic(){
 const talking=speakers.some(s=>!s.paused&&!s.ended)
 music.volume=volume.musik*MUSIK_KERAS*(talking?MUSIK_SAAT_BICARA:1)
}
for(const s of speakers)for(const e of ['playing','pause','ended'])s.addEventListener(e,setMusic)
function startMusic(){musicOn=true;setMusic();music.play().catch(()=>{})}
function stopMusic(){musicOn=false;music.pause()}
// Tab disembunyikan atau layar dikunci: musik ikut berhenti.
document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause();else if(musicOn)startMusic()})
