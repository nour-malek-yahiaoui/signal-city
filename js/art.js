/* Pixel art: everything here is drawn with rectangles, no image files needed. */
(function(){
const C=window.C={night:'#040160',deep:'#120979',indigo:'#2a16a8',blue:'#5b2ff4',sky:'#854ffe',lilac:'#c180fe',mag:'#e322f2',pink:'#ff5cf4',rose:'#ff9df8',moon:'#c9fff3',cyan:'#7ff5e0',teal:'#35cdb8',sun:'#f7f51e',white:'#ffffff',plum:'#7a08b8',wine:'#8a0a86',red:'#ff4fa3'};
const rng=window.rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* P: a pixel grid on a canvas. One unit = u real pixels. */
class P{
 constructor(cv,w,h,u){this.cv=cv;this.w=w;this.h=h;this.u=u;cv.width=w*u;cv.height=h*u;this.g=cv.getContext('2d')}
 r(x,y,w,h,c){this.g.fillStyle=c;const u=this.u;this.g.fillRect(Math.round(x)*u,Math.round(y)*u,Math.max(1,Math.round(w))*u,Math.max(1,Math.round(h))*u)}
 cls(c){this.r(0,0,this.w,this.h,c)}
 t(s,x,y,c=C.white,sz=9,al='left'){const g=this.g,u=this.u;g.fillStyle=c;g.font=`${Math.round(sz*u*1.24)}px "Jersey 15",VT323,monospace`;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x*u,y*u)}
 line(x0,y0,x1,y1,c,th=1,dash=0){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;for(let i=0;i<=n;i++){if(dash&&(i/dash|0)%2)continue;this.r(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,th,th,c)}}
 disc(cx,cy,R,c){for(let y=-R;y<=R;y++){const w=Math.round(Math.sqrt(R*R-y*y));this.r(cx-w,cy+y,2*w+1,1,c)}}
 ring(cx,cy,R,c,a0=0,a1=6.29,dash=0){const n=Math.ceil(R*(a1-a0)*1.2);for(let i=0;i<=n;i++){if(dash&&(i/dash|0)%2)continue;const a=a0+(a1-a0)*i/n;this.r(cx+R*Math.cos(a),cy+R*Math.sin(a),1,1,c)}}
 ell(cx,cy,a,b,c,fill){for(let x=-a;x<=a;x++){const h=Math.round(b*Math.sqrt(1-x*x/(a*a)));if(fill)this.r(cx+x,cy-h,1,2*h+1,fill)}for(let i=0;i<=a*8;i++){const t=i/(a*8)*6.2832;this.r(cx+a*Math.cos(t),cy+b*Math.sin(t),1,1,c)}}
 fn(f,x0,x1,c,th=1){let p=null;for(let x=x0;x<=x1;x++){const y=Math.round(f(x));if(p!==null&&Math.abs(y-p)>1){const a=Math.min(y,p),b=Math.max(y,p);this.r(x,a,th,b-a+th,c)}else this.r(x,y,th,th,c);p=y}}
 sp(name,x,y,k=1,flip){const S=SPR[name];S.d.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[flip?row.length-1-i:i];if(ch!=='.')this.r(x+i*k,y+j*k,k,k,S.p[ch])}})}
}
window.P=P;
const SPR={
 pigeon:{p:{a:'#c4b1e3',b:'#7c59e6',c:'#4f34be',e:C.white,k:C.night,o:C.sun,m:C.pink,g:C.cyan},d:['.....bbbb.....','....bbbbbb....','....bekbbb....','....bkkbbboo..','....bbbbbb....','....ggmgg.....','...aaaaaaa....','bb.aaaaaaaa...','bbbaaccccaa...','.bbbaccccca...','..bbaaaaaa....','....aaaaa.....','.....m.m......','....mm.mm.....']},
 person:{p:{h:C.rose,b:C.blue,k:C.night,l:C.indigo},d:['..kk..','..hh..','.bbbb.','bbbbbb','b.bb.b','..bb..','..ll..','.l..l.','.l..l.']},
 phone:{p:{f:C.lilac,s:C.cyan,k:C.night},d:['ffffff','fssssf','fssssf','fssssf','fssssf','ffkkff']},
 house:{p:{r:C.mag,w:C.lilac,y:C.sun,d:C.plum},d:['....rr....','...rrrr...','..rrrrrr..','.rrrrrrrr.','.wwwwwwww.','.wyywwyyw.','.wyywwyyw.','.wwwddwww.','.wwwddwww.']},
 tree:{p:{a:C.teal,b:'#1f8f8a',t:C.wine},d:['..aa..','.aaaa.','aaabaa','aabaaa','.aaaa.','..tt..','..tt..']},
 sat:{p:{b:C.sun,w:C.white,l:C.cyan},d:['bbb.ww.bbb','bbblwwlbbb','bbb.ww.bbb','....ll....']},
 truck:{p:{b:C.mag,c:C.cyan,k:C.night,w:C.white},d:['bbbbbbb...','bbbbbbbcc.','bbbbbbbcwc','bbbbbbbccc','.kk...kk..']},
 car:{p:{b:C.sun,c:C.cyan,k:C.white},d:['...bbb...','..bcbcb..','bbbbbbbbb','.kk...kk.']}
};
window.tower=(p,x,y,h,c=C.lilac)=>{for(let i=0;i<h;i++){const w=1+Math.round(i/h*6);p.r(x-w,y-h+i,1,1,c);p.r(x+w,y-h+i,1,1,c);if(i%6===5)p.r(x-w,y-h+i,2*w,1,c)}p.r(x-1,y-h-5,3,5,C.white);p.r(x,y-h-7,1,2,C.red)};
/* ---- sky and skyline ---- */
function cloud(p,x,y,w,seed,a,b){const R=rng(seed),n=Math.ceil(w/4);for(let i=0;i<n;i++){const t=i/(n-1),h=Math.max(1,Math.round((Math.sin(t*3.14)*.8+R()*.45)*w*.24/2)*2);p.r(x+i*4,y-h,4,h,a);if(R()>.35&&h>4)p.r(x+i*4,y-h,4,2,b);if(R()>.7&&h>8)p.r(x+i*4,y-h+4+R()*4,4,2,b)}p.r(x-4,y-2,w+8,2,a)}
const star=(p,x,y,big)=>{p.r(x,y,1,1,C.moon);if(big){p.r(x-1,y,3,1,C.moon);p.r(x,y-1,1,3,C.moon);p.r(x-2,y,1,1,C.lilac);p.r(x+2,y,1,1,C.lilac);p.r(x,y-2,1,1,C.lilac);p.r(x,y+2,1,1,C.lilac)}};
window.drawSky=(p,f)=>{const W=p.w,H=p.h,b=[C.blue,'#7340fa',C.sky,'#a066fe',C.lilac,'#d29bff'],R=rng(4);
 b.forEach((c,i)=>{const y=Math.round(H*i/6);p.r(0,y,W,H/6+1,c);if(i)for(let x=0;x<W;x+=2){const d=Math.round(Math.sin(x/19+i*2)*3+Math.sin(x/7+i)*1);p.r(x,y+d-2,2,2,b[i]);p.r(x+((x/2)%3),y+d-5,1,1,b[i])}});
 for(let i=0;i<W/14;i++){const x=R()*W,y=R()*H*.6,k=R();if(((f>>2)+i)%9!==0)star(p,x|0,y|0,k>.6)}
 const nar=W<200,mx=Math.round(W*(nar?.8:.56)),my=Math.round(H*(nar?.44:.2)),mr=Math.round(Math.min(W,H)*.085+3);p.disc(mx,my,mr,C.moon);const Q=rng(9);for(let i=0;i<mr*1.6;i++){const a=Q()*6.3,d=Q()*mr*.8;p.r(mx+Math.cos(a)*d,my+Math.sin(a)*d,1+Q()*3,1+Q()*2,C.cyan)}
 const s=(f/6)%(W+160);cloud(p,Math.round(W*.02+s)%(W+160)-120,H*.44,96,3,C.mag,C.pink);cloud(p,(Math.round(W*.45)+(s>>1))%(W+160)-90,H*.27,70,8,C.pink,C.rose);cloud(p,Math.round(W*.75+s/1.5)%(W+160)-100,H*.5,84,14,C.mag,C.pink);
 const F=rng(21);for(let x=-4;x<W;){const w=12+F()*18|0,h=H*(.12+F()*.24)|0,c=['#9a63f5','#8449ea','#a873f7'][F()*3|0];p.r(x,H-h,w,h,c);for(let yy=H-h+3;yy<H;yy+=4)for(let xx=x+2;xx<x+w-2;xx+=4)if(F()>.62)p.r(xx,yy,2,1,F()>.5?C.rose:'#d9b8ff');x+=w+(F()*3|0)}};
/* a chapter building: lit = share of windows switched on, 0..1 */
window.drawBuilding=(p,i,lit,open,f=0)=>{const W=p.w,H=p.h,S=[{b:'#0b0488',d:'#070063',r:'flat'},{b:'#2413b5',d:'#150a86',r:'dish'},{b:'#4321d6',d:'#2a16a8',r:'spire'},{b:'#8a0fc0',d:'#5f0a93',r:'step'},{b:'#120979',d:'#08005c',r:'sign'},{b:'#5a3fd8',d:'#3b28a8',r:'mast'},{b:'#a411ca',d:'#7a08a0',r:'dome'},{b:'#1d0f96',d:'#0f0570',r:'crane'},{b:'#e322f2',d:'#a80fc0',r:'crown'}][i];
 p.g.clearRect(0,0,p.cv.width,p.cv.height);const top=26,B=open?S.b:'#1a1066',D=open?S.d:'#110a4c',L=2,w=W-4;p.r(L,top,w,H-top,B);p.r(L+w-6,top,6,H-top,D);p.r(L,top,w,2,open?C.lilac:'#33268a');
 const m=L+w/2|0,ro=open?C.lilac:'#33268a';
 if(S.r==='dish'){p.r(m-1,top-8,2,8,ro);p.ring(m,top-12,7,ro,.2,2.9);p.r(m,top-14,1,3,C.red)}
 if(S.r==='spire'){for(let k=0;k<20;k++)p.r(m-(k/4|0),top-20+k,1+2*(k/4|0),1,B);p.r(m,top-25,1,6,C.pink)}
 if(S.r==='step'){p.r(L+6,top-6,w-12,6,B);p.r(L+12,top-11,w-24,5,B)}
 if(S.r==='flat')for(let x=L;x<L+w;x+=6)p.r(x,top-3,3,3,B);
 if(S.r==='sign'){p.r(L+3,top-15,w-6,11,C.night);for(let x=L+3;x<L+w-3;x+=3){p.r(x,top-16,1,1,open?C.pink:ro);p.r(x,top-4,1,1,open?C.pink:ro)}for(let k=0;k<w-12;k++)p.r(L+6+k,top-10+Math.round(Math.sin((k+f)/2.2)*3),1,1,open?C.cyan:ro);p.r(L+7,top-4,1,4,ro);p.r(L+w-8,top-4,1,4,ro)}
 if(S.r==='mast')for(let k=0;k<5;k++)p.r(L+5+k*((w-10)/4|0),top-5-k%2*5,1,5+k%2*5,ro);
 if(S.r==='dome'){for(let y=0;y<12;y++){const h=Math.round(Math.sqrt(144-(12-y)**2)*w/28);p.r(m-h,top-12+y,2*h,1,D)}}
 if(S.r==='crane'){p.r(L+6,top-20,2,20,ro);p.r(L+1,top-20,w-6,2,ro);p.r(L+w-10,top-18,1,8,ro);p.r(L+w-12,top-10,5,3,C.sun)}
 if(S.r==='crown')for(let k=0;k<3;k++)for(let y=0;y<14;y++)p.r(L+4+k*((w-8)/2.4)-0+(y/4|0),top-14+(13-y),Math.max(1,9-(y/2|0)*1.3),1,k===1?C.pink:B);
 const cols=Math.floor((w-10)/6),rows=Math.floor((H-top-20)/7),N=cols*rows,on=Math.round(N*lit),R=rng(77+i),ord=[...Array(N).keys()].sort((a,b)=>((a*7919+i*31)%N)-((b*7919+i*31)%N)),set=new Set(ord.slice(0,on));
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const k=y*cols+x,o=set.has(k);p.r(L+4+x*6,top+6+y*7,4,3,o&&open?(R()>.25?C.sun:C.rose):open?D:'#150d55')}
 p.r(m-5,H-12,10,12,open?C.night:'#0c0640');if(open){p.r(m-4,H-11,8,11,C.cyan);p.r(m-4,H-6,8,1,C.teal)}else{p.r(m-3,H-9,6,6,'#5a4bb0');p.r(m-2,H-11,4,2,'#5a4bb0')}};
/* villains: symmetrical sprites grown from a seed */
window.drawBoss=(p,seed,f,hurt)=>{p.g.clearRect(0,0,p.cv.width,p.cv.height);const R=rng(seed*97+5),n=14,h=13,pal=[[C.mag,C.plum],[C.sky,C.indigo],[C.lilac,C.blue],[C.cyan,C.teal],[C.pink,C.wine],[C.red,C.plum],[C.sun,'#d58bff'],[C.rose,C.mag],[C.white,C.blue]][seed%9];
 const u=Math.floor(p.w/(n+2)),ox=Math.floor((p.w-n*u)/2),oy=(f>>3)%2;const G=[];
 for(let y=0;y<h;y++)for(let x=0;x<n/2;x++){const d=Math.hypot((x-n/2+.5)/(n/2),(y-h/2+.5)/(h/2));let v=d<.78||(d<1.08&&R()>.5);if(R()>.86&&d>.4)v=false;G.push([x,y,v,R()>.62])}
 for(const[x,y,v,k]of G)if(v)for(const X of[x,n-1-x])p.r(ox+X*u,oy+2+y*u,u,u,hurt?C.white:pal[k?1:0]);
 for(const X of[3,4,9,10])for(const y of[4,5,6])p.r(ox+X*u,oy+2+y*u,u,u,C.white);const e=(f>>4)%3;for(const X of[3,9])p.r(ox+(X+(e>0?1:0))*u,oy+2+5*u,u,2*u,C.night);
 for(let x=4;x<10;x++)p.r(ox+x*u,oy+2+9*u,u,u,C.night);for(const x of[5,8])p.r(ox+x*u,oy+2+9*u,u,Math.ceil(u/2),C.white)};
})();
