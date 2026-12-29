import {initial,presets,valid,clamp,compare,tiles,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied={...initial},draft={...initial},history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function mosaic(id,n,d){
 const node=$(id);node.replaceChildren();
 const width=660/d;
 tiles(n,d).forEach((filled,i)=>{
  const r=document.createElementNS(ns,"rect");
  for(const [k,v] of Object.entries({x:i*width,y:0,width,height:50}))
   r.setAttribute(k,v);
  r.dataset.filled=String(filled);
  if(filled)r.classList.add("filled");
  node.append(r);
 });
}
function receipt(s,r){
 return s.a+"/"+s.b+" "+r.relation+" "+s.c+"/"+s.d+
  " · reduced "+r.reducedA.join("/")+" and "+r.reducedB.join("/")+
  " · common "+r.left+"/"+r.common+" and "+r.right+"/"+r.common;
}
function sync(){
 for(const key of ["a","b","c","d"])$(key).value=String(draft[key]);
}
function refresh(message){
 const r=compare(applied);
 mosaic("a-tiles",applied.a,applied.b);mosaic("b-tiles",applied.c,applied.d);
 mosaic("common-a-tiles",r.left,r.common);mosaic("common-b-tiles",r.right,r.common);
 text("label-a",applied.a+" of "+applied.b+" equal parts");
 text("label-b",applied.c+" of "+applied.d+" equal parts");
 text("common-a",r.left+" of "+r.common+" common parts");
 text("common-b",r.right+" of "+r.common+" common parts");
 text("applied-receipt",receipt(applied,r));
 text("cross-receipt","Cross-products: "+r.crossLeft+" "+r.relation+" "+r.crossRight);
 if(Number.isInteger(draft.b)&&draft.b>=2&&draft.b<=12)$("a").max=draft.b;
 if(Number.isInteger(draft.d)&&draft.d>=2&&draft.d<=12)$("c").max=draft.d;
 if(valid(draft)){
  mosaic("draft-a-tiles",draft.a,draft.b);mosaic("draft-b-tiles",draft.c,draft.d);
  text("draft-receipt",receipt(draft,compare(draft)));
  $("apply").disabled=equal(applied,draft);text("status",message);
 }else{
  $("draft-a-tiles").replaceChildren();$("draft-b-tiles").replaceChildren();
  text("draft-receipt","Invalid draft");$("apply").disabled=true;
  text("status","Use bounded whole-number parts");
 }
 $("undo").disabled=history.length===0;text("history",history.length);
}
for(const key of ["a","b","c","d"]){
 $(key).addEventListener("input",()=>{
  draft[key]=$(key).value===""?NaN:Number($(key).value);
  draft=clamp(draft,key);
  if(key==="b")$("a").value=draft.a;
  if(key==="d")$("c").value=draft.c;
  refresh("Draft changed");
 });
}
for(const [i,p] of presets.entries()){
 const b=document.createElement("button");b.id="preset-"+i;
 b.textContent=p.a+"/"+p.b+" and "+p.c+"/"+p.d;
 b.addEventListener("click",()=>{draft={...p};sync();refresh("Preset drafted");});
 $("presets").append(b);
}
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft={...applied};sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied={...initial};draft={...initial};history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
