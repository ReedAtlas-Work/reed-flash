// ReedAtlas AI. A loop in frame units with a monotone tangent limiter.
(function(root){
function sample(cfg,frame){
 const {period,tracks,water,impact,wrap}=cfg;
 const t=((frame%period)+period)%period;
 let j=0;
 while(tracks[j+1][0]<=t)j++;
 function slope(i,k){
  if(i<=0||i>=tracks.length-1)return 0;
  const a=tracks[i-1],b=tracks[i],c=tracks[i+1];
  const l=(b[k]-a[k])/(b[0]-a[0]),r=(c[k]-b[k])/(c[0]-b[0]);
  return l*r<=0?0:2*l*r/(l+r);
 }
 const a=tracks[j],b=tracks[j+1],h=b[0]-a[0],p=(t-a[0])/h;
 function at(k){
  return a[k]+(b[k]-a[k])*p*p*(3-2*p)+h*p*(1-p)*((1-p)*slope(j,k)-p*slope(j+1,k));
 }
 const x=at(1)%wrap,y=at(2);
 const waves=[0,8,17].map(delay=>{
  const age=t-impact-delay, u=age/63;
  return {x:tracks.find(r=>r[0]===impact)[1],y:water,radius:6+94*Math.max(0,Math.min(1,u)),opacity:u>=0&&u<=1?Math.sin(Math.PI*u)*(1-u):0}
 });
 return {x,y,angle:at(3),wing:at(4),depth:Math.max(0,y-water),waves}
}
// Original vector stage. All small marks use a fixed seed, including paper flecks.
function scenery(){
 let seed=8219;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)/16777216;
 const f=v=>+v.toFixed(2);
 function marks(n,fn){return Array.from({length:n},(_,i)=>fn(i)).join('')}
 function reed(x,y,s,r,stem,leaf,head){
   const tuft=head?'<path d="M-4-121 Q-6-159 1-157 Q7-157 4-124 Q2-116-4-121" fill="'+head+'"/><path d="M-2-128Q-4-153 1-155" fill="none" stroke="#efb26d" stroke-width="2"/>':'';
   return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')" fill="'+leaf+'"><path d="M0 1 Q-8-86 1-165" fill="none" stroke="'+stem+'" stroke-width="2.6"/><path d="M-2 0Q-5-72-38-109Q-4-87 1-18Q12-83 36-93Q7-62 5 1"/><path d="M0 0Q-6-39-42-60Q-7-51-1-17Q17-65 42-67Q14-54 3 0" fill="'+stem+'"/>'+tuft+'</g>'
 }
 const water=marks(108,()=>{const x=f(899*rnd()),y=f(348+132*rnd()),w=f(8+74*rnd());
 return '<path d="M'+x+' '+y+'q'+f(w/3)+' -2 '+w+' 0q-'+f(w*.43)+' '+f(1+3*rnd())+' -'+w+' 0" opacity="'+f(.21+.56*rnd())+'" fill="'+(rnd()>.36?'#fff4ca':'#489d96')+'"/>'});
 const grain=marks(1070,()=>'<circle cx="'+f(900*rnd())+'" cy="'+f(480*rnd())+'" r="'+f(.25+.9*rnd())+'" opacity="'+f(.09+.34*rnd())+'" fill="'+(rnd()<.42?'#bd6f34':'#fffefa')+'"/>');
 const bank=marks(41,()=>{const x=rnd()*900;
 return reed(f(x),f(339+6*rnd()),f(.1+.39*Math.abs(x/450-1)*rnd()),f(38*rnd()-19),'#549481','#80ada0',rnd()<.4?'#659483':'')});
 const stands=marks(19,i=>{const side=i%2===0;return reed(f(side?110*rnd():794+112*rnd()),f(358+46*rnd()),f(.47+1.12*rnd()),f(-23+38*rnd()),'#347976',i%3?'#569782':'#b5b95b',i%3?'':'#9a6739')});
 const edge=marks(24,i=>{const west=i<12;
 return reed(f(west?190*rnd():720+205*rnd()),f(490+32*rnd()),f(.36+1.12*rnd()),f(-35+58*rnd()),'#164954',i%3?'#216562':'#60854d',i%4?'':'#a3542f')});
 const stars=marks(23,i=>{let x=f(i<10?155+133*rnd():645+117*rnd()),y=f(412+67*rnd());return '<g transform="translate('+x+' '+y+')"><path d="M-11 80Q-10 13 0 0" stroke="#547e48" stroke-width="2" fill="none"/>'+marks(5,k=>'<ellipse cy="-4" rx="2.1" ry="4.4" fill="#fff7d2" transform="rotate('+(k*72)+')"/>')+'<circle r="2.9" fill="#ed9b38"/></g>'});
 const horizon='<path d="M0 158Q85 120 151 178T287 209Q381 193 440 217T643 184Q742 120 900 168V346H0" fill="#edce8c"/><path d="M0 186Q124 149 291 236Q430 260 532 229T659 219Q791 162 900 207V346H0" fill="#acc9a7"/><path d="M0 220Q60 199 162 236T344 268C435 263 474 311 606 254S708 275 796 232Q851 216 900 233V346H0" fill="#78ae9b"/><path d="M0 298Q72 262 219 315Q329 344 457 313T640 303Q725 332 900 261V346H0" fill="#b6cfaa"/><path d="M0 340Q155 317 322 335T600 332Q720 314 900 321V346H0" fill="#629783"/>'+bank;
 const sky='<defs><linearGradient id="cream" x2="0" y2="1"><stop stop-color="#f9efd1"/><stop offset="1" stop-color="#ffe6a9"/></linearGradient><linearGradient id="tide" x2="0" y2="1"><stop stop-color="#b9e0c9"/><stop offset="1" stop-color="#64afa9"/></linearGradient></defs><path fill="url(#cream)" d="M0 0H900V480H0Z"/><circle cx="683" cy="134" r="86" fill="#ffce74"/><circle cx="683" cy="134" r="79" stroke="#f5ab59" stroke-width="1.4" fill="#f6a956"/><path fill="#fff7de" d="M408 125Q430 112 481 113Q513 79 544 110Q591 100 640 123Q511 129 408 125M521 136Q605 129 693 134Q635 139 521 136M724 95Q745 87 765 89Q791 62 822 88Q850 89 879 95Z"/><path d="M395 75q10-1 17 7q2-11 15-15M431 59q8-3 13 4q4-8 12-8M470 82q6 1 9 6q5-8 14-8" stroke="#735630" stroke-width="2" stroke-linecap="round" fill="none"/>';
 const branch='<g stroke="#553b29" stroke-linejoin="round"><path d="M-12 312Q89 267 128 246L89 219L101 220L139 239Q151 227 183 226L232 223L212 231L174 234Q132 251 110 276L-6 354Z" fill="#945531" stroke-width="3"/><path d="M-4 314Q88 276 133 245L166 229L219 226L174 232Q115 259 97 282L-4 332" fill="#d49552" stroke="none"/><path d="M121 254L90 272M139 248L105 271M123 246L104 233M174 229L189 228M32 309L79 287" stroke-width="2" fill="none"/><path d="M100 224Q83 181 55 187Q61 211 100 224M101 224Q83 180 111 171Q121 208 101 224" fill="#798f3f"/><path d="M66 193L98 222L109 186" fill="none" stroke="#ccd268" stroke-width="2"/></g>';
 const back=sky+'<g id="hills">'+horizon+'</g><path fill="url(#tide)" d="M0 346H900V480H0Z"/><use href="#hills" transform="translate(0 692) scale(1 -1)" opacity=".20"/><path d="M652 346L691 346L705 386L667 434L618 475H737L706 421L723 387L693 346Z" fill="#ffe294" opacity=".42"/>'+water+'<path d="M0 346H900" stroke="#fcf6d1" stroke-width="2"/>'+stands+branch;
 const front='<g pointer-events="none">'+edge+stars+reed(15,452,2.08,10,'#1b5050','#215e57','#914626')+reed(890,475,1.96,-12,'#184247','#356855','#974328')+grain+'</g>';
 return {back,front}
}

function layer(cfg,art,frame){
 const p=sample(cfg,frame);
 const wing=art.slice(art.indexOf('<g id="fisher"'),art.lastIndexOf('</svg>')).replace('id="pinion"','id="pinion" transform="rotate('+p.wing+' -90 25)"');
 const bird='<g transform="translate('+p.x+' '+p.y+') rotate('+p.angle+')">'+wing+'</g>';
 const reflection='<use href="#reflection-source" transform="translate(0 '+(2*cfg.water)+') scale(1 -1)" opacity=".25"/>';
 const strip=p.waves.map(w=>'<ellipse cx="'+w.x+'" cy="'+w.y+'" rx="'+w.radius+'" ry="'+w.radius*.135+'" fill="none" stroke="#0c5860" stroke-width="2.5" opacity="'+w.opacity+'"/>').join('');
 const age=(frame%cfg.period+cfg.period)%cfg.period-cfg.impact;
 let spray='';
 if(age>0&&age<29)for(let i=0;i<9;i++){
  const u=age/29, dx=(i%2?1:-1)*(20+10*i)*u, dy=-4*(30+(i*27)%43)*u*(1-u);
  spray+='<circle fill="#fffad9" stroke="#397f81" stroke-width="1" cx="'+(482+dx)+'" cy="'+(346+dy)+'" r="'+((2+i%4)*Math.sin(u*Math.PI))+'"/>'
 }
 return '<g clip-path="url(#sky)"><g id="reflection-source">'+bird+'</g></g><g clip-path="url(#pool)">'+reflection+'<use href="#reflection-source" opacity=".41"/></g>'+strip+spray;
}
let scene;
function draw(cfg,art,frame){
 scene=scene||scenery();
 return '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="480" viewBox="0 0 900 480" role="img" aria-label="芦苇与夕阳间，一只翠鸟俯冲点水"><defs><clipPath id="pool"><rect y="346" width="900" height="134"/></clipPath><clipPath id="sky"><rect width="900" height="346"/></clipPath></defs>'+scene.back+'<g id="live">'+layer(cfg,art,frame)+'</g>'+scene.front+'</svg>'
}
const api={sample,draw,layer};
if(typeof module!=='undefined')module.exports=api;else root.Brush=api
})(globalThis);
