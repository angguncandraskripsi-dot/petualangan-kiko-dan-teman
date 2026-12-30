'use strict'
// Lencana hewan tiap cerita (tempat bertanda lencana di daftar-cerita.js). Lencana didapat setelah mini game hewan itu selesai (record() di tantangan.js),
// tersimpan di peramban, dan hanya dihapus oleh MAIN BARU. Tampil di peta dan di ringkasan adegan 6.
const badgeList=c=>c.tempat.filter(t=>t[3]).map(([kode,nama,gambar])=>[kode[0],nama,gambar.replace(/^kepala\/|\.webp$/g,'')])
const LENCANA=Object.fromEntries(CERITA.flatMap(badgeList).map(([kode,...isi])=>[kode,isi]))
const badgesOf=c=>badgeList(c).filter(([kode])=>badges.has(kode)).length
const LENCANA_SIMPAN='kiko-lencana'
const badges=new Set(JSON.parse(localStorage.getItem(LENCANA_SIMPAN)||'[]'))
function badgeImage(code){const face=LENCANA[code][1];return face?'<i style="background-image:url('+root+'kepala/'+face+'.webp)"></i>':'<i></i>'}
// Mengembalikan true bila adegan itu memberi lencana.
function earnBadge(scene){
 const code=scene.split('-')[0]
 if(!LENCANA[code])return false
 badges.add(code);localStorage.setItem(LENCANA_SIMPAN,JSON.stringify([...badges]))
 return true
}
function forgetBadges(){badges.clear();localStorage.removeItem(LENCANA_SIMPAN)}
// Ringkasan setelah kalimat terakhir adegan 6: bacaan anak (umpan-balik.js), jejak kaki permainan ini, dan lencana cerita ini.
function showSummary(box){
 const total=solved.size*JEJAK_HADIAH,panel=document.createElement('div'),my=session,words=wordList(),story=storyNow(),own=badgeList(story)
 panel.className='ringkasan';panel.setAttribute('role','img')
 panel.setAttribute('aria-label',(words?'Kamu bisa baca '+wordsRead().map(w=>w.suku.replaceAll('·','')).join(', ')+'. ':'')+total+' jejak kaki, '+badgesOf(story)+' dari '+own.length+' lencana')
 panel.innerHTML=(words?'<h3>'+STORY.seruan.tamat+'</h3><div class="bacaan">'+words+'</div>':'')+'<div class="hadiah"><div class="jumlah">'+svg('jejak')+'<b>0</b></div>'
  +own.map(([code],i)=>'<span class="lencana'+(badges.has(code)?' dapat':'')+'" style="--tunda:'+(1.2+i*.35)+'s">'+badgeImage(code)+'</span>').join('')+'</div>'
 box.append(panel);confetti(3);if(words)shout('tamat')
 const count=panel.querySelector('b')
 // Jejak kaki dihitung satu per satu, lalu lencana muncul bergantian.
 for(let n=1;n<=total;n++)setTimeout(()=>{if(panel.isConnected&&session===my)count.textContent=n},300+n*70)
 if(total)sfxLater(300+total*70,'ding',.5)
}
