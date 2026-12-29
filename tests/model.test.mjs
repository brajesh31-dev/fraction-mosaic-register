import test from "node:test";
import assert from "node:assert/strict";
import {initial,valid,gcd,clamp,compare,tiles,commit,undo} from "../site/model.mjs";
function divisor(n,d){
 for(let k=d;k>=1;k--)if(n%k===0&&d%k===0)return k;
}
function multiple(a,b){
 for(let k=1;k<=a*b;k++)if(k%a===0&&k%b===0)return k;
}
test("Every bounded fraction pair with independent integer oracle",()=>{
 let cases=0;
 for(let b=2;b<=12;b++)for(let a=0;a<=b;a++){
  for(let d=2;d<=12;d++)for(let c=0;c<=d;c++){
   const s={a,b,c,d},r=compare(s),g1=divisor(a,b),g2=divisor(c,d),m=multiple(b,d);
   const left=a*m/b,right=c*m/d;
   assert.deepEqual(r.reducedA,[a/g1,b/g1]);assert.deepEqual(r.reducedB,[c/g2,d/g2]);
   assert.equal(r.common,m);assert.equal(r.left,left);assert.equal(r.right,right);
   const x=BigInt(a)*BigInt(d),y=BigInt(c)*BigInt(b);
   assert.equal(r.relation,x===y?"=":x<y?"<":">");
   assert.equal(r.crossLeft,Number(x));assert.equal(r.crossRight,Number(y));
   assert.equal(tiles(left,m).filter(Boolean).length,left);
   assert.equal(tiles(right,m).filter(Boolean).length,right);
   assert.equal(tiles(left,m).length,m);assert.equal(tiles(right,m).length,m);
   assert.equal(valid(s),true);cases++;
  }
 }
 assert.equal(cases,7744);
});
test("Bounds, clamps, zero and full",()=>{
 assert.equal(gcd(0,12),12);
 assert.deepEqual(compare({a:0,b:12,c:12,d:12}).reducedA,[0,1]);
 assert.deepEqual(compare({a:0,b:12,c:12,d:12}).reducedB,[1,1]);
 assert.equal(compare({a:10,b:11,c:11,d:12}).common,132);
 assert.deepEqual(clamp({a:5,b:3,c:1,d:2},"b"),{a:3,b:3,c:1,d:2});
 for(const bad of [{...initial,a:3},{...initial,b:1},{...initial,d:13},{...initial,c:1.5}])
  assert.throws(()=>compare(bad),RangeError);
});
test("Distinct state, undo and history bound",()=>{
 let applied={...initial},history=[],draft={a:2,b:3,c:3,d:5};
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let i=0;i<40;i++){
  ({applied,history}=commit(applied,{a:i%3,b:2,c:1,d:2},history));
 }
 assert.equal(history.length,32);
});
