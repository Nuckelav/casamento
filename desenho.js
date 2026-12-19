const BASE='https://franciscoeisilda.netlify.app/',fmt=c=>c.slice(0,4)+'-'+c.slice(4),pess=n=>n+(n==1?' pessoa':' pessoas');const FLORES=new Image(),ANEIS=new Image();FLORES.src='../flores.webp';ANEIS.src='../aneis.jpg';
function fit(x,t,w,f,z,min=24){do{x.font=f.replace('$',z);z-=2}while(x.measureText(t).width>w&&z>min);while(x.measureText(t).width>w)t=t.slice(0,-2)+'…';return t}
async function desenha(cv,g){
  await Promise.all(['500 80px "Bodoni Moda"','italic 500 80px "Bodoni Moda"','400 30px Jost','500 30px Jost','600 30px Jost','italic 400 30px Jost'].map(f=>document.fonts.load(f).catch(()=>0)).concat([ANEIS,FLORES].map(i=>i.decode().catch(()=>0))));
  const x=cv.getContext('2d'),B='"Bodoni Moda",Didot,Georgia,serif',J='Jost,"Segoe UI",sans-serif';
  x.fillStyle='#faf6f0';x.fillRect(0,0,1080,1680);x.imageSmoothingQuality='high';x.drawImage(FLORES,0,0,1080,460);x.save();x.globalCompositeOperation='multiply';x.imageSmoothingQuality='high';x.drawImage(ANEIS,308,180,464,268);x.restore();x.textAlign='center';x.textBaseline='alphabetic';
  const t=(s,px,py,f,c='#2e2822')=>{x.font=f;x.fillStyle=c;x.fillText(s,px,py)};
  t('Francisco Manuel João',540,508,`500 72px ${B}`,'#2e2822');t('e',540,564,`italic 500 46px ${B}`,'#94692f');t('Isilda Samba Marques Silva',540,636,`500 72px ${B}`,'#2e2822');
  t('convidam para o seu casamento',540,690,`400 31px ${J}`,'#6b5d4e');t('Quarta-feira, 23 de Dezembro de 2026',540,756,`500 38px ${J}`);
  [['12h00','Cerimónia civil',220],['13h00','Cerimónia religiosa',540],['14h00','Copo de água',860]].forEach(([h,n,px])=>{t(h,px,840,`500 54px ${B}`,'#94692f');t(n,px,880,`400 29px ${J}`)});
  x.strokeStyle='#cdae7c';x.lineWidth=2;x.beginPath();for(const px of[380,700]){x.moveTo(px,796);x.lineTo(px,882)}x.stroke();
  t('Restaurante Atelier do Peixe',540,934,`500 35px ${J}`);t('Rua 11, Futungo, Luanda',540,972,`400 30px ${J}`);
  {const A=`400 30px ${J}`,V=`600 30px ${J}`;x.font=A;const a=x.measureText('Dress code: ').width;x.font=V;const b=x.measureText('Formal Casual').width;x.textAlign='left';t('Dress code: ',540-(a+b)/2,1022,A,'#94692f');t('Formal Casual',540-(a+b)/2+a,1022,V);x.textAlign='center';x.strokeStyle='#cdae7c';x.lineWidth=2;x.beginPath();x.moveTo(540-(a+b)/2-70,1012);x.lineTo(540-(a+b)/2-22,1012);x.moveTo(540+(a+b)/2+22,1012);x.lineTo(540+(a+b)/2+70,1012);x.stroke()}
  t('Com amor e gratidão, honramos os nossos queridos pais,',540,1076,`italic 500 31px ${B}`,'#94692f');t('presentes nas nossas vidas e eternamente guardados nos nossos corações.',540,1113,`italic 500 31px ${B}`,'#94692f');
  [[250,'Francisco, filho de','José João e Joana Njamba','(ambos em memória)'],[752,'Isilda, filha de','Fernando Correia da Silva','e Georgina Marques Rosa da Silva (em memória)']].forEach(([px,...l])=>l.forEach((s,i)=>{const y=1164+i*38,k=s.indexOf('('),n=k<0?s:s.slice(0,k),m=k<0?'':s.slice(k),F=`${i?400:500} 27px ${J}`,I=`italic 500 31px ${B}`;x.font=F;const a=x.measureText(n).width;x.font=I;const b=m?x.measureText(m).width:0;x.textAlign='left';t(n,px-(a+b)/2,y,F);if(m)t(m,px-(a+b)/2+a,y,I,'#94692f');x.textAlign='center'}));
  x.fillStyle='#e8dac8';x.fillRect(0,1280,1080,400);x.fillStyle='#b8925a';x.fillRect(0,1280,1080,3);x.fillStyle='#fff';x.fillRect(700,1320,320,320);
  x.textAlign='left';const nome=g?g.nome:'Nome do convidado';t('Convite para',60,1368,`400 29px ${J}`,'#6f5430');
  x.fillStyle='#2e2822';const ws=nome.split(' ');let a=nome,b='';x.font=`500 54px ${B}`;
  if(x.measureText(nome).width>600&&ws.length>1){let m=1e9;for(let k=1;k<ws.length;k++){const l=ws.slice(0,k).join(' '),n=ws.slice(k).join(' '),q=Math.max(x.measureText(l).width,x.measureText(n).width),c=q+(q>600?900:0)-(ws[k]=='e'?260:0)+(ws[k-1]=='e'?200:0);if(c<m){m=c;a=l;b=n}}}
  let tz=54;while(tz>32&&(x.font=`500 ${tz}px ${B}`,Math.max(x.measureText(a).width,x.measureText(b).width)>600))tz-=2;a=fit(x,a,600,`500 $px ${B}`,tz);x.fillText(a,60,1434);if(b){b=fit(x,b,600,`500 $px ${B}`,tz);x.fillText(b,60,1434+tz+6)}
  t(`Válido para ${pess(g?g.lug:2)}`,60,1558,`500 31px ${J}`);
  const li=(g?[g.mesa?`Mesa ${g.mesa}`:'',g.aviso||''].filter(Boolean).join(' · '):'Mesa 1');if(li){const z=fit(x,li,600,`400 $px ${J}`,31);x.fillText(z,60,1600)}
  t(g?`Código ${fmt(g.id)}`:'Exemplo, sem código',60,1642,`400 27px ${J}`,'#6f5430');
  const q=qrcode(0,'M');q.addData(g?(BASE?BASE+'#':'')+g.id:'EXEMPLO');q.make();const n=q.getModuleCount(),m=Math.floor(320/(n+6)),o=Math.floor((320-m*n)/2);x.fillStyle='#000';
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect(700+o+j*m,1320+o+i*m,m,m);
}

async function imagemConvite(g){const cv=document.createElement('canvas');cv.width=1080;cv.height=1680;await desenha(cv,g);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));return new File([b],'Convite '+g.nome.normalize('NFD').replace(/[^A-Za-z0-9 .-]/g,'').trim().slice(0,50)+'.jpg',{type:'image/jpeg'})}
