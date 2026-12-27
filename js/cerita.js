'use strict'
// Halaman pilih cerita setelah PLAY: Mudah, Sedang, Susah. Semua bebas dipilih.
// Cerita baru: isi "mulai" dengan fungsi yang membuka ceritanya. Tanpa "mulai", kartunya tampil sebagai "Segera hadir".
const CERITA=[
 {tingkat:'Mudah',judul:'Bantu Kiko Pulang',isi:'Kata pendek',gambar:'kiko',mulai:()=>enterStory(()=>{trail=[];resetSolved();go(scenes[STORY.awal].pilihan.PLAY)})},
 {tingkat:'Sedang',judul:'Cerita Bebek',isi:'Kata lebih panjang',gambar:'bebek'},
 {tingkat:'Susah',judul:'Cerita Bubu',isi:'Kalimat panjang',gambar:'bubu'}
]
// Ketukan ganda pada PLAY tidak boleh langsung memilih kartu yang muncul di bawah jari.
const JEDA_PILIH=450
let storiesAt=0
function openStories(){closeSound();notice('');storiesAt=performance.now();stage.classList.add('pilih-cerita')}
function closeStories(){notice('');stage.classList.remove('pilih-cerita')}
CERITA.forEach((c,i)=>{
 const b=document.createElement('button')
 b.className='kartu-cerita '+c.tingkat.toLowerCase()+(c.mulai?'':' segera')
 b.innerHTML='<i style="background-image:url('+root+'kepala/'+c.gambar+'.webp)"></i><b>'+c.judul+'</b><span>'+(c.mulai?c.isi:'Segera hadir')+'</span>'
  +'<em>'+c.tingkat+'<small aria-hidden="true">'+CERITA.map((_,n)=>'<u class="'+(n<=i?'isi':'')+'"></u>').join('')+'</small></em>'
 b.onclick=()=>{
  if(performance.now()-storiesAt<JEDA_PILIH)return
  if(c.mulai)c.mulai();else notice(c.judul+' segera hadir.')
 }
 $('daftar-cerita').append(b)
})
$('tutup-cerita').insertAdjacentHTML('afterbegin',svg('mundur'))
$('tutup-cerita').onclick=closeStories
