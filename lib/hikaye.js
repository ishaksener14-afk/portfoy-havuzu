/* Hikâye görseli şablonları, 1080x1920. Alt 230 piksel boş kalır: Instagram orada mesaj kutusu gösterir. */
const SABLON=[['kart','Bilgi kartı',1],['tam','Tam fotoğraf',1],['uc','Üç fotoğraf',3],['dergi','Dergi kapağı',1],['etiket','Anahtarlık',1],['sade','Sade beyaz',3]];
const HFONT=['800 40px Figtree','600 40px Figtree','500 40px Figtree','800 40px Sora','600 40px Sora','400 40px Sora','800 40px Manrope','700 40px Manrope','500 40px Manrope','400 40px "DM Serif Display"'];
function logoKirp(i){if(i.krp)return i.krp;const w=i.width,h=i.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(i,0,0);const p=x.getImageData(0,0,w,h).data;let a=w,b=h,s=-1,t=-1;for(let y=0;y<h;y++)for(let k=0;k<w;k++){const n=(y*w+k)*4;if(Math.abs(p[n]-p[0])+Math.abs(p[n+1]-p[1])+Math.abs(p[n+2]-p[2])>60){if(k<a)a=k;if(k>s)s=k;if(y<b)b=y;t=y}}
 return i.krp=s-a<8||t-b<8?[0,0,w,h]:[a,b,s-a+1,t-b+1]}
/* logosu olmayan emlakçıya ofis adından logo: solda amblem, sağda ad. Biçim ofis adına göre değişir, renk emlakçının rengidir */
const OTO=new Map;
function otoLogo(u){const of=(u.ofis||'').trim().replace(/\s+/g,' ');if(!of)return null;const an=of+u.renk;if(OTO.has(an))return OTO.get(an);
 const tr=t=>t.toLocaleLowerCase('tr'),ks=of.split(' '),gn=/^(emlak|gayrimenkul|gayrımenkul|ofis|yatırım|danışmanlık|inşaat|yapı|arsa|konut|real|estate|ltd|a\.?ş)/;let n=ks.findIndex((k,i)=>i&&gn.test(tr(k)));if(n<0)n=ks.length;
 const bas=ks.slice(0,n),son=ks.slice(n).join(' '),hf=((bas[0]||'')[0]+((bas[1]||ks[n]||'')[0]||'')).toLocaleUpperCase('tr'),h=[...of].reduce((q,c)=>(q*31+c.codePointAt(0))>>>0,7);
 const c=document.createElement('canvas'),x=c.getContext('2d'),F=(w,s)=>x.font=`${w} ${s}px Figtree, system-ui, sans-serif`,G=t=>x.measureText(t).width;
 F(800,104);let st=[bas.join(' ')];if(bas.length>1&&G(st[0])>430){let e=1e9;for(let i=1;i<bas.length;i++){const p=[bas.slice(0,i).join(' '),bas.slice(i).join(' ')],w=Math.max(...p.map(G));if(w<e){e=w;st=p}}}
 const bw=Math.max(...st.map(G));let ss=0,sw=0;if(son){for(ss=58;ss>38;ss-=2){F(600,ss);if(G(son)<=Math.max(bw,300))break}F(600,ss);sw=G(son)}
 const A=210,ys=st.length*100+(son?ss*1.1:0),H=Math.max(A,ys+(st.length>1?28:0))+8;c.width=Math.ceil(A+30+Math.max(bw,sw)+6);c.height=Math.ceil(H);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
 x.translate(0,(H-A)/2);x.fillStyle=u.renk;x.beginPath();let my=105;switch(h%5){
 case 0:x.moveTo(105,2);x.lineTo(206,88);x.lineTo(206,196);x.quadraticCurveTo(206,208,194,208);x.lineTo(16,208);x.quadraticCurveTo(4,208,4,196);x.lineTo(4,88);x.closePath();my=132;break;
 case 1:x.arc(105,105,102,0,7);break;
 case 2:x.moveTo(12,8);x.lineTo(198,8);x.lineTo(198,112);x.quadraticCurveTo(194,176,105,208);x.quadraticCurveTo(16,176,12,112);x.closePath();my=96;break;
 case 3:for(let i=0;i<6;i++)x.lineTo(105+103*Math.sin(i*Math.PI/3),105-103*Math.cos(i*Math.PI/3));x.closePath();break;
 default:x.moveTo(10,208);x.lineTo(10,100);x.arc(105,100,95,Math.PI,0);x.lineTo(200,208);x.closePath();my=116}
 x.fill();x.fillStyle='#fff';x.textAlign='center';F(800,hf.length>1?94:120);x.fillText(hf,105,my+(hf.length>1?33:42));x.setTransform(1,0,0,1,0,0);
 x.textAlign='left';let y=(H-ys)/2+(st.length>1?90:80);x.fillStyle='#10201f';F(800,104);for(const t of st){x.fillText(t,A+30,y);y+=100}if(son){x.fillStyle=u.renk;F(600,ss);x.fillText(son,A+32,y-100+ss*1.08+6)}
 c.krp=[0,0,c.width,c.height];OTO.set(an,c);return c}
function hikayeCiz(x,k,d,im){
 const Fi='Figtree',So='Sora',Ma='Manrope',Se='"DM Serif Display"';
 const font=(w,s,f)=>x.font=`${w} ${s}px ${f}, system-ui, sans-serif`;
 const kutu=(a,b,w,h,c,r=0)=>{x.fillStyle=c;x.beginPath();if(r&&x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);x.fill()};
 // yazı: sığmazsa küçülür, en küçük boyda da sığmazsa kısalır
 const Y=(t,a,b,{w=500,s=46,f=Fi,c='#10201f',m=936,al='left',min=26,ls=0}={})=>{t=String(t||'');if(!t)return 0;x.textAlign=al;x.fillStyle=c;const ol=()=>{font(w,s,f);if('letterSpacing'in x)x.letterSpacing=(ls*s).toFixed(1)+'px';return x.measureText(t).width};let g=ol();while(g>m&&s>min){s-=2;g=ol()}
  if(g>m){while(t.length>3&&x.measureText(t+'…').width>m)t=t.slice(0,-1);t=t.trim()+'…'}x.fillText(t,a,b);if('letterSpacing'in x)x.letterSpacing='0px';return s};
 const bol=(t,w,s,f,m,en)=>{for(;;s-=2){font(w,s,f);const o=[];let l='';for(const q of t.split(' ')){const y=l?l+' '+q:q;if(l&&x.measureText(y).width>m){o.push(l);l=q}else l=y}if(l)o.push(l);if(o.length<3||s<=en){if(o.length>2){o[1]=o.slice(1).join(' ');o.length=2}return[o,s]}}};
 const F=(i,a,b,w,h)=>{if(!i){kutu(a,b,w,h,'#d5eff1');const s=Math.min(w,h)*.3,p=a+w/2,q=b+h/2;x.strokeStyle='#008c99';x.lineWidth=s*.09;x.lineJoin='round';x.beginPath();x.moveTo(p-s/2,q);x.lineTo(p,q-s/2);x.lineTo(p+s/2,q);x.moveTo(p-s*.36,q-s*.1);x.lineTo(p-s*.36,q+s/2);x.lineTo(p+s*.36,q+s/2);x.lineTo(p+s*.36,q-s*.1);x.stroke();return}
  const o=Math.max(w/i.width,h/i.height),W=w/o,H=h/o;x.drawImage(i,(i.width-W)/2,(i.height-H)/2,W,H,a,b,w,h)};
 const yuz=(p,q,r,bg,c,f)=>{kutu(p-r,q-r,2*r,2*r,bg,r);Y(d.ini,p,q+r*.29,{w:800,s:Math.round(r*.8),f,c,al:'center'})};
 // logo: sağ üstte beyaz kutuda. Çevresindeki boşluk kırpılır, oranı korunur, geniş ve kare logolar yakın alan kaplar. y en az 220: Instagram üstte profil adını gösterir
 const L=(a,b)=>{if(!d.logo)return;const[X,Z,w,h]=logoKirp(d.logo),o=Math.min(236/w,108/h,Math.sqrt(168e2/(w*h))),W=w*o+30,H=h*o+26;x.save();x.shadowColor='rgba(0,30,34,.28)';x.shadowBlur=18;x.shadowOffsetY=5;kutu(a-W,b,W,H,'#fff',18);x.restore();x.imageSmoothingQuality='high';x.drawImage(d.logo,X,Z,w,h,a-W+15,b+13,w*o,h*o)};
 // kişi satırı: ad ince, ofis kalın
 const K=(a,b,{s=40,f=Fi,c='#10201f',m=936,al='left',min=26}={})=>{let A=d.ad,O=d.tel?d.ofis:'';if(!d.tel&&!d.ofis)return;const I=()=>A+(O?' / ':''),g=()=>{font(400,s,f);const p=x.measureText(I()).width;font(800,s,f);return[p,x.measureText(O).width]};let[p,q]=g();while(p+q>m&&s>min){s-=1;[p,q]=g()}while(p+q>m&&A.length>4){A=A.replace(/…$/,'').slice(0,-1).trim()+'…';[p,q]=g()}
  const l=al=='center'?a-(p+q)/2:a;x.textAlign='left';x.fillStyle=c;font(400,s,f);x.fillText(I(),l,b);font(800,s,f);x.fillText(O,l+p,b)};
 // d.gizli: fiyat yazılmaz, büyük yazıda işlem ve tür durur
 const G=d.gizli,tk=(d.cins||d.tur).toLocaleLowerCase('tr'),bas_=G?d.islem+' '+tk:d.fiyat,ana=d.tel||d.ofis||d.ad,yer=d.mah+', '+d.ilce,oz=d.oz.join(', ');
 x.textBaseline='alphabetic';x.shadowColor='transparent';kutu(0,0,1080,1920,'#fff');
 ({
 tam(){kutu(0,0,1080,1920,'#07363c');F(im[0],0,0,1080,1330);const g=x.createLinearGradient(0,560,0,1340);g.addColorStop(0,'rgba(7,54,60,0)');g.addColorStop(.55,'rgba(7,54,60,.72)');g.addColorStop(1,'#07363c');x.fillStyle=g;x.fillRect(0,560,1080,781);
  if(!G){font(800,44,Fi);const t=x.measureText(d.islem).width;kutu(72,250,t+72,86,'#35d6d4',43);Y(d.islem,108,308,{w:800,s:44,c:'#052d32'})}
  Y(bas_,68,1130,{w:800,s:142,c:'#fff',ls:-.035});Y(d.baslik,72,1226,{w:600,s:56,c:'#fff',min:38});Y(oz+'. '+yer,72,1306,{s:46,c:'#bfe6e8'});kutu(72,1398,936,3,'rgba(255,255,255,.25)');
  L(1008,226);if(d.logo){Y(ana,72,1518,{w:800,s:84,c:'#fff'});K(72,1590,{s:46,c:'#fff'})}else{yuz(147,1525,75,'#fff','#07363c',Fi);Y(ana,256,1518,{w:800,s:76,c:'#fff',m:752});K(256,1582,{s:44,c:'#fff',m:752})}},
 kart(){const b=d.bilgi.slice(0,4),r=b.length>2?2:1,k=(2-r)*234;F(im[0],0,0,1080,830+k);kutu(60,740+k,960,250,'#006d78',36);Y(bas_,96,858+k,{w:800,s:128,c:'#fff',m:884,ls:-.03});Y((G?'':d.islem+' '+tk+', ')+yer,100,938+k,{w:600,s:42,c:'#fff',m:880});
  const R=['#d5eff1','#35d6d4','#f1f5f4','#f1f5f4'];b.forEach((q,i)=>{const g=i==b.length-1&&i%2==0?960:468,a=60+(i%2)*492,y=1014+k+(i>>1)*234;kutu(a,y,g,210,R[i],36);Y(q[0],a+40,y+116,{w:800,s:92,m:g-80,ls:-.03,min:40});Y(q[1],a+40,y+172,{w:600,s:38,m:g-80})});
  kutu(60,1482,960,210,'#10201f',36);L(1020,226);Y(ana,100,1586,{w:800,s:84,c:'#fff',m:880});K(100,1652,{s:40,c:'#fff',m:880})},
 uc(){kutu(0,0,1080,1920,'#0e8c97');kutu(0,0,1080,760,'#35d6d4');const bas=(i,a,b,w,h,o)=>{x.save();x.translate(a+w/2,b+h/2);x.rotate(o*Math.PI/180);x.shadowColor='rgba(0,50,58,.4)';x.shadowBlur=40;x.shadowOffsetY=18;kutu(-w/2,-h/2,w,h,'#fff');x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;F(i,22-w/2,22-h/2,w-44,h-44);x.restore()};
  if(im.length>2){bas(im[1],-40,190,640,470,-5);bas(im[2],520,310,600,470,4);bas(im[0],110,700,780,490,-1.5)}else if(im.length==2){bas(im[1],180,210,860,540,4);bas(im[0],50,630,860,550,-3)}else bas(im[0],70,260,940,860,-2.5);
  Y(bas_,68,1346,{w:800,s:112,f:So,c:'#fff',ls:-.045});Y((G?'':d.islem+' ')+oz,72,1430,{w:600,s:46,f:So,c:'#fff'});Y(yer,72,1496,{w:400,s:46,f:So,c:'#fff'});kutu(0,1550,1080,370,'#073f46');L(1008,226);Y(ana,72,1644,{w:800,s:72,f:So,c:'#fff',ls:-.01});K(72,1712,{s:40,f:So,c:'#fff'})},
 dergi(){kutu(0,0,1080,1920,'#f3efe9');const c='#1b1a18';Y(d.ilce+', Konya',72,194,{w:600,s:36,f:Ma,c,m:450});Y(d.mah,1008,194,{w:600,s:36,f:Ma,c,m:450,al:'right'});
  Y(d.islem+' '+(d.cins?tk:d.tur=='Konut'?'daire':d.tur=='Ticari'?'iş yeri':tk),540,400,{w:400,s:200,f:Se,c,al:'center',m:936,min:50});F(im[0],72,480,936,770);const[l,ls]=bol(d.baslik,400,70,Se,580,40);l.forEach((t,i)=>Y(t,72,1336+i*ls*1.14,{w:400,s:ls,f:Se,c,m:580,min:36}));
  d.bilgi.filter(q=>q[0]!=d.oda).slice(0,3).forEach((q,i)=>Y(q[2],1008,1332+i*58,{w:500,s:38,f:Ma,c,m:320,al:'right'}));kutu(72,1498,936,3,c);L(984,504);if(G)Y(ana,72,1592,{w:800,s:66,f:Ma,c});else{Y(d.fiyat,72,1590,{w:400,s:78,f:Se,c,m:480});Y(ana,1008,1586,{w:800,s:50,f:Ma,c,m:420,al:'right'})}K(72,1670,{s:38,f:Ma,c})},
 etiket(){kutu(0,0,1080,1920,'#ff6a3d');F(im[0],0,0,1080,880);const c='#1c1310',hal=(a,b)=>{for(const[w,q]of[[20,'#6f7a80'],[15,'#b9c3c8'],[6,'#f4f7f8']]){x.strokeStyle=q;x.lineWidth=w;x.beginPath();x.arc(517,684,104,a,b);x.stroke()}};x.lineCap='butt';hal(-Math.PI/2-.02,Math.PI/2+.02);x.save();x.translate(540,1100);x.rotate(-4*Math.PI/180);x.translate(-540,-1100);
  x.shadowColor='rgba(58,18,6,.4)';x.shadowBlur=36;x.shadowOffsetY=16;x.fillStyle='#fff8ee';x.beginPath();x.moveTo(370,660);x.lineTo(710,660);x.lineTo(910,850);x.quadraticCurveTo(930,870,930,900);x.lineTo(930,1470);x.quadraticCurveTo(930,1510,890,1510);x.lineTo(190,1510);x.quadraticCurveTo(150,1510,150,1470);x.lineTo(150,900);x.quadraticCurveTo(150,870,170,850);x.closePath();x.moveTo(580,778);x.arc(540,778,40,0,2*Math.PI,true);x.fill('evenodd');x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;
  x.strokeStyle='#e6d3b8';x.lineWidth=14;x.beginPath();x.arc(540,778,47,0,7);x.stroke();const O={al:'center',c,m:680};Y(d.islem,540,1000,{...O,w:800,s:64,c:'#c93c14'});Y(G?d.cins||d.tur:d.fiyat,540,1122,{...O,w:800,s:116,ls:-.035});const[l,ls]=bol(d.baslik,600,46,Fi,680,34);l.forEach((t,i)=>Y(t,540,1210+i*54,{...O,w:600,s:ls,min:30}));const y=1210+l.length*56+12;Y(oz,540,y,{...O,s:46});Y(yer,540,y+60,{...O,s:46});x.restore();
  x.save();x.shadowColor='rgba(58,18,6,.35)';x.shadowBlur=10;x.shadowOffsetX=5;x.shadowOffsetY=5;x.strokeStyle='#6f7a80';x.lineWidth=20;x.beginPath();x.arc(517,684,104,Math.PI/2+.2,Math.PI*1.5-.2);x.stroke();x.restore();hal(Math.PI/2,Math.PI*1.5);
  L(1020,226);Y(ana,540,1636,{w:800,s:88,c,al:'center'});K(540,1704,{s:42,c,al:'center'})},
 sade(){const n=im.length;if(n>1){F(im[0],72,220,936,660);if(n>2){F(im[1],72,900,458,300);F(im[2],550,900,458,300)}else F(im[1],72,900,936,300)}else F(im[0],72,220,936,980);const g='#5d6866';
  Y((G?'':d.islem+', ')+yer,72,1292,{w:500,s:44,f:Ma,c:g});Y(bas_,66,1416,{w:700,s:120,f:Ma,c:'#111',ls:-.045});Y(d.baslik,72,1496,{w:500,s:44,f:Ma,c:'#111',min:34});kutu(72,1542,936,2,'#111');L(984,244);if(d.logo){Y(ana,72,1628,{w:700,s:64,f:Ma,c:'#111'});K(72,1692,{s:38,f:Ma,c:'#111'})}else{yuz(127,1637,55,'#008c99','#fff',Ma);Y(ana,208,1630,{w:700,s:56,f:Ma,c:'#111',m:800});K(208,1686,{s:36,f:Ma,c:'#111',m:800})}}
 })[k]()}
