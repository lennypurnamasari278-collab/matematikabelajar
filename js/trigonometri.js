(()=>{
const NS="http://www.w3.org/2000/svg";
const S=(t,a={},...c)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);e.append(...c);return e};
const rd=d=>d*Math.PI/180;
const fmt=v=>(Math.abs(v)<1e-9?0:v).toFixed(3).replace(".",",");
document.addEventListener("DOMContentLoaded",()=>{lingkaran();grafik()});
function lingkaran(){
 const root=document.getElementById("w-lingkaran");if(!root)return;
 root.innerHTML=`<svg viewBox="-130 -130 260 260" role="img" aria-label="Lingkaran satuan dengan titik yang sudutnya dapat digeser"></svg><div class="ctl"><label for="sd">Sudut θ: <output id="sdv">45</output>°</label><input id="sd" type="range" min="0" max="360" step="1" value="45"></div><p class="nilai" id="sdh" aria-live="polite"></p><p class="meta">Garis biru tegak = sin θ. Garis kuning putus-putus mendatar = cos θ.</p>`;
 const sv=root.querySelector("svg"),inp=root.querySelector("#sd");
 const r=S("line",{x1:0,y1:0,class:"sv-rad"}),vs=S("line",{class:"sv-sin"}),hc=S("line",{class:"sv-cos"}),pt=S("circle",{r:6,class:"sv-pt"}),arc=S("path",{class:"sv-arc"});
 sv.append(S("line",{x1:-120,y1:0,x2:120,y2:0,class:"sv-axis"}),S("line",{x1:0,y1:-120,x2:0,y2:120,class:"sv-axis"}),S("circle",{cx:0,cy:0,r:100,class:"sv-circ"}),arc,hc,vs,r,pt,S("text",{x:104,y:14,class:"sv-t"},"1"),S("text",{x:-122,y:14,class:"sv-t"},"-1"),S("text",{x:6,y:-104,class:"sv-t"},"1"),S("text",{x:6,y:116,class:"sv-t"},"-1"));
 const up=()=>{
  const d=+inp.value,c=Math.cos(rd(d)),s=Math.sin(rd(d)),X=100*c,Y=-100*s;
  r.setAttribute("x2",X);r.setAttribute("y2",Y);
  vs.setAttribute("x1",X);vs.setAttribute("y1",0);vs.setAttribute("x2",X);vs.setAttribute("y2",Y);
  hc.setAttribute("x1",0);hc.setAttribute("y1",0);hc.setAttribute("x2",X);hc.setAttribute("y2",0);
  pt.setAttribute("cx",X);pt.setAttribute("cy",Y);
  arc.setAttribute("d",`M22 0A22 22 0 ${d>180?1:0} 0 ${22*c} ${-22*s}`);
  root.querySelector("#sdv").textContent=d;
  root.querySelector("#sdh").textContent=`cos θ = ${fmt(c)}; sin θ = ${fmt(s)}; tan θ = ${Math.abs(c)<1e-9?"tak terdefinisi":fmt(s/c)}`;
 };
 inp.addEventListener("input",up);up();
}
function grafik(){
 const root=document.getElementById("w-grafik");if(!root)return;
 root.innerHTML=`<svg viewBox="0 0 400 240" role="img" aria-label="Grafik fungsi sinus atau kosinus dengan amplitudo dan periode yang dapat diatur"></svg><div class="ctl"><fieldset><legend>Fungsi</legend><label><input type="radio" name="fg" value="sin" checked> sin</label> <label><input type="radio" name="fg" value="cos"> cos</label></fieldset><label for="ga">Amplitudo A: <output id="gav">2</output></label><input id="ga" type="range" min="0.5" max="4" step="0.5" value="2"><label for="gp">Periode: <output id="gpv">360</output>°</label><input id="gp" type="range" min="90" max="720" step="30" value="360"></div><p class="nilai" id="gh" aria-live="polite"></p>`;
 const sv=root.querySelector("svg"),X=x=>30+x*350/720,Y=y=>120-y*25;
 for(let x=0;x<=720;x+=90)sv.append(S("line",{x1:X(x),y1:Y(4.5),x2:X(x),y2:Y(-4.5),class:"sv-grid"}),S("text",{x:X(x),y:236,class:"sv-t","text-anchor":"middle"},x+"°"));
 for(let y=-4;y<=4;y++)sv.append(S("line",{x1:30,y1:Y(y),x2:380,y2:Y(y),class:y?"sv-grid":"sv-axis"}),...(y%2?[]:[S("text",{x:26,y:Y(y)+4,class:"sv-t","text-anchor":"end"},String(y))]));
 const cur=S("path",{class:"sv-curve"});sv.append(cur);
 const up=()=>{
  const A=+root.querySelector("#ga").value,P=+root.querySelector("#gp").value,fn=root.querySelector("input[name=fg]:checked").value,k=360/P,f=fn==="sin"?Math.sin:Math.cos;
  let d="";for(let x=0;x<=720;x+=2)d+=(x?"L":"M")+X(x).toFixed(1)+" "+Y(A*f(rd(k*x))).toFixed(1);
  cur.setAttribute("d",d);
  root.querySelector("#gav").textContent=String(A).replace(".",",");root.querySelector("#gpv").textContent=P;
  const ks=Number(k.toFixed(2)).toString().replace(".",",");
  root.querySelector("#gh").textContent=`y = ${String(A).replace(".",",")} ${fn}(${k===1?"":ks}x); amplitudo ${String(A).replace(".",",")}, periode ${P}°, nilai maksimum ${String(A).replace(".",",")}, minimum -${String(A).replace(".",",")}`;
 };
 root.addEventListener("input",up);up();
}
})();
