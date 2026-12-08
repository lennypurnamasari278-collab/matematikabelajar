(()=>{
const norm=s=>s.toLowerCase().replace(/<->|<=>/g,"↔").replace(/->|=>/g,"→").replace(/&&|&|\^/g,"∧").replace(/\|\||\|/g,"∨").replace(/[~!]/g,"¬").replace(/\s+/g,"");
function parse(src){
 const t=[...norm(src)];
 if(!t.length)throw Error("Ekspresi kosong.");
 if(!/^[pqrs()¬∧∨→↔]+$/.test(t.join("")))throw Error("Gunakan huruf p, q, r, s dan operator ¬ ∧ ∨ → ↔ (atau ~ & | -> <->).");
 let i=0;const peek=()=>t[i],next=()=>t[i++];
 const iff=()=>{let l=imp();while(peek()==="↔"){next();l={o:"↔",l,r:imp()}}return l};
 const imp=()=>{const l=or();if(peek()==="→"){next();return{o:"→",l,r:imp()}}return l};
 const or=()=>{let l=and();while(peek()==="∨"){next();l={o:"∨",l,r:and()}}return l};
 const and=()=>{let l=no();while(peek()==="∧"){next();l={o:"∧",l,r:no()}}return l};
 const no=()=>{if(peek()==="¬"){next();return{o:"¬",a:no()}}return atom()};
 const atom=()=>{const c=next();if(c==="("){const e=iff();if(next()!==")")throw Error("Tanda kurung belum lengkap.");return e}if(c&&"pqrs".includes(c))return{o:"v",n:c};throw Error("Ekspresi belum lengkap atau urutan simbol salah.")};
 const e=iff();if(i<t.length)throw Error("Ada simbol berlebih atau tanda kurung tidak seimbang.");return e;
}
const OP={"∧":(a,b)=>a&&b,"∨":(a,b)=>a||b,"→":(a,b)=>!a||b,"↔":(a,b)=>a===b};
const ev=(n,v)=>n.o==="v"?v[n.n]:n.o==="¬"?!ev(n.a,v):OP[n.o](ev(n.l,v),ev(n.r,v));
const str=(n,top)=>n.o==="v"?n.n:n.o==="¬"?"¬"+str(n.a,false):(top?"":"(")+str(n.l,false)+" "+n.o+" "+str(n.r,false)+(top?"":")");
const subs=(n,a=[])=>{if(n.o==="v")return a;if(n.o==="¬")subs(n.a,a);else{subs(n.l,a);subs(n.r,a)}if(!a.some(x=>str(x,true)===str(n,true)))a.push(n);return a};
const vars=n=>[...new Set(str(n,true).match(/[pqrs]/g))];
const kelas=c=>c.every(Boolean)?"tautologi":c.every(x=>!x)?"kontradiksi":"kontingensi";
document.addEventListener("DOMContentLoaded",()=>{
 const root=document.getElementById("w-logika");if(!root)return;
 const {el}=MB;
 root.innerHTML=`<div class="ctl"><label for="e1">Ekspresi 1</label><input id="e1" type="text" value="p → q" autocomplete="off" spellcheck="false"><label for="e2">Ekspresi 2 (opsional, untuk menguji ekuivalensi)</label><input id="e2" type="text" value="" placeholder="contoh: ¬p ∨ q" autocomplete="off" spellcheck="false"></div><div class="simbol" id="sb" role="group" aria-label="Sisipkan simbol"></div><div class="aksi"><button class="btn utama" type="button" id="bt">Buat Tabel</button></div><p class="meta">Bisa juga mengetik: ~ (¬), &amp; (∧), | (∨), -&gt; (→), &lt;-&gt; (↔). Huruf yang tersedia: p, q, r, s. B = benar, S = salah.</p><div class="mhasil" id="lh" role="status" aria-live="polite"></div>`;
 const e1=root.querySelector("#e1"),e2=root.querySelector("#e2"),out=root.querySelector("#lh");let aktif=e1;
 [e1,e2].forEach(i=>i.addEventListener("focus",()=>aktif=i));
 const SIM=[["¬","negasi"],["∧","dan"],["∨","atau"],["→","jika maka"],["↔","jika dan hanya jika"],["(","kurung buka"],[")","kurung tutup"],["p","p"],["q","q"],["r","r"],["s","s"]];
 root.querySelector("#sb").append(...SIM.map(([s,n])=>{const b=el("button",{class:"btn kecil",type:"button","aria-label":n},s);b.addEventListener("click",()=>{aktif.setRangeText(s,aktif.selectionStart,aktif.selectionEnd,"end");aktif.focus()});return b}));
 const BS=x=>x?"B":"S";
 function buat(){
  try{
   const n1=parse(e1.value),n2=e2.value.trim()?parse(e2.value):null;
   const V=[...new Set([...vars(n1),...(n2?vars(n2):[])])].sort(),N=V.length;
   const s1=subs(n1),s2=n2?subs(n2):[],k1=str(n1,true),k2=n2?str(n2,true):"";
   const kol=[...s1.map(n=>({n,a:str(n,true)===k1})),...s2.map(n=>({n,a:str(n,true)===k2}))];
   const baris=[];for(let k=0;k<2**N;k++){const v={};V.forEach((x,j)=>v[x]=!((k>>(N-1-j))&1));baris.push(v)}
   const c1=baris.map(v=>ev(n1,v)),c2=n2?baris.map(v=>ev(n2,v)):null;
   const tabel=el("div",{class:"scroll"},el("table",{class:"tt"},el("caption",{},`Tabel kebenaran (${2**N} baris)`),el("thead",{},el("tr",{},...V.map(x=>el("th",{scope:"col"},x)),...kol.map(c=>el("th",{scope:"col",class:c.a?"akhir":""},str(c.n,true))))),el("tbody",{},...baris.map(v=>el("tr",{},...V.map(x=>el("td",{},BS(v[x]))),...kol.map(c=>el("td",{class:c.a?"akhir":""},BS(ev(c.n,v)))))))));
   const ket=[el("p",{},`${k1}: ${kelas(c1)}.`)];
   if(n2){ket.push(el("p",{},`${k2}: ${kelas(c2)}.`));const b=c1.findIndex((x,i)=>x!==c2[i]);ket.push(el("p",{},b<0?"Kolom akhir kedua ekspresi sama pada semua baris, jadi keduanya ekuivalen.":`Kedua ekspresi berbeda pada baris ke-${b+1}, jadi tidak ekuivalen.`))}
   out.replaceChildren(...ket,tabel);
  }catch(x){out.replaceChildren(el("p",{class:"ralat"},x.message))}
 }
 root.querySelector("#bt").addEventListener("click",buat);
 [e1,e2].forEach(i=>i.addEventListener("keydown",e=>{if(e.key==="Enter")buat()}));
 buat();
});
})();
