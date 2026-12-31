'use strict';
const extras9={
 streets:'<path d="M2 21h20M4 21V9l5-5 5 5v12M14 10l4-3 3 2v12M8 21v-6h3v6M9 9v2m8 1h1m-1 4h1"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C1 9 5-2 12 8c7-10 11 1 0 0"/>',
 paw:'<path d="M7 14q5-9 10 0c7 9-3 6-5 6s-12 3-5-6Z"/><ellipse cx="4" cy="10" rx="1.6" ry="2.2"/><ellipse cx="9" cy="5" rx="1.6" ry="2.5"/><ellipse cx="15" cy="5" rx="1.6" ry="2.5"/><ellipse cx="20" cy="10" rx="1.6" ry="2.2"/>',
 coat:'<path d="M8 3a4.15 4.15 0 0 0 8 0l6 3-2.5 6-3-1.3V21h-10V10.7l-3 1.3L1 6Z"/>',
 quest:'<rect x="4" y="4" width="16" height="18" rx="3"/><path d="M9 2h6v5H9zM8 12l2 2 5-4m-7 8h8"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m17 7-3 7-7 3 3-7z"/><path d="m10 10 4 4"/>',
 pack:'<path d="M9 5a3 3 0 0 1 6 0M5 21a2 2 0 0 1-2-2v-8a9 7 0 0 1 18 0v8a2 2 0 0 1-2 2ZM7 21v-5q0-2 2-2h6q2 0 2 2v5M10 9h4"/>',
 arrow9:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 info9:'<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01"/>',
 full9:'<path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/>',
 cloudy9:'<path d="M6 18a4 4 0 1 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7Z"/>'
};
const hues9=[
 ['#f8b17f','#e08856','#965236','#5e382d'],['#40282a','#973f22','#edac4a','#d5d6d1','#1d2436'],
 ['#ff6832','#178979','#4778dc','#ad5289','#e9a123','#40516a']
];
const lookNames9=[
 ['Açık','Buğday','Esmer','Koyu'],['Kestane','Bakır','Bal','Gümüş','Siyah'],['Turuncu','Petrol','Mavi','Erik','Hardal','Lacivert'],
 ['Dalgalı','Uzun','Kıvırcık','Topuz','Kısa'],['Sade','Gözlük','Bere','Mavi atkı']
];
const locals9=[[0,1,1,1,0],[2,4,4,2,1],[1,0,3,3,0],[0,2,2,0,2],[3,4,0,2,0],[1,3,5,4,1]];
// Ayaklar (44, 159) noktasında. Kol ve bacak eklemleri, saç ve çanta ayrı katmanlar.
let spritePaint15=0;
function traveler9([skin,hair,coat,cut,acc],hero=false){
 const id='art15-'+(++spritePaint15)+'-',dark='#2a2032';
 const colors=[hues9[0][skin],hues9[1][hair],hues9[2][coat],'#465672','#fff1d7','#207c83'];
 const shade=(color,amount)=>'#'+color.slice(1).match(/../g).map(hex=>{
  const v=parseInt(hex,16);
  return Math.round(v+((amount>0?255:0)-v)*Math.abs(amount)).toString(16).padStart(2,'0');
 }).join('');
 const defs=colors.map((color,i)=>`<linearGradient id="${id}${i}" x1="0%" y1="95%" x2="77%" y2="6%">
 <stop stop-color="${shade(color,-.32)}"/><stop offset=".44" stop-color="${color}"/>
 <stop offset=".93" stop-color="${shade(color,i===1?.18:.26)}"/><stop offset="1" stop-color="${shade(color,.42)}"/></linearGradient>`).join('');
 const [S,H,C,P,L,B]=colors.map((_,i)=>'url(#'+id+i+')');
 const tail=cut===1?`<path d="M17 37Q8 81 7 89Q20 97 35 94L68 80L64 39Z"/>`:cut===3?`<circle cx="22" cy="21" r="15"/><path d="M18 11q-9 5-5 13M30 11q-4-6-9-4" stroke="#fff" opacity=".27" fill="none"/>`:'';
 const hairArt=[
 'M12 41Q4 35 13 24L8 22q8-1 16-11l-2-6 15 5Q51 2 55 7l-2 5q17-1 20 15l6 3q-4 9-13 10l-2-8q-6 9-21 10l4-8q-5 6-16 10l-1 9-12 1Z',
 'M16 66C2 46 13 7 43 10Q78 8 71 57L62 39Q56 39 49 28Q45 41 31 45L27 58Q28 69 18 81Z',
 'M12 49Q2 44 9 35Q1 19 20 18Q21 3 37 11Q55-1 60 14Q75 10 73 26Q86 44 63 41L61 35Q56 44 45 37Q40 46 31 41L29 55Z',
 'M15 49Q4 18 30 12Q53 3 65 19Q76 25 70 43Q57 40 49 28Q49 36 28 45L28 55Z',
 'M15 52Q8 19 25 14T62 15Q72 19 70 33Q59 29 55 34Q28 31 29 52Z'
 ][cut];
 const leg=a=>`<g transform="translate(${a==='far'?51:37} 109)"><g class="leg9 ${a}"><path d="M-9 -3h17L6 23H-7Z" fill="${P}"/>
 <g class="shin9"><path d="M-7 16h14L6 40H-7Z" fill="${P}"/><path d="M-7 31H7v6H-7Z" fill="#7582a0"/><path d="M-7 39H6Q18 41 17 49H-8Z" fill="${L}"/><path d="M-7 40h8l4 4h-12Z" fill="${C}"/><path d="M-7 47h22" fill="none" stroke-width="1.7"/></g></g></g>`;
 const arm=a=>`<g class="arm9 ${a}"><path d="M-6 27q-5 16 7 14 9-2 4-15Z" fill="${S}"/><path d="M-7 3Q0-6 7 3L9 29L-8 30Z" fill="${C}"/><path d="M-7 25H8" stroke="#fff0ca" stroke-width="4"/></g>`;
 return `<svg class="sprite9" viewBox="0 0 88 164" aria-hidden="true" stroke="${dark}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2"><defs>${defs}</defs>
 <g fill="${H}">${tail}</g>
 <g transform="translate(59 79)">${arm('far')}</g>
 ${leg('far')}${leg('front')}
 <g class="breath9">
 ${hero?`<g fill="${B}"><rect x="12" y="75" width="23" height="36" rx="8"/><rect x="10" y="90" width="15" height="17" rx="4" fill="#63b7ad"/><path d="M14 83h13" stroke="#ffc16a" stroke-width="3"/><path d="M12 96h10" stroke="#275064" stroke-width="1.5"/><circle cx="17" cy="100" r="2.8" fill="#ffd88c" stroke="#795543" stroke-width="1.4"/></g>`:''}
 <path d="M31 74L42 67h8L60 74Q68 99 65 112L26 112Q22 94 31 74" fill="${C}"/>
 <path d="M25 90q10 18 39 10l1 11H26" fill="#271831" opacity=".2" stroke="none"/>
 <path d="M40 71l11 13 5-11" fill="#fff0d7"/><path d="M51 84v27m7-9 4-6m-31 0 6 6" stroke-width="1.8"/>
 <path d="M53 84v26M39 104l7 3m13-2 3-2" stroke-width="1.2" stroke="#fff2c8" opacity=".8"/><rect x="49" y="84" width="4" height="5" rx="1.5" fill="#ffd395" stroke-width="1.2"/>
 <path d="M34 71Q18 65 23 82l13 2" fill="${C}"/>
 <path d="M35 73l8 9m-3-1v8m17-9v7" stroke="#fff2dc" stroke-width="2"/>
 <g transform="translate(30 80)">${arm('front')}</g>
 ${hero?'<path d="M31 73Q41 79 37 95" stroke="#18374c" stroke-width="5" fill="none"/><path d="M32 74Q39 79 37 88" stroke="#5faca7" stroke-width="2" fill="none"/>':''}
 ${acc===3?'<path d="M27 66Q15 80 39 80l-5 22 12 3 1-25Q67 79 61 67Z" fill="#409bea"/><path d="M36 95l9 2m-9-7 9 2" stroke="#fffbdb"/>':''}
 <g class="face9">
 <path d="M17 44Q16 18 43 17Q68 16 69 44v10Q69 72 49 72Q27 72 22 59Q11 60 13 50Q13 46 17 46Z" fill="${S}"/>
 <path d="M20 44Q17 50 22 57L30 61Q38 74 66 62Q59 76 34 69L22 59Q12 59 14 49Z" fill="#914033" opacity=".26" stroke="none"/>
 <path d="M17 50q4-3 5 4M52 54l1 2h-2" stroke-width="1.5" stroke="#733727" opacity=".59" fill="none"/>
 <path d="${hairArt}" fill="${H}"/>
 <path d="M22 25Q30 15 45 16M28 27Q36 21 39 22" stroke="#fff1bc" stroke-width="3" opacity=".22" fill="none"/>
 <path d="M49 15Q57 13 64 21M27 31q7-2 11-7" stroke="#fff4ce" stroke-width="1.65" opacity=".39" fill="none"/>
 <path d="M36 45l6-1m15 0 5 1" fill="none" stroke-width="2"/>
 <g class="blink9" fill="#191827" stroke="none">
 <ellipse cx="40" cy="52" rx="3.1" ry="4.7"/><ellipse cx="60" cy="52" rx="3.1" ry="4.7"/>
 <circle fill="white" cx="41" cy="50" r="1.35"/><circle fill="white" cx="61" cy="50" r="1.35"/></g>
 <path d="M47 61q4 4 8 0" fill="none" stroke-width="2"/><path d="M33 59h4m25-1h3" stroke="#fb8466" stroke-width="3.8" opacity=".65"/>
 ${acc===1?'<g fill="#fff6" fill-opacity=".28" stroke-width="2"><circle cx="40" cy="52" r="9"/><circle cx="61" cy="52" r="8"/><path d="M49 51h4M30 50l-6-2"/></g>':''}
 ${acc===2?`<path d="M11 38Q8 7 36 7T71 29Z" fill="${C}"/><path d="M9 33Q42 23 71 25L73 36Q33 35 12 45Z" fill="${C}"/><path d="M17 37l1 4m5-6 1 4m5-6 1 4" stroke="#fff9cb"/>`:''}
 </g></g></svg>`;
}
function cat9(){
 return `<svg viewBox="0 0 66 62" aria-hidden="true" stroke="#502f2b" stroke-width="2.6" fill="#ffab48" stroke-linecap="round" stroke-linejoin="round"><path class="tail9" d="M37 56Q5 63 8 41Q7 34 14 37Q10 50 32 48Z"/>
 <path d="M26 34Q12 60 34 57H53Q54 40 50 34"/><path d="M35 38Q31 57 51 56L49 36" fill="#fff2d8"/>
 <path d="M22 22L23 5L34 13Q42 11 47 13L59 5L58 24Q64 43 41 43Q16 44 22 22Z"/>
 <path d="M26 13l4 5-5 2zm28-1-5 6 6 2z" stroke="none" fill="#f57468"/><path d="M34 15l2 6m5-7v6m6-5-2 5" stroke="#ba661f"/><path d="M32 28v4m18-4v4m-11 2h4l-2 2z" stroke-width="3"/><path d="M53 35l9-2m-9 4 9 2m-34-4-10-2m10 4-10 2" stroke-width="1.5"/><circle cx="41" cy="45" r="3" fill="#3ce4dd"/></svg>`;
}
