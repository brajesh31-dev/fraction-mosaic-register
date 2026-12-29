const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/fraction-mosaic-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.getElementById("a-tiles").children.length===2);
  const tiles=id=>p.locator("#"+id+" rect").evaluateAll(rs=>rs.map(r=>({
    filled:r.dataset.filled==="true",x:Number(r.getAttribute("x")),
    width:Number(r.getAttribute("width"))})));
  const count=a=>a.filter(x=>x.filled).length;
  const a=await tiles("a-tiles"),second=await tiles("b-tiles");
  assert.equal(a.length,2);assert.equal(count(a),1);assert.equal(a[1].x,330);
  assert.equal(second.length,4);assert.equal(count(second),2);assert.equal(second[3].width,165);
  assert.equal(await read("applied-receipt"),"1/2 = 2/4 · reduced 1/2 and 1/2 · common 2/4 and 2/4");
  await click("preset-1");assert.equal((await tiles("draft-a-tiles")).length,3);
  assert.equal(count(await tiles("draft-a-tiles")),2);
  assert.deepEqual(await tiles("a-tiles"),a);
  await click("apply");assert.equal(await read("history"),"1");
  assert.equal((await tiles("common-a-tiles")).length,15);
  assert.equal(count(await tiles("common-a-tiles")),10);
  assert.equal(count(await tiles("common-b-tiles")),9);
  assert.equal(await read("cross-receipt"),"Cross-products: 10 > 9");
  await click("undo");assert.deepEqual(await tiles("a-tiles"),a);
  await click("preset-3");await click("apply");
  const max=await tiles("common-b-tiles");
  assert.equal(max.length,132);assert.equal(count(max),121);
  assert.equal(max[131].x+max[131].width,660);
  assert.equal(await read("cross-receipt"),"Cross-products: 120 < 121");
  await p.locator("#b").fill("3");assert.equal(await value("a"),"3");
  await p.locator("#a").focus();await p.keyboard.press("ArrowDown");
  assert.equal(await value("a"),"2");
  await p.locator("#a").fill("4");assert.equal(await read("draft-receipt"),"Invalid draft");
  assert.ok(await p.locator("#apply").isDisabled());
  await click("preset-2");await click("apply");
  assert.equal(count(await tiles("a-tiles")),0);assert.equal(count(await tiles("b-tiles")),4);
  await click("reset");assert.equal(await read("history"),"0");
  assert.deepEqual(await tiles("a-tiles"),a);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
