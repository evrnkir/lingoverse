'use strict';
// Coordinates follow the original 16:9 paintings. These layers stay in world
// space with the shops, even when the camera pans across a narrow screen.
function scenery9(a){
 const many=(n,draw)=>Array.from({length:n},(_,j)=>draw(j)).join('');
 const lights=[
  [[12.7,51,9],[17.5,53,8],[24.5,57,7],[97.5,37.8,12],[3.7,17,5],[11.6,19,6],[23.8,18,7],[79.3,19,8],[93.6,18,7]],
  [[41,41.5,6],[44.5,38.7,8],[43,46,5],[55.7,40,7],[58,45,6],[50.4,50,5],[54.7,51,5],[53,50.8,5],[57.7,49.5,5],[26,55,6],[9,55,8],[73,55,7],[91,55,7],[21.7,12,4],[27.6,12.8,4],[36.4,10.4,4],[63.5,7,4],[71.7,6,4],[76.4,2,4]],
  [[18.6,52,9],[37.3,54.3,10],[64.5,50.9,9],[85.1,54.4,9],[10.5,16,8],[24.4,18,8],[77.2,18,8],[90.6,18,7],[49.3,34.5,6],[47.5,34.5,5],[51,34.5,5]]
 ][a];
 const shopGlow=[[[16,62,38,43],[79.5,19,14,30],[96,67,14,43]],[[15,60,34,36],[50,56,27,58],[86,60,34,36]],[[17,62,37,45],[49,48,12,40],[85,62,33,43]]][a];
 const reflections=[[12.5,24.6,79,97.5],[10,26,41,47,51,56,74,90],[8,18.6,37.3,64.5,85,93]][a];
 const hues=['#9acc40','#f8b745','#ff80a0'];
 const sky=a===1?[[66,91,0,10]]:a?[[37,45,0,36],[54,63,0,36]]:[[37,64,0,32]];
 const stars=sky.map(([x,X,y,Y])=>many(17,j=>`<i style="left:${(x+(j*71%97)/97*(X-x)).toFixed(2)}%;top:${(y+(j*37%89)/89*(Y-y)).toFixed(2)}%;opacity:${.4+(j%6)/10}"></i>`)).join('');
 const quay=a!==0?'':`<div class="wake15">${many(27,j=>`<i style="left:${j*37%96}%;top:${(j*19+4)%93}%;width:${1+j%4}%;animation-delay:-${(j*59)%390/100}s"></i>`)}</div>
 <div class="steam15">${many(5,j=>`<i style="animation-delay:-${j*1.2}s"></i>`)}</div>`;
 const birds=a===1?'':`<div class="flock15">${many(3,j=>`<svg viewBox="0 0 50 22" style="left:${[0,16,35][j]}%;top:${[50,5,35][j]}%;width:${[13,10,8][j]}%;animation-delay:-${j*.47}s"><path d="M0 4Q11 0 24 12Q35 1 50 4Q35 5 25 18Q17 8 0 4"/></svg>`)}</div>`;
 const leaves=many(6,j=>`<i style="left:${[6,22,31,66,79,92][j]}%;background:${j%2?hues[a]:'#ffd477'};animation-duration:${10+j%4*2}s;animation-delay:-${(j*7+3)%16}s"></i>`);
 return `<div class="scene15" aria-hidden="true">
 <div class="sun15"></div><div class="stars15">${stars}</div>${birds}${quay}
 <div class="lights15">${shopGlow.map(([x,y,w,h])=>`<b style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></b>`).join('')}
 ${lights.map(([x,y,w])=>`<i style="left:${x}%;top:${y}%;width:${w}%"></i>`).join('')}</div>
 <div class="paving15">${reflections.map((x,j)=>`<b style="left:${x}%;width:${4+j%3*2}%"></b>`).join('')}
 ${many(12,j=>`<i style="left:${(9+j*37)%99}%;top:${(8+j*29)%94}%;animation-delay:-${j*.19}s"></i>`)}</div>
 <div class="breeze15">${leaves}</div>
 </div>`;
}
// Sprigs enter at the edges of the foreground, below the walkable ground.
function garden9(area){
 const palette=[['#ed6266','#ffb897'],['#ffc24e','#fff1b0'],['#f34780','#ff9ec8']][area];
 const sprig=(i,side)=>{
  const x=15+i*17,y=133+(i*11)%15,len=103-i*8+(i*23)%29,angle=(i*47+19*side)%86-29,flower=(i+side)%3!==1;
  let parts=`<path d="M0 0Q16 -38 0 -${len}" stroke="#466943" stroke-width="3" fill="none"/>`;
  for(let n=0;n<5;n++){
   const q=(i*3+n+side)%4,fill=['#285746','#337955','#5d9350','#23604d'][q];
   parts+=`<g transform="translate(${n===4?1:6} ${-len*(.28+n*.16)}) scale(${(n%2?-1:1)*(1-n*.07)} ${1-n*.08}) rotate(${(n*31+i*19)%32-12})">
    <path d="M0 0Q6 -25 40 -22Q25 8 0 0" fill="${fill}"/><path d="M1 -1Q11 -6 32 -18Q9 -13 1 -1" fill="#e7ed8959"/></g>`;
  }
  if(flower)for(let k=0;k<3;k++)parts+=`<g transform="translate(${[0,-10,11][k]} ${-len+[0,9,11][k]}) scale(${k?.75:1})">
  <path d="M0 0C-13 10 -17 -6 -5 -6C-13 -17 7 -18 5 -7C19 -7 10 9 0 0" fill="${palette[k===0?1:0]}"/><circle cy="-4" r="2.5" fill="#ffdf82"/></g>`;
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${parts}</g>`;
 };
 return `<div class="garden15" aria-hidden="true">${[0,1].map(k=>`<svg viewBox="0 0 213 132">${Array.from({length:10},(_,i)=>sprig(i,k)).join('')}</svg>`).join('')}</div>`;
}
