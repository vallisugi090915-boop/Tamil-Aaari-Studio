const fs = require("fs");
fs.mkdirSync("assets",{recursive:true});
function leaf(x,y,a,s,c){
 let v=`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 Q-34 -43 0 -100 Q34 -45 0 0" fill="${c}" stroke="#bdad78" stroke-width="1.4"/>`;
 for(let i=1;i<19;i++){let y=-i*5,w=20*Math.sin(Math.PI*i/20);v+=`<path d="M0 ${y+5} Q${-w*.55} ${y-1} ${-w} ${y-8} M0 ${y+5} Q${w*.55} ${y-1} ${w} ${y-8}" fill="none" stroke="#dfc78a" stroke-opacity=".65" stroke-width="1.1"/>`;}
 return v+'<path d="M0 0 Q-3 -47 0 -100" fill="none" stroke="#e0c789" stroke-width="1.6"/></g>';
}
function flower(x,y,r,c,n=10){
 let v=`<g transform="translate(${x} ${y})" filter="url(#shadow)">`;
 for(let layer=0;layer<2;layer++)for(let j=0;j<n;j++){
 let q=r*(layer?.61:1),a=j*360/n+layer*180/n;
 v+=`<g transform="rotate(${a})"><path d="M0 2 C${-q*.45} ${-q*.38} ${-q*.48} ${-q*.88} 0 ${-q} C${q*.48} ${-q*.88} ${q*.45} ${-q*.38} 0 2" fill="url(#petal${layer})" stroke="${c[1]}" stroke-width=".9"/>`;
 for(let k=-5;k<=5;k++){let xx=k*q*.043;v+=`<path d="M${k*q*.012} 0 Q${xx*1.65} ${-q*.52} ${xx} ${-q*(.95-Math.abs(k)*.033)}" fill="none" stroke="${c[0]}" stroke-opacity=".78" stroke-width="1.1"/>`;}
 v+='</g>';
 }
 v+='<circle r="12" fill="#b58a43" stroke="#f5d68e" stroke-width="2"/>';
 for(let i=0;i<36;i++){let a=i*2.4,rr=1.85*Math.sqrt(i);v+=`<circle cx="${rr*Math.cos(a)}" cy="${rr*Math.sin(a)}" r="1.6" fill="#f3d389"/>`;}
 return v+'</g>';
}
function bouquet(cx,cy,s,c){
 let v=`<g transform="translate(${cx} ${cy}) scale(${s})">`;
 let branches=[[-15,120,-110,-120],[-5,115,95,-115],[0,115,0,-170],[0,100,130,-10],[-12,105,-135,-5]];
 branches.forEach(([x,y,tx,ty],i)=>{
 v+=`<path d="M${x} ${y} Q${tx*.6} ${ty*.2} ${tx} ${ty}" fill="none" stroke="#ba9e62" stroke-width="4"/>`;
 for(let t of [.35,.55,.75,.9])for(let side of [-1,1])v+=leaf(x+(tx-x)*t,y+(ty-y)*t,side*(42+Math.abs(tx)*.12),t>.7?.48:.62,["#49664e","#71805c","#405e4c"][(i+Math.round(t*10))%3]);
 });
 for(let [x,y,r] of [[-86,-85,49],[12,-130,57],[91,-77,45],[-118,0,36],[18,-25,65],[100,16,35]])v+=flower(x,y,r,c);
 return v+'</g>';
}
for(let [name,bg,c1,c2,hoop] of [
 ["hero","#164638","#f5d797","#a77932",true],
 ["bridal","#6e263b","#f3c18c","#a95146",true],
 ["botanical","#e4d0b7","#f5cfb9","#c37470",false],
 ["heritage","#293d38","#ecd28a","#a07836",true],
 ["detail","#7f3e4c","#f1adba","#a94365",false]]){
 let [w,h]=name==="hero"?[820,700]:[680,520],c=[c1,c2];
 let v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs>
 <linearGradient id="petal0" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset=".48" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient>
 <linearGradient id="petal1" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset=".5" stop-color="${c2}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
 <linearGradient id="wood" x2="1" y2="1"><stop stop-color="#f1d5a2"/><stop offset=".35" stop-color="#ad7040"/><stop offset=".65" stop-color="#e5ba81"/><stop offset="1" stop-color="#794325"/></linearGradient>
 <filter id="shadow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="1" dy="3" stdDeviation="2" flood-color="#16080d" flood-opacity=".55"/></filter>
 <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/></filter>
 <pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5 M1 0V5" stroke="#f6d9bd" stroke-opacity=".13" stroke-width=".7"/><path d="M0 4H5 M4 0V5" stroke="#160914" stroke-opacity=".2" stroke-width=".7"/></pattern></defs>
 <rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="${h}" fill="url(#weave)"/><rect width="${w}" height="${h}" filter="url(#grain)" opacity=".12" style="mix-blend-mode:soft-light"/> `;
 if(hoop){
 let cx=w*.52,cy=h*.51,r=h*.415;
 v+=`<g transform="translate(${cx} ${cy})" filter="url(#shadow)"><circle r="${r+12}" fill="none" stroke="#30151c" stroke-width="26" opacity=".45" transform="translate(6 9)"/><circle r="${r+8}" fill="none" stroke="url(#wood)" stroke-width="19"/><circle r="${r-2}" fill="none" stroke="#efc18c" stroke-width="2"/><g transform="translate(0 ${-r-13})"><rect x="-21" y="-11" width="42" height="17" rx="4" fill="url(#wood)"/><rect x="-5" y="-24" width="10" height="18" rx="2" fill="#c69a52"/><path d="M-15 -22H15" stroke="#e3c284" stroke-width="6" stroke-linecap="round"/></g></g>`;
 v+=bouquet(cx,cy+18,r/225,c);
 }else v+=bouquet(w*.5,h*.53,h/420,c);
 fs.writeFileSync("assets/"+name+".svg",v+"</svg>");
}

for(let [name,bg,cloth,trim,c] of [
 ["model-bridal","#e6c9b8","#64283b","#e0b16d",["#f7c9a7","#b86d60"]],
 ["model-festive","#d9cbb3","#315346","#d7b76c",["#f1d18b","#ac8138"]],
 ["model-modern","#e8d6ca","#a65d71","#efc3a1",["#f5d1bb","#c7767f"]]]){
 let v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 520"><defs>
 <linearGradient id="cloth" x2="1" y2="1"><stop stop-color="${cloth}"/><stop offset=".5" stop-color="${cloth}"/><stop offset="1" stop-color="#301b28"/></linearGradient>
 <linearGradient id="petal0" x2="1" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="petal1" x2="1" y2="1"><stop stop-color="${c[1]}"/><stop offset=".5" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
 <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="2" dy="4" stdDeviation="3" flood-opacity=".35"/></filter>
 <pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5 M1 0V5" stroke="#fff" stroke-opacity=".12" stroke-width=".7"/></pattern></defs>
 <rect width="680" height="520" fill="${bg}"/><rect width="680" height="520" fill="url(#weave)"/>
 <ellipse cx="340" cy="467" rx="205" ry="18" fill="#57382c" opacity=".12"/>
 <g filter="url(#shadow)"><path d="M245 88 Q275 76 297 73 Q340 177 383 73 Q405 76 435 88 L532 157 L492 248 L438 216 L447 427 Q340 446 233 427 L242 216 L188 248 L148 157Z" fill="url(#cloth)" stroke="${trim}" stroke-width="3"/>
 <path d="M297 73 Q340 177 383 73 M290 78 Q340 191 390 78 M235 406 Q340 426 445 406 M234 417 Q340 438 446 417 M157 178 L196 230 M523 178 L484 230" fill="none" stroke="${trim}" stroke-width="4"/>
 <path d="M245 90 Q263 151 242 216 M435 90 Q417 151 438 216 M270 182 Q280 260 260 396 M410 182 Q400 260 420 396" fill="none" stroke="${trim}" stroke-opacity=".4" stroke-width="2"/></g>`;
 for(let side of [-1,1]){
 for(let i=0;i<4;i++){
 let x=340+side*(52+i*18),y=145+i*46;
 v+=flower(x,y,13+i*.8,c,8);
 v+=leaf(x+side*7,y+18,side*45,.22,"#71805c");
 }
 for(let i=0;i<5;i++)v+=flower(340+side*(14+i*21),397+Math.sin(i*.7)*3,9,c,7);
 }
 v+='</svg>';fs.writeFileSync("assets/"+name+".svg",v);
}
