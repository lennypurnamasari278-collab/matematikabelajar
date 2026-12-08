(()=>{
const D={2:{A:[[1,2],[3,4]],B:[[0,-1],[5,2]]},3:{A:[[1,2,3],[0,1,4],[5,6,0]],B:[[1,0,2],[2,1,0],[0,3,1]]}};
const det=m=>m.length===1?m[0][0]:m[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(m.slice(1).map(r=>r.filter((_,c)=>c!==j))),0);
const inv=m=>{const d=det(m);if(Math.abs(d)<1e-12)return null;return m.map((_,i)=>m.map((_,j)=>((i+j)%2?-1:1)*det(m.filter((_,r)=>r!==j).map(r=>r.filter((_,c)=>c!==i)))/d))};
const fmt=v=>{const r=Math.round(v*1e4)/1e4;return String(Object.is(r,-0)?0:r).replace(".",",")};
document.addEventListener("DOMContentLoaded",()=>{
 const root=document.getElementById("w-matriks");if(!root)return;
 const {el}=MB;
 root.innerHTML=`<div class="ctl"><label for="mo">Ordo matriks</label><select id="mo"><option value="2">2 × 2</option><option value="3">3 × 3</option></select></div><div class="mrow"><div><h4 id="ha">Matriks A</h4><div id="gA" role="group" aria-labelledby="ha"></div></div><div><h4 id="hb">Matriks B</h4><div id="gB" role="group" aria-labelledby="hb"></div></div></div><div class="aksi" id="mb"></div><div class="mhasil" id="mh" role="status" aria-live="polite" tabindex="-1"></div>`;
 const mo=root.querySelector("#mo"),out=root.querySelector("#mh");
 const grid=(id,nama,v)=>{const g=root.querySelector(id);g.className="mgrid";g.style.gridTemplateColumns=`repeat(${v.length},auto)`;g.replaceChildren(...v.flatMap((r,i)=>r.map((x,j)=>el("input",{class:"sel",type:"number",step:"any",value:x,"aria-label":`${nama} baris ${i+1} kolom ${j+1}`}))))};
 const baca=id=>{const n=+mo.value,c=[...root.querySelectorAll(id+" input")].map(i=>i.value===""?NaN:+i.value);const m=[];for(let i=0;i<n;i++)m.push(c.slice(i*n,i*n+n));return m.flat().some(isNaN)?null:m};
 const tampil=(judul,m)=>{out.replaceChildren(el("table",{},el("caption",{},judul),el("tbody",{},...m.map(r=>el("tr",{},...r.map(v=>el("td",{},fmt(v))))))))};
 const teks=t=>out.replaceChildren(el("p",{},t));
 const set=()=>{const n=+mo.value;grid("#gA","A",D[n].A);grid("#gB","B",D[n].B);out.replaceChildren(el("p",{class:"meta"},"Pilih operasi untuk melihat hasilnya."))};
 const op=[
  ["A + B",(a,b)=>tampil("A + B",a.map((r,i)=>r.map((v,j)=>v+b[i][j])))],
  ["A − B",(a,b)=>tampil("A − B",a.map((r,i)=>r.map((v,j)=>v-b[i][j])))],
  ["A × B",(a,b)=>tampil("A × B",a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0))))],
  ["Transpos A",a=>tampil("Transpos A",a[0].map((_,j)=>a.map(r=>r[j])))],
  ["Determinan A",a=>teks(`det(A) = ${fmt(det(a))}`)],
  ["Invers A",a=>{const i=inv(a);i?tampil("Invers A",i):teks("det(A) = 0, jadi A tidak memiliki invers (matriks singular).")}]];
 root.querySelector("#mb").append(...op.map(([t,f])=>{const b=el("button",{class:"btn kecil",type:"button"},t);b.addEventListener("click",()=>{const a=baca("#gA"),c=baca("#gB");if(!a||!c){teks("Isi semua sel dengan angka.");return}f(a,c)});return b}));
 mo.addEventListener("change",set);set();
});
})();
