const { chromium } = require('/node_modules/playwright-core'); const fs=require('fs');
const pages=JSON.parse(fs.readFileSync(process.argv[3])); const W=+process.argv[2];
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const res={}; let idx=0;
 async function worker(){ const ctx=await b.newContext({viewport:{width:W,height:900}}); 
  while(idx<pages.length){ const p=pages[idx++]; const r={};
   for (const [port,tag] of [[8931,'a'],[8935,'b']]) { const pg=await ctx.newPage();
    try{ await pg.goto('http://127.0.0.1:'+port+p,{waitUntil:'networkidle',timeout:60000}); await pg.evaluate(()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>{i.loading='eager'})}); await pg.waitForTimeout(2500);
      r[tag]=await pg.evaluate(()=>document.documentElement.scrollHeight);}catch(e){r[tag]=-1}
    await pg.close(); }
   res[p]=r; }
  await ctx.close(); }
 await Promise.all([1,2,3,4,5,6].map(worker)); await b.close();
 const bad=Object.entries(res).filter(([p,r])=>r.a<0||r.b<0||Math.abs(r.a-r.b)>3);
 fs.writeFileSync(process.argv[4],JSON.stringify(res)); console.log(W,'pages',pages.length,'diff',bad.length); bad.slice(0,40).forEach(([p,r])=>console.log(p,r.a,r.b));
})();
