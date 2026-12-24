// Original artwork. The expensive details are painted once, off the scroll path.
function paintOffice(width) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = Math.round(width * 5 / 8);
  const c = canvas.getContext('2d', { alpha: false });
  c.scale(width/1600, canvas.height/1000);
  let seed = 69207;
  function random() { seed = (Math.imul(1664525,seed) + 1013904223) >>> 0; return seed/4294967296; }
  const rand = (a,b) => a+random()*(b-a);
  const gradient = (g,colors) => {
    colors.forEach((col,i) => g.addColorStop(i/(colors.length-1),col));
    return g;
  };
  const linear = (x,y,x2,y2,...colors) => gradient(c.createLinearGradient(x,y,x2,y2),colors);
  const rect = (x,y,w,h,color) => { c.fillStyle=color; c.fillRect(x,y,w,h); };
  const oval = (x,y,w,h,color) => {
    c.fillStyle=color; c.beginPath(); c.ellipse(x,y,w,h,0,0,Math.PI*2); c.fill();
  };
  function glow(x,y,w,h,color) {
    c.save(); c.translate(x,y); c.scale(w,h);
    const g=gradient(c.createRadialGradient(0,0,0,0,0,1),[color,color.slice(0,7)+'00']);
    rect(-1,-1,2,2,g); c.restore();
  }
  function path(d,fill,stroke,weight=1) {
    const p = new Path2D(d);
    if (fill) { c.fillStyle=fill; c.fill(p); }
    if (stroke) { c.lineWidth=weight; c.strokeStyle=stroke; c.stroke(p); }
    return p;
  }
  const line=(d,color,w) => path(d,null,color,w);
  // Window and a distant city seen through wet glass
  rect(0,0,1600,1000,linear(0,0,0,700,'#04101c','#0a3046','#246782','#102f42'));
  glow(1080,455,600,520,'#39c4e095');
  glow(1190,490,330,260,'#8bf9ff82');
  function light(x,y,size,col) {
    glow(x,y,size*3.5,size*3.5,col+'44');
    oval(x,y,size,size,col+'98');
    oval(x,y,size*.78,size*.78,col+'4d');
  }
  const lights=['#78ecff','#ebfcff','#61caff','#228cdb','#ffb679','#ff8745'];
  for(let layer=0;layer<3;layer++){
    let x=380;
    while(x<1690) {
      const w=rand(40,120), y=rand(305,544)+layer*62-((x>749&&x<910)?85:0);
      const color=['#123a502f','#102d42a0','#091f31de'][layer];
      rect(x,y,w,740-y,color);
      rect(x+w*.14,y-12,w*.55,12,color);
      if(random()<.5) {
        rect(x+w*.35,y-69,2,62,color);
        light(x+w*.35,y-71,2,'#ff7054');
      }
      for(let row=y+9;row<688;row+=13) {
        for(let col=x+4;col<x+w-5;col+=11) {
          if(random()<.56) continue;
          const hue=lights[Math.floor(rand(0,random()<.74?4:6))];
          rect(col,row,rand(2,9),rand(2,5),hue+'6a');
          if(random()<.24)light(col,row,rand(1,5),hue);
        }
      }
      x+=w+rand(1,18);
    }
  }
  for(let i=0;i<155;i++) light(rand(480,1550),rand(440,680),rand(1,7),lights[Math.floor(rand(0,6))]);
  glow(1050,462,343,270,'#40f3ff74');
  // Soften the skyline at a different focal distance.
  const blur=document.createElement('canvas');
  blur.width=Math.round(width*.46); blur.height=Math.round(canvas.height*.46);
  const b=blur.getContext('2d');
  b.drawImage(canvas,0,0,blur.width,blur.height);
  c.filter='blur('+Math.max(1,width/550)+'px)';
  c.drawImage(blur,-3,-3,1606,1006);
  c.filter='none';
  // A few nearer lights stay visible through the rain.
  const glassSeed=seed;
  c.save();
  c.filter='blur(1.5px)';
  for (let i=0;i<70;i++) {
    const x=rand(649,1180), y=rand(350,542) + (x>895?32:-26);
    light(x,y,rand(1.7,5.4),lights[Math.floor(rand(0,6))]);
  }
  c.restore();
  seed=glassSeed;
  for(let i=0;i<850;i++) {
    const x=rand(570,1550), y=rand(0,649), r=random()**3;
    rect(x,y,.3+r,rand(2,60),'#9dddff0b');
    oval(x,y,.5+r,.6+2*r,'#99e6ff24');
    rect(x,y+r,.75+r,1,'#beebff40');
  }
  for(const [x,w] of [[580,78],[791,26],[1164,34],[1550,36]]) {
    rect(x,0,w,720,linear(x,0,x+w,0,'#0b2635','#05141e','#02090f','#09202d'));
    rect(x+w,0,2,687,'#50c7e667');
    rect(x-5,0,4,687,'#020a10b0');
    glow(x+w+2,396,24,366,'#43deff22');
  }
  rect(0,0,587,760,'#071017');
  rect(0,648,1600,86,'#05121c');
  rect(0,650,1600,3,'#3daeca7a');
  rect(0,661,1600,18,linear(0,661,0,679,'#123545','#071017'));
  glow(1045,484,530,386,'#008ee535');
  // Desk, fine grain and screen reflection
  rect(0,711,1600,289,linear(0,711,0,960,'#133043','#0b1821','#040a0e'));
  glow(1020,790,540,141,'#0793bc99');
  for(let i=0;i<3600;i++) {
    const x=rand(325,1600),y=rand(711,986);
    rect(x,y,rand(4,151),rand(.2,1.6),random()<.5?'#79e3ff0d':'#03081033');
  }
  glow(990,828,265,50,'#6bf4ff66');
  // A plant on the windowsill
  glow(689,746,146,23,'#000408ef');
  for(let i=0;i<38;i++) {
    c.save(); c.translate(687+rand(-25,25),646);
    c.rotate(rand(-1.13,1.04)); c.scale(rand(.55,1.25),rand(.4,1.25));
    path('M0 38 Q-8 -63 20 -136 Q43 -161 47 -190 C50 -109 2 -102 0 38',
      linear(0,0,41,-6,'#02090d','#071921','#164254','#071720'),'#1f5a6688');
    c.restore();
  }
  path('M626 629L746 629L733 742Q686 753 641 741Z',linear(626,0,746,0,'#07161f','#03090e','#08151d','#123145'));
  oval(686,629,60,7,'#02090e');
  line('M627 629Q688 640 746 629','#37809a',2);
  // Ceramic coffee cup
  glow(797,803,112,21,'#02080cef');
  line('M760 733C702 714 717 787 769 778','#020910',14);
  line('M754 730C708 719 721 780 758 776','#2b6576',1.4);
  path('M746 710L842 710L836 792C833 811 756 809 753 792Z',linear(746,0,842,0,'#173341','#061019','#02060c','#06101a','#0c3849','#217591'));
  oval(794,710,48,9,'#060c13');
  line('M746 710C746 697 842 697 842 710C842 721 752 721 746 710','#69cee1',1.6);
  // Laptop, editor and keyboard
  glow(1044,596,323,302,'#00cdff54');
  glow(1070,805,285,26,'#000000');
  path('M846 470 Q844 460 854 459 L1199 435 Q1211 434 1213 445 L1236 739 L876 749Z','#01060c','#4ba5be',3);
  path('M852 472 L1201 447 L1226 723 L884 737Z','#082033');
  c.save(); c.transform(.99,-.056,.10,.964,856,474);
  rect(0,0,346,266,linear(0,0,321,227,'#071628','#09223a','#052136'));
  rect(0,0,346,15,'#143449');
  rect(0,15,59,246,'#091825');
  rect(0,257,346,9,'#0784aa');
  for(let i=0;i<3;i++) oval(7+i*7,7,1.8,1.8,['#fa7d62','#f5e5ab','#56cde5'][i]);
  for(let i=0;i<18;i++){
    rect(6,23+i*13,5,5,'#427894');
    rect(17,22+i*7,3,3,i%3?'#69b9d4':'#f4bb71');
    rect(23,22+i*7,rand(12,30),2,'#608798');
  }
  const syntax=['#42deff','#70e2ff','#dfb0f3','#8ebaff','#f6c193','#aaffed','#f5f6f8'];
  c.font='4px Consolas,monospace';
  for(let i=0;i<36;i++) {
    const y=24+i*6.3;
    c.fillStyle='#82aec8'; c.fillText(i+1,65,y);
    if(i%9===7)continue;
    let x=78+Math.min(i%9,8-i%9)*9;
    for(let j=0;j<rand(2,10);j++){
      const len=rand(6,31), color=syntax[Math.floor(rand(0,7))];
      for(let k=0;k<len;k+=2.3) rect(x+k,y-rand(1.2,3.4),1.7,rand(1.6,3.5),color);
      x+=len+4;
    }
    rect(320,20+2*i,rand(5,23),1,'#5ab9cf');
  }
  glow(116,50,198,190,'#10beff22');
  c.restore();
  path('M876 749L1236 739L1367 805L943 814Z',linear(900,736,920,818,'#19546c','#529bb1','#1f5167'),'#97eaff');
  path('M943 814L1367 805L1363 813L955 825Q946 825 943 820L878 758L876 749Z','#081419','#337795');
  for(let j=0;j<6;j++)for(let i=0;i<15;i++){
    const x=894+j*8+i*(21.4+j*.34), y=752+j*6.1-i*.52;
    path('M'+x+' '+y+'l18.5 -.5 6 4.6 -19 .6Z','#011321');
    rect(x+9,y+1,3,1,'#4ee2ff');
  }
  line('M1053 794l105 -2 27 13 -116 2Z','#0b3f51');
  glow(1026,620,259,251,'#01bdff1e');
  // Hands and sleeves in the foreground
  path('M1198 816L1141 797 1108 776 Q1094 770 1081 765L1035 755Q1022 756 1018 765Q1001 764 998 776L1013 775L1031 772L1051 779L1092 807L1162 853Z',linear(1070,754,1057,806,'#66cdde','#204857','#122332','#050c12'),'#317390');
  line('M1018 765L1037 763L1062 771M1031 772L1058 771L1079 781','#091c28',3);
  path('M1165 781Q1134 793 1126 837L1193 899L1309 822Z','#07101a','#246181',2);
  // Profile, neck and thin glasses
  const face=path('M1252 265C1226 282 1222 305 1220 333L1214 356Q1212 364 1217 371L1213 388L1195 422Q1191 430 1214 434L1215 448L1224 454L1220 461L1228 469L1231 486Q1238 503 1277 496Q1292 510 1300 557L1502 503L1457 375L1423 225Z',
    linear(1209,396,1350,341,'#87def1','#21647b','#183343','#141d27','#060a12','#02050a'));
  c.save(); c.clip(face);
  glow(1212,388,118,120,'#030b16dc');
  glow(1243,431,54,52,'#85605c54');
  glow(1278,479,96,37,'#03070df7');
  glow(1241,326,80,41,'#02070dfc');
  glow(1214,420,32,12,'#15dfffcc');
  glow(1262,370,61,43,'#013251bb');
  for(let i=0;i<2100;i++) {
    let x=rand(1212,1304),y=rand(432,500);
    if(y>466-(x-1240)*.65+rand(-8,10)) rect(x,y,.9,2,'#0407128c');
  }
  c.restore();
  line('M1215 362L1212 387L1195 422Q1191 430 1214 434M1216 448L1224 454M1228 469L1231 486Q1237 500 1252 498','#8eeeff',1.6);
  path('M1204 367L1220 372L1228 407Q1226 413 1214 411Q1203 398 1204 367Z','#00bdfa4a','#020913',4);
  line('M1206 366L1301 360','#02060a',6);
  line('M1204 364L1295 358M1206 372L1208 390','#55cce3',1.8);
  // Tousled curls, layered from the cyan edge light into shadow
  path('M1247 349C1185 284 1218 200 1272 181C1401 124 1493 200 1509 280Q1532 339 1467 435L1334 420L1276 376Z','#02070e');
  const locks=[];
  for(let i=0;i<530;i++){
    const a=rand(-3.6,.82), r=Math.sqrt(random()), x=1360+Math.cos(a)*141*r, y=300+Math.sin(a)*135*r;
    if(y>309&&x<1260)continue;
    locks.push({x,y,r});
  }
  for (const {x,y,r} of locks.sort((a,b)=>b.r-a.r)) {
    const size=rand(9,27), lit=x<1340&&r>.79;
    const edge=lit?(r>.94?'#49bad5':'#16445b'):'#0c1b28';
    oval(x,y,size,size,linear(x-size,y-size*.23,x-size*.48,y,edge,'#070e19','#02060a'));
    for(let i=0;i<9;i++){
      c.beginPath();
      c.arc(x+rand(-7,7),y+rand(-7,7),size*rand(.75,1.13),rand(1,3.3),rand(4,6));
      c.lineWidth=rand(.45,2.5);
      c.strokeStyle=random()<.13?edge:'#02060dee';
      c.stroke();
    }
  }
  glow(1379,272,173,174,'#01050bff');
  glow(1345,312,140,123,'#01060bfa');
  path('M1290 380C1272 337 1326 334 1321 377Q1315 417 1297 407Z',linear(1285,364,1310,381,'#235164','#10202d','#070e17'));
  line('M1290 378Q1284 359 1295 357Q1318 351 1300 388L1296 387','#060c16',5);
  line('M1289 379Q1276 348 1301 348','#4093a5',1.6);
  // Hoodie and folded fabric
  path('M1266 549Q1270 525 1300 507Q1375 449 1453 426Q1471 407 1493 433Q1544 449 1601 512L1640 1090L1038 1051Q1092 974 1103 915L1146 855L1173 724Q1186 640 1228 610L1269 573Z',linear(1180,662,1540,801,'#2a758e','#0a2233','#061322','#030910','#04080e'),'#35738a',2);
  path('M1272 585Q1247 525 1297 496Q1357 447 1453 422Q1461 406 1477 418L1499 434Q1553 452 1614 506L1662 835Q1487 790 1422 702Q1369 615 1272 585Z',
    linear(1345,462,1499,716,'#255976','#10283c','#060e1b','#07131e','#02080f'));
  function fold(d,col,blur,width) {
    c.filter='blur('+blur+'px)'; line(d,col,width); c.filter='none';
  }
  fold('M1291 568Q1251 530 1370 470L1446 432','#4accf4ac',6,8);
  fold('M1303 588Q1240 547 1466 425','#050a10de',11,21);
  fold('M1352 560Q1422 493 1503 474Q1556 480 1610 570','#000913dd',13,45);
  fold('M1285 575Q1371 600 1459 681Q1498 721 1606 753','#16364c99',9,18);
  fold('M1279 568Q1384 585 1445 674Q1476 727 1611 756','#01060c',9,30);
  path('M1115 948Q1065 898 1125 833Q1157 767 1174 692Q1194 594 1281 574Q1343 563 1375 665L1512 1003L1167 1009Z',linear(1173,677,1396,755,'#24617b','#0b1d2c','#07111c','#02070d','#040912'));
  fold('M1285 582Q1210 580 1171 737L1148 794','#5dd8ff99',6,7);
  fold('M1169 754Q1222 625 1281 606','#050c16',11,21);
  fold('M1244 620Q1313 588 1338 713','#24506a66',14,27);
  fold('M1207 772Q1299 709 1350 694M1135 825Q1211 793 1270 765','#02060e',8,23);
  fold('M1134 817Q1219 782 1273 770','#28556d70',6,9);
  fold('M1381 674Q1399 801 1348 912','#020408',16,51);
  line('M1151 786Q1163 751 1174 692Q1196 590 1261 580M1260 543Q1267 508 1303 491L1342 466','#70dfffbd',2);
  glow(1530,845,493,490,'#010308ed');
  // Fine film grain, fixed in the image so it never flickers on scroll.
  const grain=c.createImageData(170,170);
  for(let i=0;i<grain.data.length;i+=4) {
    const value=random()>.5?255:0;
    grain.data.set([value,value,value,rand(0,value?9:30)],i);
  }
  blur.width=blur.height=170; b.putImageData(grain,0,0);
  c.resetTransform(); c.fillStyle=c.createPattern(blur,'repeat');
  c.fillRect(0,0,canvas.width,canvas.height);
  return canvas;
}

// Each frame is a pure function of chapter position (0..3) and viewport size.
function createRenderer(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  let office, w, h, portrait;
  const particles = Array.from({length:440}, (_,i) => {
    const a=i*2.39996323, y=1-(i+.5)/220, r=Math.sqrt(1-y*y);
    return [r*Math.cos(a),y,r*Math.sin(a)];
  });
  const edges=[];
  particles.forEach(([x,y,z],i) => {
    for(let j=0;j<i;j++){
      const b=particles[j];
      if((x-b[0])**2+(y-b[1])**2+(z-b[2])**2 < .046) edges.push([i,j]);
    }
  });
  function resize(small) {
    portrait=small;
    const ratio=Math.min(devicePixelRatio,2,2300/canvas.clientWidth,1580/canvas.clientHeight);
    w=canvas.width=Math.round(canvas.clientWidth*ratio);
    h=canvas.height=Math.round(canvas.clientHeight*ratio);
    const resolution=small ? 1520 : w>1650?2240:1760;
    if(!office||office.width!==resolution)office=paintOffice(resolution);
  }
  function ease(a,b,v) {
    const u=Math.min(1,Math.max(0,(v-a)/(b-a)));
    return u*u*(3-2*u);
  }
  function point(x,y,r,color) {
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  function halo(x,y,r,hue) {
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,hue);grad.addColorStop(1,'#00bcff00');
    ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function dataWorld(t) {
    const mix=ease(1.1,1.94,t);
    ctx.save();
    ctx.fillStyle='#050d16';ctx.fillRect(0,0,w,h);
    ctx.translate(w*.692,h*.49);
    const size=Math.min(w/1600,h/890)*(1+.22*(t-1.48));
    ctx.scale(size,size);
    halo(0,0,590,'#064965');
    const fragments=['SELECT title, author','class Book {','  return books;','db.connect()','JOIN authors ON','List<Book> books','public void save()','node.next','if (id != null)','while (rs.next())'];
    for(let i=0;i<80;i++){
      const x=Math.sin(i*187.3)*780, y=Math.cos(i*11.76)*476+(1.5-t)*(i%10)*14;
      ctx.globalAlpha=(.09+.06*(i%6))*(1-.8*mix);
      if(i%4===0){
        ctx.font=(11+i%9)+'px Consolas, monospace';ctx.fillStyle='#91e1ff';
        ctx.fillText(fragments[(i/4)%10],x,y);
      }else point(x,y,1.5,'#adfaff');
    }
    const angle=t*1.75, ca=Math.cos(angle), sa=Math.sin(angle);
    // Three elliptical stacks rearrange into a rotating Fibonacci sphere.
    const points=particles.map(([x,y,z],i)=>{
      const a=i*.82+angle,ring=Math.floor(i/147)-1,rad=158-(i%7)*1.7;
      const depth=z*ca-x*sa, k=265/(1-.18*depth);
      const sx=Math.cos(a)*rad, sy=Math.sin(a)*52+ring*106-(i%13)*5;
      return [sx+(k*(x*ca+z*sa)-sx)*mix,sy+(k*y-sy)*mix+24,depth];
    });
    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=1-mix;
    ctx.lineWidth=1.2;
    for(let i=0;i<3;i++){
      const y=106*i-82;
      const g=ctx.createLinearGradient(-155,0,155,0);
      g.addColorStop(0,'#0ac9ff73');g.addColorStop(.45,'#168cda12');g.addColorStop(1,'#4bdfff99');
      ctx.fillStyle=g;ctx.strokeStyle='#55eeff';
      ctx.beginPath();ctx.ellipse(0,y-65,156,51,0,Math.PI,0);
      ctx.lineTo(156,y);ctx.ellipse(0,y,156,51,0,0,Math.PI);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.ellipse(0,y-65,156,51,0,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.ellipse(0,y-63,156,51,0,0,Math.PI*2);ctx.stroke();
      halo(115,y-33,45,'#03c4ff92');
      point(115,y-15,4,'#bbffff');
    }
    for(let i=0;i<10;i++){
      const sign=i%2?1:-1, y=(Math.floor(i/2)-2)*89, ext=315+Math.cos(i*4)*50;
      ctx.strokeStyle='#42daff80';ctx.beginPath();ctx.moveTo(sign*159,y*.65);
      ctx.lineTo(sign*212,y*.65);ctx.lineTo(sign*257,y);ctx.lineTo(sign*ext,y);ctx.stroke();
      halo(sign*ext,y,25,'#00caffad');point(sign*ext,y,3,'#eeffff');
    }
    if(mix>0){
      ctx.globalAlpha=mix*.75;
      ctx.strokeStyle='#39bfe7';ctx.lineWidth=.85;ctx.beginPath();
      for(const [i,j] of edges){
        const a=points[i], b=points[j];
        ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
      }
      ctx.stroke();
      ctx.globalAlpha=mix*.23;
      ctx.beginPath();
      for(let i=1;i<440;i+=2){
        const a=points[i], b=points[(i*39)%440];
        ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
      }
      ctx.stroke();
      halo(0,0,315,'#04aeff');
    }
    points.forEach(([x,y,z],i)=>{
      ctx.globalAlpha=.58+z*.4;
      const r=1.5+mix*(1+z+i%3*.4);
      if(i%4===0)halo(x,y,r*7,'#00cfffad');
      point(x,y,r,'#81faff');
    });
    ctx.restore();
  }
  function draw(t) {
    const distance=Math.min(t,3-t);
    const blend=ease(.4,.84,distance);
    ctx.fillStyle='#060a0f';ctx.fillRect(0,0,w,h);
    if(blend>0) dataWorld(t);
    if(blend<1){
      const zoom=ease(0,.9,distance);
      const scale=(portrait?Math.max(w/1400,h/940):Math.max(w/1600,h/990))*Math.pow(5.9,zoom);
      const x=portrait?Math.max(w-1600*scale,w*.37-1020*scale):w*(.65-.15*zoom)-1040*scale;
      const y=portrait?h*.61-574*scale:h*(.58-.08*zoom)-586*scale;
      ctx.globalAlpha=1-blend;
      ctx.drawImage(office,x,y,1600*scale,1000*scale);
      ctx.globalAlpha=1;
    }
  }
  return {resize,draw};
}
