const sharp=require('sharp'),fs=require('node:fs')
const {sample,draw}=require('./motion.js'),cfg=require('./flight.json')
const art=fs.readFileSync(__dirname+'/./fisher.svg','utf8')
;(async()=>{
 const body=art.replace(/<path fill="#092938".*?\/>/,'').replace(/<path fill="#ffb362".*?\/>/,'')
 let maxY=-1,frame=-1
 for(let i=0;i<240;i++){
 const f=draw(cfg,body,i)
 const bird=f.slice(f.indexOf('<g id="reflection-source">'),f.indexOf('</g><g clip-path="url(#pool)">'))
 const input='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="480">'+bird+'</svg>'
 const buf=await sharp(Buffer.from(input)).ensureAlpha().raw().toBuffer()
 for(let j=buf.length-1;j>=0;j-=4)if(buf[j]>8){const y=Math.floor(j/3600);if(y>maxY){maxY=y;frame=i}break}
 }
 require('node:assert/strict').deepEqual([maxY,frame],[341,113]);console.log({maxY,frame})
})()
