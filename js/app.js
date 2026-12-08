(()=>{
let T;try{T=localStorage.getItem("mb_tema")}catch{}
document.documentElement.dataset.theme=T||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");
const BAB=[
{n:1,j:"Barisan dan Deret",f:"bab1-barisan-deret.html",d:"Pola bilangan, jumlah suku, deret tak hingga, dan induksi matematika.",q:1},
{n:2,j:"Trigonometri dan Sistem Koordinat",f:"bab2-trigonometri.html",d:"Koordinat, lingkaran satuan, identitas, dan grafik fungsi trigonometri.",q:1},
{n:3,j:"Matriks",f:"bab3-matriks.html",d:"Operasi, determinan, invers, sistem persamaan linear, dan transformasi.",q:1},
{n:4,j:"Logika Matematika",f:"bab4-logika.html",d:"Pernyataan, tabel kebenaran, kuantor, dan penarikan kesimpulan.",q:1},
{n:5,j:"Penerapan Matematika dalam TI",f:"bab5-penerapan-ti.html",d:"Sistem bilangan, aljabar Boolean, grafika komputer, kompleksitas, dan kriptografi.",q:1},
{n:6,j:"Aplikasi Matematika",f:"bab6-aplikasi.html",d:"Alat bantu seperti GeoGebra, Desmos, dan Python untuk belajar matematika.",q:0}];
let base="";
const $=(s,r=document)=>r.querySelector(s);
const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a)k==="class"?e.className=a[k]:e.setAttribute(k,a[k]);e.append(...c.flat());return e};
const href=f=>(base?"":"materi/")+f;
const kunci=b=>`mb2_b${b}`;
const ambil=b=>{try{return JSON.parse(localStorage.getItem(kunci(b)))}catch{return null}};
const simpan=(b,v)=>{try{localStorage.setItem(kunci(b),JSON.stringify(v))}catch{}};
const ket=b=>{const r=ambil(b);return r?`${r.nilai} (${r.skor}/${r.total})`:"Belum dikerjakan"};
/* KaTeX: lokal dulu (lib/katex/), cadangan CDN */
const muat=u=>new Promise((ok,no)=>{const s=el("script",{src:u});s.onload=ok;s.onerror=no;document.head.append(s)});
const gaya=u=>document.head.append(el("link",{rel:"stylesheet",href:u}));
let siap;
const katex=()=>siap||(siap=(async()=>{
 const L=base+"lib/katex/",C="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
 for(const d of [L,C]){try{await muat(d+"katex.min.js");await muat(d+"contrib/auto-render.min.js");gaya(d+"katex.min.css");return true}catch{}}
 return false})());
const renderMath=async r=>{if(await katex())renderMathInElement(r,{throwOnError:false,delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}]})};
function header(){
 const h=$("#topbar");if(!h)return;
 const cur=location.pathname.split("/").pop()||"index.html";
 const ln=(u,t,ttl)=>{const a=el("a",{href:u,...(ttl?{title:ttl}:{})},t);if(u.split("/").pop()===cur)a.setAttribute("aria-current","page");return a};
 const nav=el("nav",{id:"menu","aria-label":"Navigasi utama"},ln(base+"index.html","Beranda"),...BAB.map(b=>ln(href(b.f),`Bab ${b.n}`,b.j)),ln(base+"referensi.html","Referensi"));
 const mb=el("button",{class:"btn kecil menu-btn",type:"button","aria-expanded":"false","aria-controls":"menu"},"Menu");
 mb.onclick=()=>{const o=nav.classList.toggle("buka");mb.setAttribute("aria-expanded",o)};
 const tb=el("button",{class:"btn kecil",type:"button"});
 const ut=()=>{tb.textContent=document.documentElement.dataset.theme==="dark"?"Mode terang":"Mode gelap"};
 tb.onclick=()=>{const g=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=g;try{localStorage.setItem("mb_tema",g)}catch{}ut()};
 ut();nav.append(tb);
 h.append(el("a",{class:"brand",href:base+"index.html"},"Matematika Belajar"),mb,nav);
}
function render(){
 const kt=$("#kartu-materi");
 if(kt)kt.replaceChildren(...BAB.map(b=>el("article",{class:"kartu"},el("h3",{},el("a",{href:href(b.f)},`Bab ${b.n}. ${b.j}`)),el("p",{},b.d),el("p",{class:"meta"},b.q?`Kuis akhir bab: ${ket(b.n)}`:"Daftar aplikasi, tanpa kuis"))));
 const pr=$("#progres");
 if(pr){const t=BAB.filter(b=>b.q&&ambil(b.n)).length;pr.replaceChildren(el("progress",{max:5,value:t,"aria-label":"Progres kuis"}),el("p",{},`${t} dari 5 kuis akhir bab telah dikerjakan.`))}
 const ik=$("#ikhtisar");
 if(ik)ik.replaceChildren(el("table",{},el("caption",{},"Nilai terakhir kuis akhir bab (skala 0-100)"),el("thead",{},el("tr",{},el("th",{scope:"col"},"Bab"),el("th",{scope:"col"},"Nilai (skor)"))),el("tbody",{},...BAB.filter(b=>b.q).map(b=>el("tr",{},el("th",{scope:"row"},el("a",{href:href(b.f)},`Bab ${b.n}. ${b.j}`)),el("td",{},el("a",{href:`${href(b.f)}#kuis`},ket(b.n))))))));
 document.querySelectorAll("[data-status-bab]").forEach(n=>{const b=+n.dataset.statusBab;n.replaceChildren(el("p",{},el("a",{href:"#kuis"},"Kuis akhir bab"),`: ${ket(b)}`))});
}
document.addEventListener("DOMContentLoaded",()=>{
 base=document.body.dataset.base||"";
 header();render();
 const toc=$("#toc");
 if(toc)toc.append(el("ol",{},...[...document.querySelectorAll("article h2[id]")].map(h=>el("li",{},el("a",{href:"#"+h.id},h.textContent)))));
 const pn=$("#pn"),n=+document.body.dataset.bab;
 if(pn&&n){const p=BAB[n-2],s=BAB[n];pn.append(el("a",{class:"btn",href:p?href(p.f):base+"index.html"},`Sebelumnya: ${p?p.j:"Beranda"}`),el("a",{class:"btn",href:s?href(s.f):base+"referensi.html"},`Berikutnya: ${s?s.j:"Referensi"}`))}
 renderMath(document.body);
});
window.MB={BAB,ambil,simpan,el,render,renderMath,get base(){return base}};
})();
