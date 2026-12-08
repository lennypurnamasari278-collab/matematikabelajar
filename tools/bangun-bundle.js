// Menggabungkan data/bab*-kuis*.json ke data/kuis-bundle.js agar kuis jalan saat file dibuka langsung (file://).
// Field uji/cek (kode verifikasi) tidak ikut dibundel.
const fs=require("fs"),path=require("path"),d=path.join(__dirname,"..","data"),o={};
for(const f of fs.readdirSync(d).filter(f=>/^bab\d-kuis\.json$/.test(f))){
 const j=JSON.parse(fs.readFileSync(path.join(d,f),"utf8"));j.soal.forEach(s=>{delete s.cek;delete s.uji});o[f.replace(".json","")]=j}
fs.writeFileSync(path.join(d,"kuis-bundle.js"),"window.KUIS_DATA="+JSON.stringify(o)+";\n");
console.log("Bundle dibuat:",Object.keys(o).length,"kuis");
