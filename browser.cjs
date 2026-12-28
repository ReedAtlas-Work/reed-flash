const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=__dirname;
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking','--disable-extensions','--disable-sync','--no-first-run']});
 try{
 console.log('Chrome',b.version());
 for(const w of [1280,390,320,768]){
  const mobile=w<700,ctx=await b.newContext({viewport:{width:w,height:mobile?844:960},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce',offline:true});
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push('nonlocal')});
  p.setDefaultTimeout(4000);
  await p.goto(pathToFileURL(path.join(root,'index.html')).href)
  const read=async()=>p.locator('#num').textContent(),act=async s=>p.locator(s)[mobile?'tap':'click']();
  assert.equal(await read(),'000');assert.equal(await p.locator('#toggle').textContent(),'播放');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('button')].every(x=>{let b=x.getBoundingClientRect();return b.width>=38&&b.height>=44&&b.left>=0&&b.right<=innerWidth&&b.bottom<=innerHeight})));
  const snap=async name=>p.locator('#art').screenshot();
  if(w===1280)await snap('roost');
  await act('#prev');assert.equal(await read(),'239');await act('#next');assert.equal(await read(),'000');
  await act('[data-t="110"]');assert.equal(await read(),'110');
  await act('[data-t="114"]');assert.equal(await read(),'114');assert.equal(await p.textContent('#depth'),'12.00');assert.equal(await p.textContent('#rad'),'11.97');
  if(w===390||w===1280)await snap('dive'+w)
  const a=await p.locator('#art').screenshot();
  await p.keyboard.press('ArrowRight');assert.equal(await read(),'115');
  await p.keyboard.press('ArrowLeft');assert.equal(await read(),'114');
  const bar=await p.locator('#range').boundingBox(),yy=bar.y+bar.height/2;
  await p.mouse.move(bar.x+bar.width*.48,yy);await p.mouse.down();await p.mouse.move(bar.x+bar.width*.8,yy,{steps:8});await p.mouse.up();assert.ok(Number(await read())>180)
  if(mobile){await p.touchscreen.tap(bar.x+bar.width*.27,yy);assert.ok(Number(await read())<85)}
  await act('[data-t="114"]');assert.deepEqual(await p.locator('#art').screenshot(),a);
  await act('#slow');assert.equal(await p.getAttribute('#slow','aria-pressed'),'true');
  await act('#toggle');await p.waitForTimeout(1050);await act('#toggle');
  const cur=await read();assert.ok(+cur>=119&&+cur<=127,cur);
  await p.waitForTimeout(2020);assert.equal(await read(),cur);
  await act('[data-t="78"]');if(w===1280)await snap('wings');
  await act('[data-t="232"]');await act('#slow');await act('#toggle');await p.waitForTimeout(600);await act('#toggle');assert.ok(+(await read())<45)
  await p.emulateMedia({reducedMotion:'no-preference'});await p.reload();await p.waitForTimeout(450);assert.ok(+(await read())>3)
  await act('#still');let at=await read();await p.waitForTimeout(180);assert.equal(await read(),at)
  assert.deepEqual(errors,[]);console.log('PASS width='+w+' touch='+mobile+' fit reduced start step wrap seek arrows pixels slow pause loop auto local');await ctx.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(0,480),e.stack?.split('\n').slice(-2));process.exitCode=1})
