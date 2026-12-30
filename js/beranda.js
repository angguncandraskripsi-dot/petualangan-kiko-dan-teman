'use strict'
// Menu awal: muka Kiko menangis, PLAY, LANJUTKAN, Peta, Lencana, dan halaman untuk guru.
// Selagi menu terbuka, aset lain dimuat diam-diam (muat.js).
const MUKA={n:26,cols:7,w:621,h:516},infoBoard=$('info')
let mukaFrame=0
setInterval(()=>{
 if(!stage.classList.contains('beranda'))return
 mukaFrame=(mukaFrame+1)%MUKA.n
 $('muka').style.backgroundPosition=-(mukaFrame%MUKA.cols)*MUKA.w+'px '+-Math.floor(mukaFrame/MUKA.cols)*MUKA.h+'px'
},1000/12)
// Dipanggil setiap kali layar awal tampil (alur.js).
function openHome(){
 closeStories()
 $('lanjutkan').hidden=!savedProgress()
 const open=CERITA.filter(c=>c.mulai)
 $('buka-lencana').querySelector('b').textContent=open.reduce((n,c)=>n+badgesOf(c),0)+'/'+open.reduce((n,c)=>n+badgeList(c).length,0)
}
const card=(picture,title,text='')=>'<div class="kartu"><div class="gambar">'+picture+'</div><b>'+title+'</b>'+(text?'<span>'+text+'</span>':'')+'</div>'
const INFO={
 lencana:c=>['Lencana '+c.nama+(c.mulai?'':chipSoon()),'<div class="kartu-deret'+(c.mulai?'':' terkunci')+'">'+badgeList(c).map(([code,name])=>{
  const won=badges.has(code)
  return card('<span class="lencana'+(won?' dapat':'')+'">'+badgeImage(code)+(c.mulai?'':svg('gembok'))+'</span>',name,!c.mulai?'Terkunci':won?'Sudah dapat!':'Bantu '+name+' dulu!')
 }).join('')+'</div>'],
 cara:()=>['Cara Main','<div class="kartu-deret">'
  +card('<i class="kepala"></i>','Anak membaca','Baca keras-keras. Mau dengar? Ketuk pengeras suara.')
  +card('<em class="panah-tanda">'+svg('lanjut')+'</em>','Ibu guru ketuk panah','Setelah anak selesai membaca.')
  +card('<em class="tanda kuning-tanda">'+svg('jejak')+'</em><em class="tanda hijau-tanda">'+svg('suara')+'</em>','Pilih jalan','Ketuk satu papan.')
  +card('<em class="daun-kecil">Ki</em><em class="daun-kecil">ko</em>','Ketuk jawaban','Salah tidak apa-apa. Ada petunjuk.')+'</div>'],
 tujuan:()=>['Tujuan','<p>Membantu anak yang baru belajar membaca, bersama guru di kelas.</p><div class="kartu-deret tangga">'
  +card('Ki·ko','Mudah','Merangkai suku kata.')+card('bu·nga','Sedang','Membaca kata.')+card('Mengapa?','Susah','Memahami cerita.')
  +'</div><p>Setiap anak memilih cerita yang pas untuknya. Cerita Sedang dan Susah segera hadir.</p>'],
 tentang:()=>{
  const t=TENTANG,isi=(v,kosong)=>v||'<em class="kosong">'+kosong+'</em>'
  return ['Tentang','<div class="pembuat"><div class="foto"'+(t.foto?' style="background-image:url('+t.foto+')"':'')+'>'+(t.foto?'':'Foto')+'</div><div>'
   +'<h3>'+isi(t.nama,'Nama pembuat')+'</h3><p>'+isi(t.peran,'Program studi dan kampus')+'</p><p>'+isi(t.bio,'Bio singkat, 2–3 kalimat.')+'</p>'
   +'<p>Pembimbing: '+isi(t.pembimbing,'belum diisi')+'<br>Pengisi suara: '+isi(t.suara,'belum diisi')+'</p></div></div>'
   +'<p class="kredit">'+t.kredit.join('<br>')+'</p>']
 }
}
// story hanya dipakai halaman Lencana: cerita yang tombolnya dipilih.
function openInfo(kind,story=storyNow()){
 const [title,html]=INFO[kind](story)
 $('judul-info').innerHTML=title;$('isi-info').innerHTML=html
 $('perbarui').hidden=$('hapus-data').hidden=kind!=='tentang'
 $('tab-lencana').hidden=kind!=='lencana';storyTabs($('tab-lencana'),story,c=>openInfo('lencana',c))
 closeSound();if(!infoBoard.open)infoBoard.showModal()
}
for(const b of document.querySelectorAll('[data-info]'))b.onclick=()=>openInfo(b.dataset.info)
$('tutup-info').onclick=()=>infoBoard.close()
$('peta-awal').onclick=()=>{closeSound();drawMap();$('peta').showModal()}
$('play').onclick=openStories
$('lanjutkan').onclick=()=>enterStory(continueStory)
// Menu guru: kembali ke menu awal. Cerita yang belum tamat tetap tersimpan.
$('ke-beranda').onclick=()=>{stop();leaving=false;trail=[];id=STORY.awal;line=0;showScene()}
