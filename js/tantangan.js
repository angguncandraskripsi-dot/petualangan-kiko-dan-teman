'use strict'
// Mini game membaca di dalam adegan. Isinya berasal dari "tantangan" di story.js.
// Jenis "susun": suku kata berurutan (2, 4). "pilih": satu kata (3a, 3b).
// "kalimat": satu kalimat di dalam gelembung (5a, 5b).
// Jawaban benar menjadi sebab kejadian berikutnya di cerita (hasil di MAIN).
// Jawaban benar dirayakan dengan kertas warna-warni (konfeti.js). Tidak ada bunyi gagal, batas waktu, atau pengurangan poin.
const JEJAK_HADIAH=3
// daun: titik tengah atas daun jawaban, di setengah bawah layar dan tidak menutupi tokoh.
// mulai: keadaan tokoh saat mini game dibuka. hasil: akibat jawaban benar, digerakkan sebelum kalimatnya dibacakan.
const MAIN={
 '02':{
  daun:[[430,610],[1340,610],[1650,595]],
  mulai:()=>{kiko.flip=false;kikoDo('menangis')},
  // Setelah suku kata pertama terpasang, Kiko berhenti menangis dan menoleh.
  langkah:()=>kikoDo('menoleh',{hold:true}),
  hasil:()=>{kiko.rest='tenang';kikoDo('tatap')}
 },
 '03a':{
  daun:[[165,600],[425,680],[1600,630]],
  mulai:()=>kikoDo('tenang'),
  hasil:bootFix
 },
 '03b':{
  daun:[[190,610],[530,660],[1690,620]],
  mulai:()=>{friendFace('bubu',true);kikoDo('tenang')},
  hasil:()=>friendFace('bubu',false)
 },
 '04':{
  daun:[[470,690],[980,710],[1490,690]],
  mulai:()=>kikoDo('tenang'),
  hasil:()=>{standSign(true);kikoDo('tenang')}
 },
 // 5a dan 5b: akibatnya adalah kalimat cerita berikutnya (gelembung mendorong, kuda nil bersin).
 '05a':{daun:[[240,570],[715,630],[1690,600]]},
 '05b':{daun:[[225,640],[620,540],[1010,640]]}
}
let game=null
// Tantangan yang selesai pada permainan ini; setiap tantangan bernilai 3 jejak kaki.
// helped: tantangan yang jawabannya baru benar setelah petunjuk, untuk umpan balik akhir (umpan-balik.js).
const solved=new Set(),helped=new Set()
function resetSolved(){solved.clear();helped.clear()}
function shuffle(list){
 const out=[...list]
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out
}
// Menghapus mini game dari layar (selesai, dilewati guru, atau pindah kalimat/adegan).
function endGame(){
 if(!game)return
 game=null;stage.classList.remove('bermain');$('tantangan').replaceChildren()
}
// Memulai mini game bila tempatnya cocok: at = nomor kalimat yang baru selesai, atau 'pilihan' (setelah papan diketuk).
// done dipanggil setelah selesai; false bila tidak ada mini game di sini.
function startGame(scene,at,done){
 const a=scenes[scene],t=a.tantangan
 if(!t?.jenis||t.setelah!==at)return false
 stop();endGame()
 const box=$('tantangan'),code=scene.split('-')[0]
 const g=game={step:0,wrong:0,helped:false,badge:false,done,say:null}
 stage.classList.add('bermain');$('titik').replaceChildren()
 box.innerHTML='<div class="jejak-poin">'+svg('jejak')+'<b>'+solved.size*JEJAK_HADIAH+'</b></div>'
  +'<div class="papan-nama '+t.jenis+'">'+t.jawaban.map(()=>'<span></span>').join('')+'</div>'
 shuffle(t.opsi).forEach((label,i)=>{
  const b=document.createElement('button'),[x,y]=MAIN[code].daun[i]
  b.className='suku '+t.jenis;b.textContent=label;b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--tunda',i*.15+'s')
  b.onclick=()=>pick(g,b,label);box.append(b)
 })
 markSlot()
 if(kiko&&!kiko.walking)MAIN[code].mulai?.()
 say(g,t.perintah,'perintah')
 return true
}
// after (kalimat baca bersama dan hasil) menunggu tombol panah pada mode manual.
// Kalimat mini game disimpan agar tombol Ulangi dan penutupan menu menampilkan bagian yang sama.
// delay memberi waktu gerak tampil lebih dulu.
// name: bagian mini game, untuk mencari suaranya (mis. 03a-perintah).
function say(g,k,name,after,delay=0){
 const key=id.split('-')[0]+'-'+name
 g.say=()=>speak(k,key,after)
 if(delay)later(g.say,delay);else g.say()
}
function markSlot(){
 $('tantangan').querySelectorAll('.papan-nama span').forEach((s,i)=>s.classList.toggle('giliran',i===game.step))
}
function pick(g,b,label){
 const t=scenes[id].tantangan
 if(game!==g||g.step>=t.jawaban.length)return
 if(label===t.jawaban[g.step])place(g,b,label)
 else miss(g,b,label)
}
// Salah pertama: daun meredup, petunjuk tampil, dan kotak umpan balik menyebut pilihan anak. Salah kedua: daun yang benar berdenyut.
function miss(g,b,label){
 const t=scenes[id].tantangan
 g.wrong++;g.helped=true;b.classList.add('redup');b.disabled=true
 feedback(g.wrong>1?'tuntun':t.jenis==='kalimat'?'belumKalimat':'belum',label)
 if(g.wrong>1)for(const s of $('tantangan').querySelectorAll('.suku'))s.classList.toggle('tuntun',s.textContent===t.jawaban[g.step])
 hint(g)
}
function hint(g){say(g,scenes[id].tantangan.petunjuk[g.step],'petunjuk-'+(g.step+1))}
// Benar: daun terbang ke papan nama, lalu daun yang tadi meredup bisa dipilih lagi.
function place(g,b,label){
 const box=$('tantangan'),slot=box.querySelectorAll('.papan-nama span')[g.step],t=scenes[id].tantangan
 b.disabled=true;b.classList.remove('tuntun');b.classList.add('terbang')
 const board=slot.parentElement
 const dx=board.offsetLeft+slot.offsetLeft+slot.offsetWidth/2-(b.offsetLeft+b.offsetWidth/2)
 const dy=board.offsetTop+slot.offsetTop+slot.offsetHeight/2-(b.offsetTop+b.offsetHeight/2)
 sfx('swoosh',.4)
 b.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale(.8)'}],{duration:500,easing:'ease-in-out',fill:'forwards'})
 const hinted=g.wrong>0
 g.step++;g.wrong=0
 for(const s of box.querySelectorAll('.redup')){s.classList.remove('redup');s.disabled=false}
 markSlot();dropFeedback()
 const last=g.step===t.jawaban.length
 if(last){record(g);stop();box.querySelectorAll('.suku:not(.terbang)').forEach(s=>s.classList.add('gugur'))}
 setTimeout(()=>{
  if(game!==g)return
  b.remove();slot.textContent=label;slot.classList.add('isi');sfx('ding',.5)
  if(last){win(g);return}
  if(kiko&&!kiko.walking)MAIN[id.split('-')[0]].langkah?.()
  // Petunjuk lama sudah tidak berlaku; ganti dengan petunjuk suku kata berikutnya.
  if(hinted)hint(g)
 },500)
}
// Hasil dicatat begitu jawaban lengkap, supaya tidak hilang bila guru mengetuk Lanjut sebelum hadiahnya tampil.
// Bintang yang pernah didapat tetap ada walau mini game dimainkan ulang.
function record(g){
 const starred=solved.has(id)&&!helped.has(id)
 solved.delete(id);solved.add(id)
 if(g.helped&&!starred)helped.add(id);else helped.delete(id)
 g.badge=earnBadge(id);saveProgress()
}
// Selesai: jawaban dibaca bersama, akibatnya terjadi di cerita, tiga jejak kaki didapat, lalu cerita berlanjut.
// Tanpa "baca" atau "pujian", kalimat cerita berikutnya yang menceritakan hasilnya.
function win(g){
 const t=scenes[id].tantangan,code=id.split('-')[0]
 $('tantangan').querySelector('.papan-nama').classList.add('jadi')
 feedback('benar');confetti()
 const close=()=>{endGame();g.done()}
 const finish=()=>{
  if(kiko&&!kiko.walking)MAIN[code].hasil?.()
  reward(g)
  if(t.pujian)say(g,t.pujian,'pujian',close,1200)
  else{g.say=close;later(close,2000)}
 }
 if(t.baca)say(g,t.baca,'baca',finish)
 else{g.say=finish;later(finish,900)}
}
function reward(g){
 const box=$('tantangan'),count=box.querySelector('.jejak-poin'),total=solved.size*JEJAK_HADIAH
 for(let i=0;i<JEJAK_HADIAH;i++){
  const p=document.createElement('div');p.className='jejak-baru';p.innerHTML=svg('jejak')
  p.style.animationDelay=i*.3+'s';p.onanimationend=()=>p.remove();box.append(p)
 }
 // Mini game hewan juga memberi lencana hewan itu.
 if(g.badge){
  const l=document.createElement('div');l.className='lencana dapat lencana-baru';l.innerHTML=badgeImage(id.split('-')[0])
  l.onanimationend=e=>{if(e.target===l)l.remove()};box.append(l)
 }
 sfx('ding',.6)
 count.querySelector('b').textContent=total;count.classList.add('tambah')
}
// Tombol Lanjut di menu guru melewati mini game.
function skipGame(){const g=game;endGame();g.done()}
