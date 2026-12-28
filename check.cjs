const {sample,draw}=require('./motion.js'),fs=require('node:fs'),assert=require('node:assert/strict')
const cfg=require('./flight.json'),art=fs.readFileSync(__dirname+'/fisher.svg','utf8')
for(const [t,x,y,a,w] of cfg.tracks){
 const p=sample(cfg,t)
 assert.deepEqual([p.x,p.y,p.angle,p.wing],[x%cfg.wrap,y,a,w])
}
let below=0,active=0,peak=0
for(let i=0;i<2400;i++){
 const t=i/10,p=sample(cfg,t),q=sample(cfg,t+240)
 for(const k of ['x','y','angle','wing'])assert.ok(Math.abs(p[k]-q[k])<1e-8)
 if(p.depth>0)below++
 if(p.waves.some(w=>w.opacity>0))active++
 peak=Math.max(p.depth,peak)
 for(const w of p.waves)assert.ok(w.radius>=6&&w.radius<=100&&w.opacity>=0&&w.opacity<=1)
 if(i%10===0){
  const s=draw(cfg,art,t)
  assert.doesNotMatch(s,/NaN|Infinity|undefined/)
  assert.equal(s,draw(cfg,art,t+240))
 }
}
assert.equal(peak,12)
assert.equal(below,89)
assert.equal(active,799)
assert.equal(cfg.period/cfg.fps,8)
assert.equal(cfg.tracks.length,16)
assert.equal(cfg.water,346)
assert.equal(art.split('<path ').length-1,18)
for(let i=0;i<1100;i++)assert.ok(sample(cfg,i/10).y<346)
assert.deepEqual([110,114,119].map(t=>{const {x,y,depth}=sample(cfg,t);return [x,y,depth]}),[[482,346,0],[504,358,12],[535,346,0]])
for(const [i,start] of [110,118,127].entries()){
 for(let k=0;k<=2400;k++){
  const t=k/10,w=sample(cfg,t).waves[i]
  assert.equal(w.x,482);assert.equal(w.y,346)
  assert.equal(w.opacity>0,t>start&&t<start+63)
  if(w.opacity>0)assert.ok(Math.abs(w.radius-6-(t-start)*94/63)<1e-8)
 }
}
const document=fs.readFileSync(__dirname+'/index.html','utf8')
assert.ok(document.includes(JSON.stringify(cfg))&&document.includes(art.trim()))
console.log('PASS keys=16 frames=240 periodPairs=240 samples=2400 below='+below+' active='+active+' peak='+peak+' paths=18')
console.log('F114 first ring',sample(cfg,114).waves[0])
