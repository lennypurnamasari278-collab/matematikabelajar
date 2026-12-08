(()=>{
const PRE={2:"0b",8:"0o",10:"",16:"0x"},POLA={2:/^[01]+$/,8:/^[0-7]+$/,10:/^[0-9]+$/,16:/^[0-9a-f]+$/i};
const NAMA={2:"Biner (basis 2)",8:"Oktal (basis 8)",10:"Desimal (basis 10)",16:"Heksadesimal (basis 16)"};
const kel=(s,n)=>s.replace(new RegExp(`\\B(?=(.{${n}})+$)`,"g")," ");
document.addEventListener("DOMContentLoaded",()=>{
 const root=document.getElementById("w-konverter");if(!root)return;
 const {el}=MB;
 root.innerHTML=`<div class="ctl"><label for="kn">Bilangan (bulat, tak negatif)</label><input id="kn" type="text" value="255" autocomplete="off" spellcheck="false" inputmode="text"><label for="kb">Basis bilangan yang diketik</label><select id="kb"><option value="2">Biner (2)</option><option value="8">Oktal (8)</option><option value="10" selected>Desimal (10)</option><option value="16">Heksadesimal (16)</option></select></div><div class="mhasil" id="kh" role="status" aria-live="polite"></div>`;
 const inp=root.querySelector("#kn"),bs=root.querySelector("#kb"),out=root.querySelector("#kh");
 const up=()=>{
  const b=+bs.value,s=inp.value.trim().replace(/\s+/g,"");
  if(!s){out.replaceChildren(el("p",{class:"meta"},"Ketik sebuah bilangan."));return}
  if(!POLA[b].test(s)){out.replaceChildren(el("p",{class:"ralat"},`"${s}" bukan bilangan basis ${b} yang valid. Digit yang boleh: ${b===16?"0-9 dan A-F":"0-"+(b-1)}.`));return}
  const v=BigInt(PRE[b]+s);
  const f={2:kel(v.toString(2),4),8:v.toString(8),10:v.toString(10),16:v.toString(16).toUpperCase()};
  out.replaceChildren(el("table",{class:"hs"},el("caption",{},"Hasil konversi"),el("tbody",{},...[2,8,10,16].map(k=>el("tr",{},el("th",{scope:"row"},NAMA[k]),el("td",{},f[k]))))));
 };
 inp.addEventListener("input",up);bs.addEventListener("change",up);up();
});
})();
