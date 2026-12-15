/* Lucas Games holiday theme.
   Automatic: on from Dec 1 through Jan 6 (viewer's local date), off the rest of the year.
   Override in config.js:  HOLIDAY: true  (force on)  |  HOLIDAY: false  (force off)  |  omit or "auto" (date check). */
(function(){
'use strict';
var V='2',cfg=(window.LG_CONFIG||{}).HOLIDAY,d=new Date(),m=d.getMonth(),day=d.getDate();
var inSeason=m===11||(m===0&&day<=6);
var on=cfg===true||((cfg===undefined||cfg==='auto')&&inSeason);
if(!on)return;
var root=document.documentElement;root.classList.add('xmas');
var link=document.createElement('link');link.rel='stylesheet';link.href='holiday.css?v='+V;document.head.appendChild(link);
function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}
ready(function(){
 var body=document.body,header=document.querySelector('header'),gate=document.getElementById('gate'),form=document.getElementById('gform');
 function lights(cls){var l=document.createElement('div');l.className='xmas-lights '+cls;l.setAttribute('aria-hidden','true');return l}
 if(header){var h1=document.getElementById('home'),g=document.createElement('span');g.id='xmas-greet';g.textContent='\uD83C\uDF84 Merry Christmas!';
  if(h1&&h1.nextSibling)header.insertBefore(g,h1.nextSibling);else header.appendChild(g);header.appendChild(lights('hdr'))}
 if(gate){gate.appendChild(lights('gate'));if(form){var gg=document.createElement('div');gg.id='xmas-gate-greet';gg.textContent='\uD83C\uDF84 Merry Christmas! \uD83C\uDF84';form.insertBefore(gg,form.firstChild)}}
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return; /* static decorations only */
 var cv=document.createElement('canvas');cv.id='xmas-snow';cv.setAttribute('aria-hidden','true');body.appendChild(cv);
 var ctx=cv.getContext('2d'),W=0,H=0,flakes=[],raf=0,last=0;
 function size(){W=cv.width=window.innerWidth||document.documentElement.clientWidth;H=cv.height=window.innerHeight||document.documentElement.clientHeight;
  var n=Math.max(24,Math.min(70,Math.round(W/20)));while(flakes.length<n)flakes.push(mk(true));flakes.length=n}
 function mk(rand){return{x:Math.random()*W,y:rand?Math.random()*H:-6,r:1+Math.random()*2.2,v:18+Math.random()*34,p:Math.random()*6.28,s:.4+Math.random()*.8}}
 function paused(){return body.classList.contains('playing')||body.classList.contains('fake-fs')||document.hidden}
 function frame(t){raf=0;if(paused())return;raf=requestAnimationFrame(frame);
  if(t-last<33)return; /* ~30fps */
  var dt=Math.min((t-last)/1000,.1);last=t;ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();
  for(var i=0;i<flakes.length;i++){var f=flakes[i];f.y+=f.v*dt;f.p+=f.s*dt;f.x+=Math.sin(f.p)*14*dt;
   if(f.y>H+6||f.x<-10||f.x>W+10){flakes[i]=mk(false);flakes[i].x=Math.random()*W;continue}
   ctx.moveTo(f.x+f.r,f.y);ctx.arc(f.x,f.y,f.r,0,6.2832)}
  ctx.fill()}
 function kick(){if(!raf&&!paused()){last=0;raf=requestAnimationFrame(frame)}else if(paused()&&raf){cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,W,H)}}
 size();window.addEventListener('resize',size);document.addEventListener('visibilitychange',kick);
 new MutationObserver(kick).observe(body,{attributes:true,attributeFilter:['class']});kick();
});
})();
