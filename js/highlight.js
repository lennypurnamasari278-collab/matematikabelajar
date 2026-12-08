(()=>{
const KW={python:"def return if elif else for while in range import from as class print True False None and or not lambda",javascript:"function return if else for while const let var of in new true false null"};
document.addEventListener("DOMContentLoaded",()=>document.querySelectorAll("pre code[class^=language-]").forEach(c=>{
 const lang=c.className.replace("language-",""),kw=new Set((KW[lang]||"").split(" "));
 const re=new RegExp(`(${lang==="python"?"#.*":"\\/\\/.*"})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*\\b)`,"g");
 const src=c.textContent,f=document.createDocumentFragment();let last=0,m;
 const span=(cls,t)=>{const s=document.createElement("span");s.className=cls;s.textContent=t;return s};
 while((m=re.exec(src))){
  if(m.index>last)f.append(src.slice(last,m.index));
  const cls=m[1]?"tk-c":m[2]?"tk-s":m[3]?"tk-n":kw.has(m[4])?"tk-k":"";
  f.append(cls?span(cls,m[0]):m[0]);last=re.lastIndex;
 }
 f.append(src.slice(last));c.replaceChildren(f);
}));
})();
