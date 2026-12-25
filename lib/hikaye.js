/* Hikâye görseli şablonları, 1080x1920. Alt 230 piksel boş kalır: Instagram orada mesaj kutusu gösterir. */
const SABLON=[['kart','Bilgi kartı',1],['tam','Tam fotoğraf',1],['uc','Üç fotoğraf',3],['dergi','Dergi kapağı',1],['etiket','Anahtarlık',1],['sade','Sade beyaz',3]];
const HFONT=['800 40px Figtree','600 40px Figtree','500 40px Figtree','800 40px Sora','600 40px Sora','400 40px Sora','800 40px Manrope','700 40px Manrope','500 40px Manrope','400 40px "DM Serif Display"'];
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
 const yuz=(p,q,r,bg,c,f)=>{x.save();x.beginPath();x.arc(p,q,r,0,7);x.fillStyle=d.logo?'#fff':bg;x.fill();x.clip();if(d.logo)F(d.logo,p-r,q-r,2*r,2*r);else Y(d.ini,p,q+r*.29,{w:800,s:Math.round(r*.8),f,c,al:'center'});x.restore()};
 const kisi=d.ofis&&(d.ad+d.ofis).length<48?d.ad+', '+d.ofis:d.ad,ana=d.tel||d.ad,alt=d.tel?kisi:d.ofis,yer=d.mah+', '+d.ilce,oz=d.oz.join(', ');
 x.textBaseline='alphabetic';x.shadowColor='transparent';kutu(0,0,1080,1920,'#fff');
 ({
 tam(){kutu(0,0,1080,1920,'#07363c');F(im[0],0,0,1080,1330);const g=x.createLinearGradient(0,560,0,1340);g.addColorStop(0,'rgba(7,54,60,0)');g.addColorStop(.55,'rgba(7,54,60,.72)');g.addColorStop(1,'#07363c');x.fillStyle=g;x.fillRect(0,560,1080,781);
  font(800,44,Fi);const t=x.measureText(d.islem).width;kutu(72,250,t+72,86,'#35d6d4',43);Y(d.islem,108,308,{w:800,s:44,c:'#052d32'});
  Y(d.fiyat,68,1130,{w:800,s:142,c:'#fff',ls:-.035});Y(d.baslik,72,1226,{w:600,s:56,c:'#fff',min:38});Y(oz+'. '+yer,72,1306,{s:46,c:'#bfe6e8'});kutu(72,1398,936,3,'rgba(255,255,255,.25)');
  yuz(147,1525,75,'#fff','#07363c',Fi);Y(ana,256,1518,{w:800,s:76,c:'#fff',m:752});Y(alt,256,1582,{s:44,c:'#bfe6e8',m:752})},
 kart(){const b=d.bilgi.slice(0,4),r=b.length>2?2:1,k=(2-r)*234;F(im[0],0,0,1080,830+k);kutu(60,740+k,960,250,'#006d78',36);Y(d.fiyat,96,858+k,{w:800,s:128,c:'#fff',m:884,ls:-.03});Y(d.islem+' '+d.tur.toLocaleLowerCase('tr')+', '+yer,100,938+k,{w:600,s:42,c:'#fff',m:880});
  const R=['#d5eff1','#35d6d4','#f1f5f4','#f1f5f4'];b.forEach((q,i)=>{const g=i==b.length-1&&i%2==0?960:468,a=60+(i%2)*492,y=1014+k+(i>>1)*234;kutu(a,y,g,210,R[i],36);Y(q[0],a+40,y+116,{w:800,s:92,m:g-80,ls:-.03,min:40});Y(q[1],a+40,y+172,{w:600,s:38,m:g-80})});
  kutu(60,1482,960,210,'#10201f',36);Y(ana,100,1586,{w:800,s:84,c:'#fff',m:880});Y(alt,100,1650,{w:600,s:38,c:'#fff',m:880})},
 uc(){kutu(0,0,1080,1920,'#0e8c97');kutu(0,0,1080,760,'#35d6d4');const bas=(i,a,b,w,h,o)=>{x.save();x.translate(a+w/2,b+h/2);x.rotate(o*Math.PI/180);x.shadowColor='rgba(0,50,58,.4)';x.shadowBlur=40;x.shadowOffsetY=18;kutu(-w/2,-h/2,w,h,'#fff');x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;F(i,22-w/2,22-h/2,w-44,h-44);x.restore()};
  if(im.length>2){bas(im[1],-40,190,640,470,-5);bas(im[2],520,310,600,470,4);bas(im[0],110,700,780,490,-1.5)}else if(im.length==2){bas(im[1],180,210,860,540,4);bas(im[0],50,630,860,550,-3)}else bas(im[0],70,260,940,860,-2.5);
  Y(d.fiyat,68,1346,{w:800,s:112,f:So,c:'#fff',ls:-.045});Y(d.islem+' '+oz,72,1430,{w:600,s:46,f:So,c:'#fff'});Y(yer,72,1496,{w:400,s:46,f:So,c:'#fff'});kutu(0,1550,1080,370,'#073f46');Y(ana,72,1640,{w:800,s:68,f:So,c:'#fff',ls:-.01});Y(alt,72,1704,{w:400,s:40,f:So,c:'#a9e6e6'})},
 dergi(){kutu(0,0,1080,1920,'#f3efe9');const c='#1b1a18';Y(d.ilce+', Konya',72,194,{w:600,s:36,f:Ma,c,m:450});Y(d.islem+' '+(d.tur=='Konut'?'daire':d.tur.toLocaleLowerCase('tr')),1008,194,{w:600,s:36,f:Ma,c,m:450,al:'right'});
  Y(d.mah,540,414,{w:400,s:240,f:Se,c,al:'center',m:936,min:50});F(im[0],72,480,936,770);const[l,ls]=bol(d.baslik,400,70,Se,580,40);l.forEach((t,i)=>Y(t,72,1336+i*ls*1.14,{w:400,s:ls,f:Se,c,m:580,min:36}));
  d.bilgi.filter(q=>q[0]!=d.oda).slice(0,3).forEach((q,i)=>Y(q[2],1008,1332+i*58,{w:500,s:38,f:Ma,c,m:320,al:'right'}));kutu(72,1498,936,3,c);Y(d.fiyat,72,1600,{w:400,s:78,f:Se,c,m:480});Y(ana,1008,1578,{w:800,s:46,f:Ma,c,m:420,al:'right'});Y(alt,1008,1634,{w:500,s:34,f:Ma,c,m:420,al:'right'})},
 etiket(){kutu(0,0,1080,1920,'#ff6a3d');F(im[0],0,0,1080,880);const c='#1c1310';x.save();x.translate(540,1100);x.rotate(-4*Math.PI/180);x.translate(-540,-1100);
  x.shadowColor='rgba(58,18,6,.4)';x.shadowBlur=36;x.shadowOffsetY=16;x.fillStyle='#fff8ee';x.beginPath();x.moveTo(370,660);x.lineTo(710,660);x.lineTo(910,850);x.quadraticCurveTo(930,870,930,900);x.lineTo(930,1470);x.quadraticCurveTo(930,1510,890,1510);x.lineTo(190,1510);x.quadraticCurveTo(150,1510,150,1470);x.lineTo(150,900);x.quadraticCurveTo(150,870,170,850);x.closePath();x.moveTo(588,778);x.arc(540,778,48,0,2*Math.PI,true);x.fill('evenodd');x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;
  x.strokeStyle=c;x.lineWidth=10;x.beginPath();x.arc(540,778,60,0,7);x.stroke();const O={al:'center',c,m:680};Y(d.islem,540,1000,{...O,w:800,s:64,c:'#c93c14'});Y(d.fiyat,540,1122,{...O,w:800,s:116,ls:-.035});const[l,ls]=bol(d.baslik,600,46,Fi,680,34);l.forEach((t,i)=>Y(t,540,1210+i*54,{...O,w:600,s:ls,min:30}));const y=1210+l.length*56+12;Y(oz,540,y,{...O,s:46});Y(yer,540,y+60,{...O,s:46});x.restore();
  for(const[w,q]of[[22,'#5c6468'],[10,'#dfe5e7']]){x.strokeStyle=q;x.lineWidth=w;x.beginPath();x.arc(478,640,140,0,7);x.stroke()}
  Y(ana,540,1636,{w:800,s:88,c,al:'center'});Y(alt,540,1700,{w:600,s:42,c,al:'center'})},
 sade(){const n=im.length;if(n>1){F(im[0],72,220,936,660);if(n>2){F(im[1],72,900,458,300);F(im[2],550,900,458,300)}else F(im[1],72,900,936,300)}else F(im[0],72,220,936,980);const g='#5d6866';
  Y(d.islem+', '+yer,72,1292,{w:500,s:44,f:Ma,c:g});Y(d.fiyat,66,1416,{w:700,s:120,f:Ma,c:'#111',ls:-.045});Y(d.baslik,72,1496,{w:500,s:44,f:Ma,c:'#111',min:34});kutu(72,1542,936,2,'#111');yuz(127,1637,55,'#008c99','#fff',Ma);
  Y(d.ad,208,1626,{w:700,s:42,f:Ma,c:'#111',m:d.tel?370:800});Y(d.ofis,208,1676,{w:500,s:34,f:Ma,c:g,m:d.tel?370:800});Y(d.tel,1008,1656,{w:700,s:56,f:Ma,c:'#111',m:400,al:'right'})}
 })[k]()}
