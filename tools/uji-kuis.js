// Uji struktur dan kunci jawaban (satu kuis per bab, 5 soal).
// "cek" = ekspresi JS bernilai angka, harus sama dengan opsi kunci (opsi numerik).
// "uji" = ekspresi JS yang mengembalikan array indeks opsi yang benar (hasil hitung/brute force); harus persis [kunci].
const fs=require("fs"),path=require("path"),d=path.join(__dirname,"..","data");
const TINGKAT=["Mudah","Mudah","Sedang","Sedang","Sulit"];
let gagal=0,jml=0;const err=(f,m)=>{gagal++;console.log("GAGAL",f,m)};
for(const f of fs.readdirSync(d).filter(f=>/^bab\d-kuis\.json$/.test(f))){
 const j=JSON.parse(fs.readFileSync(path.join(d,f),"utf8"));
 if(j.soal.length!==5)err(f,"harus 5 soal");
 j.soal.forEach((s,i)=>{jml++;const t=`soal ${i+1}`;
  if(s.tingkat!==TINGKAT[i])err(f,t+": tingkat harus "+TINGKAT[i]);
  if(s.opsi.length!==4||new Set(s.opsi).size!==4)err(f,t+": harus 4 opsi unik");
  if(!(s.kunci>=0&&s.kunci<4))err(f,t+": kunci di luar rentang");
  if(!s.pembahasan||s.pembahasan.length<2)err(f,t+": pembahasan kurang");
  if(s.uji!==undefined){const h=Function(`return (${s.uji})`)();
   if(JSON.stringify(h)!==JSON.stringify([s.kunci]))err(f,`${t}: hasil uji ${JSON.stringify(h)}, kunci [${s.kunci}] (salah atau ambigu)`)}
  else if(s.cek!==undefined){const h=Function(`return (${s.cek})`)(),n=s.opsi.map(Number);
   if(Math.abs(h-n[s.kunci])>1e-6)err(f,`${t}: hitung ulang ${h}, kunci ${s.opsi[s.kunci]}`);
   if(n.filter((v,x)=>x!==s.kunci&&Math.abs(v-h)<1e-6).length)err(f,t+": ada opsi lain bernilai sama (ambigu)")}
  else err(f,t+": belum ada ekspresi cek/uji")});
}
console.log(`${jml} soal diperiksa, ${gagal} masalah`);process.exit(gagal?1:0);
