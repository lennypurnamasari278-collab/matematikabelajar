(()=>{
const acak=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
document.addEventListener("DOMContentLoaded",()=>document.querySelectorAll(".kuis").forEach(mulai));
async function mulai(root){
 const {el,simpan,renderMath,base}=MB,b=root.dataset.bab;
 root.replaceChildren();
 const id=`bab${b}-kuis`;
 let data=(window.KUIS_DATA||{})[id];
 if(!data){try{const r=await fetch(`${base}data/${id}.json`);if(!r.ok)throw 0;data=await r.json()}catch{root.append(el("p",{class:"catatan",role:"alert"},"Soal tidak dapat dimuat. Jalankan node tools/bangun-bundle.js atau buka lewat server lokal."));return}}
 const soal=acak(data.soal).map(s=>({...s,urut:acak(s.opsi.map((_,i)=>i))}));
 const pesan=el("p",{class:"pesan",role:"status"});
 const form=el("form",{novalidate:""},...soal.map((s,q)=>el("fieldset",{class:"soal"},el("legend",{},`Soal ${q+1} (${s.tingkat})`),el("p",{},s.tanya),...s.urut.map((o,p)=>el("label",{class:"opsi"},el("input",{type:"radio",name:`q${q}`,value:p}),el("span",{},`${"ABCD"[p]}. ${s.opsi[o]}`))))),pesan,el("button",{class:"btn utama",type:"submit"},"Kirim Jawaban"));
 form.addEventListener("submit",e=>{e.preventDefault();
  const pil=soal.map((_,q)=>{const c=form.querySelector(`input[name=q${q}]:checked`);return c?+c.value:-1});
  const x=pil.indexOf(-1);
  if(x>=0){pesan.textContent=`Soal ${x+1} belum dijawab. Jawab semua soal dulu.`;return}
  hasil(pil)});
 root.append(el("h3",{},data.judul||"Kuis akhir bab"),el("p",{class:"meta"},`${soal.length} soal pilihan ganda. Nilai muncul setelah kamu menekan Kirim Jawaban.`),form);renderMath(root);
 function hasil(pil){
  const benar=q=>soal[q].urut[pil[q]]===soal[q].kunci;
  const skor=soal.filter((_,q)=>benar(q)).length,total=soal.length,nilai=Math.round(skor/total*100);
  simpan(b,{skor,total,nilai,waktu:Date.now()});MB.render();
  const ulang=el("button",{class:"btn",type:"button"},"Ulangi Kuis");ulang.addEventListener("click",()=>mulai(root));
  const out=el("div",{class:"hasil",tabindex:"-1"},el("h3",{},`Nilai: ${nilai} (skor ${skor}/${total})`),
   ...soal.map((s,q)=>el("article",{class:"periksa "+(benar(q)?"benar":"salah")},el("h4",{},`Soal ${q+1}: ${benar(q)?"Benar":"Salah"}`),el("p",{},s.tanya),el("p",{},`Jawabanmu: ${s.opsi[s.urut[pil[q]]]}`),el("p",{},`Kunci jawaban: ${s.opsi[s.kunci]}`),el("p",{},el("strong",{},"Pembahasan:")),el("ol",{},...s.pembahasan.map(t=>el("li",{},t))))),
   el("div",{class:"aksi"},ulang,el("a",{class:"btn utama",href:root.dataset.lanjut||"#"},"Lanjut ke Materi Berikutnya")));
  root.replaceChildren(out);renderMath(root);out.focus();
 }
}
})();
