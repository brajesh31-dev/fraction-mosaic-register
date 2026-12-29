export const initial={a:1,b:2,c:2,d:4};
export const presets=[initial,{a:2,b:3,c:3,d:5},{a:0,b:4,c:4,d:4},
 {a:10,b:11,c:11,d:12}];
export function valid(s){
 return [s.a,s.b,s.c,s.d].every(Number.isInteger)&&
  s.b>=2&&s.b<=12&&s.d>=2&&s.d<=12&&s.a>=0&&s.a<=s.b&&s.c>=0&&s.c<=s.d;
}
export function gcd(a,b){
 while(b!==0){const r=a%b;a=b;b=r;}
 return a;
}
export function clamp(s,key){
 if((key==="b"||key==="d")&&Number.isInteger(s[key])&&s[key]>=2&&s[key]<=12){
  const n=key==="b"?"a":"c";
  if(Number.isInteger(s[n]))return {...s,[n]:Math.min(s[key],Math.max(0,s[n]))};
 }
 return s;
}
export function compare(s){
 if(!valid(s))throw new RangeError("Use integer numerators 0–denominator and denominators 2–12");
 const {a,b,c,d}=s,g1=gcd(a,b),g2=gcd(c,d);
 const common=b*d/gcd(b,d),left=a*(common/b),right=c*(common/d);
 const crossLeft=a*d,crossRight=c*b;
 const relation=crossLeft===crossRight?"=":crossLeft<crossRight?"<":">";
 return {common,left,right,crossLeft,crossRight,relation,
  reducedA:[a/g1,b/g1],reducedB:[c/g2,d/g2]};
}
export const tiles=(n,d)=>Array.from({length:d},(_,i)=>i<n);
export const equal=(a,b)=>["a","b","c","d"].every(k=>a[k]===b[k]);
export function commit(applied,draft,history){
 compare(draft);
 return equal(applied,draft)?{applied,history}:
  {applied:{...draft},history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:history.at(-1),history:history.slice(0,-1)}:
  {applied,history};
}
