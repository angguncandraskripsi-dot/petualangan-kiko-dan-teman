'use strict'
// Umpan balik mini game untuk anak. Langsung: kotak di kanan papan jawaban saat anak memilih.
// Akhir: daftar bacaan di papan ringkasan adegan 6 (showSummary di lencana.js).
// Kata "salah" tidak dipakai; kotak menyebut pilihan anak, menyemangati, menuntun, lalu memuji.
// Tulisannya dari "seruan" di story.js, dan suaranya berbunyi sendiri seperti efek suara (shout di suara-kalimat.js).
function feedbackRows(kind,label){
 const rows=STORY.seruan[kind].split(/(?<=!) /)
 // Pilihan berupa kalimat terlalu panjang untuk disebut ulang di dalam kotak, jadi hanya kata yang disebut.
 return kind==='belum'?['Itu '+label+'.',...rows]:rows
}
function feedback(kind,label){
 dropFeedback()
 const box=document.createElement('div'),face=LENCANA[id.split('-')[0]]?.[1]||'kiko'
 box.className='umpan '+kind;box.setAttribute('role','status')
 box.innerHTML=kind==='benar'?'<em class="bintang-kata"></em>':'<i style="background-image:url('+root+'kepala/'+face+'.webp)"></i>'
 const text=document.createElement('div')
 for(const part of feedbackRows(kind,label)){const row=document.createElement('p');row.textContent=part;text.append(row)}
 box.append(text);$('tantangan').append(box);shout(kind)
}
function dropFeedback(){cheer.pause();$('tantangan').querySelector('.umpan')?.remove()}
// Bacaan tiap langkah pada permainan ini. Bila kedua cabang pernah dimainkan, yang terakhir dipakai.
function wordsRead(){
 const steps=new Map()
 for(const scene of solved)steps.set(scene.slice(0,2),scene)
 return [...steps].sort(([a],[b])=>a.localeCompare(b)).map(([,scene])=>({suku:scenes[scene].tantangan.bacaan,dibantu:helped.has(scene)}))
}
// Bintang: dijawab benar langsung. Tanda ulang dan suku kata: tadi dibantu, ajak anak membacanya sekali lagi.
function wordList(){
 return wordsRead().map(w=>w.dibantu?'<span class="lagi">'+svg('putar')+w.suku+'</span>':'<span><em class="bintang-kata"></em>'+w.suku.replaceAll('·','')+'</span>').join('')
}
