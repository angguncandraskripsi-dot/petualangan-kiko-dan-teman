'use strict'
// Daftar tiga cerita: dipakai halaman pilih cerita (cerita.js), peta (peta.js), dan lencana (lencana.js).
// Cerita tanpa "mulai" masih terkunci: kartunya, petanya, dan lencananya tampil dengan gembok dan "Segera hadir".
// Untuk membuka cerita baru, isi "mulai" dengan fungsi yang membukanya. Peta dan lencananya ikut terbuka.
// Kode tempat = awalan nama adegan sebelum tanda "-" (03a-bebek → 03a). Cerita Bebek dan Bubu memakai awalan
// bebek/ dan bubu/ (mis. bebek/03a-merah), supaya simpanannya tidak tercampur dengan cerita Kiko.
// Setiap tempat: [kode, nama, gambar, lencana?]. Urutan: awal, cabang 1 atas, bawah, tengah, cabang 2 atas, bawah, akhir.
const CERITA=[
 {nama:'Kiko',tingkat:'Mudah',judul:'Bantu Kiko Pulang',isi:'Kata pendek',gambar:'kiko',
  mulai:()=>enterStory(()=>{trail=[];resetSolved();go(scenes[STORY.awal].pilihan.PLAY)}),
  tempat:[[['01','02'],'Hutan','hutan.png'],[['03a'],'Bebek','kepala/bebek.webp',1],[['03b'],'Bubu','kepala/bubu.webp',1],[['04'],'Sungai','sungai.png'],
   [['05a'],'Kura-kura','kepala/kurakura.webp',1],[['05b'],'Kuda nil','kepala/kudanil.webp',1],[['06'],'Desa','desa.png']]},
 {nama:'Bebek',tingkat:'Sedang',judul:'Cerita Bebek',isi:'Kata lebih panjang',gambar:'bebek',
  tempat:[[['bebek/01','bebek/02'],'Sungai','sungai.png'],[['bebek/03a'],'Kura-kura','kepala/kurakura.webp',1],[['bebek/03b'],'Bubu','kepala/bubu.webp',1],[['bebek/04'],'Pulau','sungai.png'],
   [['bebek/05a'],'Arus','sungai.png'],[['bebek/05b'],'Kuda nil','kepala/kudanil.webp',1],[['bebek/06'],'Katak','',1]]},
 {nama:'Bubu',tingkat:'Susah',judul:'Cerita Bubu',isi:'Kalimat panjang',gambar:'bubu',
  tempat:[[['bubu/01','bubu/02'],'Hutan','hutan.png'],[['bubu/03a'],'Kiko','kepala/kiko.webp',1],[['bubu/03b'],'Bebek','kepala/bebek.webp',1],[['bubu/04'],'Kura-kura','kepala/kurakura.webp',1],
   [['bubu/05a'],'Istirahat','sungai.png'],[['bubu/05b'],'Kuda nil','kepala/kudanil.webp',1],[['bubu/06'],'Panggung','hutan.png']]}
]
const codeOf=s=>s.split('-')[0]
// Cerita yang sedang dimainkan; di menu awal: cerita pertama.
const storyNow=()=>CERITA.find(c=>c.tempat.some(([kode])=>kode.includes(codeOf(id))))||CERITA[0]
const chipSoon=()=>'<span class="segera-hadir">'+svg('gembok')+'Segera hadir</span>'
// Tiga tombol pemilih cerita di baris bawah peta dan lencana.
function storyTabs(box,chosen,pick){
 box.replaceChildren(...CERITA.map(c=>{
  const b=document.createElement('button')
  b.className='tab-cerita'+(c===chosen?' kuning':'');b.setAttribute('aria-pressed',c===chosen)
  b.setAttribute('aria-label',c.judul+(c.mulai?'':', segera hadir'))
  b.innerHTML='<i style="background-image:url('+root+'kepala/'+c.gambar+'.webp)"></i>'+c.nama+(c.mulai?'':svg('gembok'))
  b.onclick=()=>pick(c)
  return b
 }))
}
