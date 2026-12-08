// Photo-based product reference. No mesh deformation or simulated 360° rotation.
export class GarmentViewer{
 constructor(canvas,{onMode=()=>{}}={}){
  this.canvas=canvas;this.ctx=canvas.getContext('2d');this.onMode=onMode;this.state={};this.yaw=0;this.zoom=1;this.cache=new Map();this.art={};this.ticket=0;
  this.resize=new ResizeObserver(()=>{const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);this.render();});this.resize.observe(canvas);
  canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();this.view(e.key==='Home'?'front':this.yaw?'front':'back');}if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();this.setZoom(this.zoom+(e.key==='ArrowUp'?.1:-.1));}});
 }
 load(src){if(!src)return Promise.resolve(null);if(this.cache.has(src))return this.cache.get(src);const promise=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>{this.cache.delete(src);reject(Error('Não foi possível carregar a imagem.'));};im.src=src;});this.cache.set(src,promise);return promise;}
 update(state){this.state={...state};const ticket=++this.ticket;this.onMode('loading');this.modelReady=Promise.all([this.load('assets/garments/'+state.model+'.webp'),this.load(state.logo),this.load(state.backMode==='same'?state.logo:state.backLogo)]).then(([image,front,back])=>{if(ticket!==this.ticket)return;this.image=image;this.art={front,back};this.tinted=null;this.onMode('reference');this.render();}).catch(()=>{if(ticket===this.ticket){this.image=null;this.onMode('error');this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);}});this.artReady=this.modelReady;
 }
 view(side){if(side==='front')this.yaw=0;else if(side==='back')this.yaw=Math.PI;else if(side==='detail')this.zoom=1.35;this.render();}
 setZoom(value){this.zoom=Math.max(.8,Math.min(1.65,value));this.render();}
 colorImage(){if(this.tinted)return this.tinted;const image=this.image,c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,c.width,c.height),p=pixels.data,hex=this.state.color||'#8d918f',rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const light=(p[i]*.2126+p[i+1]*.7152+p[i+2]*.0722)/200;for(let j=0;j<3;j++)p[i+j]=Math.min(255,rgb[j]*light);}ctx.putImageData(pixels,0,0);this.tinted=c;return c;}
 render(){if(this.image)this.drawSoftware(this.ctx,this.canvas.width,this.canvas.height,this.yaw,this.zoom);}
 drawSoftware(ctx,w,h,yaw=0,zoom=1){ctx.clearRect(0,0,w,h);if(!this.image)return;const image=this.colorImage(),back=Math.cos(yaw)<0,iw=image.width/2,ih=image.height,scale=Math.min(w*.93/iw,h*.93/ih)*zoom,gw=iw*scale,gh=ih*scale,x=(w-gw)/2,y=(h-gh)/2;ctx.save();ctx.drawImage(image,back?iw:0,0,iw,ih,x,y,gw,gh);const s=this.state,pants=s.model==='calca';const draw=(im,cx,cy,mw,mh)=>{if(!im)return;const k=Math.min(gw*mw/im.width,gh*mh/im.height);ctx.drawImage(im,x+gw*cx-im.width*k/2,y+gh*cy-im.height*k/2,im.width*k,im.height*k);};
  if(!back)draw(this.art.front,s.position==='center'?.5:s.position==='right'?.38:.62,pants?.23:s.position==='center'?.40:.29,(s.position==='center'?.30:.16)*s.logoSize/100,.17*s.logoSize/100);
  else {if(s.backMode!=='none')draw(this.art.back,.5,pants?.21:.28,.30,.18);if(!pants){ctx.fillStyle=s.textColor;ctx.textAlign='center';const text=(v,cy,size)=>{ctx.font=`700 ${Math.round(gw*size)}px Arial`;ctx.fillText(v.toUpperCase(),x+gw*.5,y+gh*cy,gw*.49);};text(s.team,s.backMode==='none'?.35:.47,.048);text(s.person,.60,.045);text(s.number,.79,.18);}}
  ctx.restore();
 }
 snapshot(yaw=0,w=640,h=800){const c=document.createElement('canvas');c.width=w;c.height=h;this.drawSoftware(c.getContext('2d'),w,h,yaw,1);return c;}
}
