'use strict';
// v0.13 · Görev ödülleri ve Karakterim mağazası
const shopPrices={'2:6':30,'2:7':30,'2:8':60,'4:4':40,'4:5':80};
hues9[2].push('#d8433f','#23a06b','#e8b93c');lookNames9[2].push('Kırmızı','Zümrüt','Altın');lookNames9[4].push('Fes','Taç');
const plain9=traveler9;
traveler9=function(look,hero){
 if(look[4]<4)return plain9(look,hero);
 const hat=look[4]===4?'<path d="M29 17L33 2H53L57 17Z" fill="#c72f35"/><path d="M43 2Q61 3 60 20" fill="none"/>':'<path d="M27 17L25 0L35 9L43 0L51 9L61 0L59 17Z" fill="#ffd34d"/>';
 return plain9([...look.slice(0,4),0],hero).replace(/<\/svg>\s*$/,'<g stroke="#262234" stroke-width="2.6">'+hat+'</g></svg>');
};
let shopAsk='';
const shopTag=(f,v)=>{const id=f+':'+v;return shopPrices[id]&&!s.wardrobe?.includes(id)?` <small>${shopPrices[id]} LC</small>`:''};
function shopBuy(f,v){
 const id=f+':'+v,price=shopPrices[id];s.wardrobe||=[];
 if(!price||s.wardrobe.includes(id))return true;
 if(coins()<price){toast(`${price-coins()} Lingocoin daha lazım. Görev yaparak kazanabilirsin.`);return false}
 if(shopAsk!==id){shopAsk=id;toast(`Satın almak için tekrar dokun: ${price} Lingocoin`);return false}
 s.wardrobe.push(id);save();toast('Yeni eşya dolabında!');return true;
}
function reward(id){
 s.rewards||=[];if(s.rewards.includes(id))return;
 s.rewards.push(id);save();toast('+20 Lingocoin · Karakterim’den yeni kıyafet alabilirsin');
}
addEventListener('DOMContentLoaded',()=>{try{
 const q=Number(localStorage.getItem('lingoverse-gorev'));
 if(q>=3)reward('mektup');if(q>=6)reward('hediye');
 if(localStorage.getItem('lingoverse-mektup'))reward('hikaye');
}catch{}});
