'use client';
import {useEffect,useState} from 'react';
import * as THREE from 'three';
import Lenis from 'lenis';
const N=240,H=48,url=(d:string,i:number)=>`/${d}/${String(i+1).padStart(4,'0')}.webp`;
export default function Stage(){
  const [pct,setPct]=useState(0),[ready,setReady]=useState(false);
  useEffect(()=>{
    let dead=false,raf=0,done=0,cur=0,last=0,mx=0,dir=1,sy=0,key='';
    const blobs:Blob[]=[],cache=new Map<string,ImageBitmap>(),busy=new Set<string>();
    const $=(id:string)=>document.getElementById(id) as HTMLCanvasElement;
    const back=$('back'),front=$('front'),name=$('name');
    const r=new THREE.WebGLRenderer({canvas:$('glow'),alpha:true}),scene=new THREE.Scene(),cam=new THREE.Camera();
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
      fragmentShader:'varying vec2 v;void main(){float d=length((v-vec2(.5,.55))*vec2(1.5,1.2));gl_FragColor=vec4(.43,.04,.07,smoothstep(.85,0.,d)*.6);}'})));
    const size=()=>{for(const c of [back,front]){c.width=innerWidth*Math.min(devicePixelRatio,2);c.height=innerHeight*Math.min(devicePixelRatio,2)};r.setSize(innerWidth,innerHeight);r.render(scene,cam);key=''};
    const get=async(d:string,i:number)=>{const k=d+i;if(cache.has(k)||busy.has(k))return;busy.add(k);
      const b=d==='f'?blobs[i]:blobs[N+i];if(!b){busy.delete(k);return;}const bm=await createImageBitmap(b);busy.delete(k);cache.set(k,bm);};
    const paint=(c:HTMLCanvasElement,a:ImageBitmap,b:ImageBitmap|undefined,t:number)=>{
      const x=c.getContext('2d')!,W=c.width,V=c.height,mob=innerWidth<760;
      const h=mob?W*9/16:V,w=h*16/9,l=(W-w)/2,top=mob?V*.08:0;
      x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W,V);x.drawImage(a,l,top,w,h);
      if(b){x.globalAlpha=t;x.drawImage(b,l,top,w,h);x.globalAlpha=1}
      x.globalCompositeOperation='destination-in';
      const x0=Math.max(l,0),x1=Math.min(l+w,W);
      for(const [g,s,e] of [[x.createLinearGradient(x0,0,x1,0),.18,.82],[x.createLinearGradient(0,top,0,top+h),mob?.08:0,.8]] as const){
        g.addColorStop(0,s?'#0000':'#000');g.addColorStop(s,'#000');g.addColorStop(e,'#000');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,W,V)}};
    const lenis=new Lenis({lerp:.1});
    const tick=(now:number)=>{
      lenis.raf(now);const dt=Math.min((now-last)/1000,.05);last=now;
      const max=document.documentElement.scrollHeight-innerHeight;
      const target=Math.min(N-1,Math.max(0,(max?scrollY/max:0)*(N-1)+mx*1.5));
      if(Math.abs(target-cur)>.01)dir=target>cur?1:-1;
      cur+=(target-cur)*(1-Math.exp(-dt*9));
      const i=Math.floor(cur),j=Math.min(i+1,N-1),t=cur-i;
      for(let o=-4;o<=16;o++){const n=i+o*dir;if(n>=0&&n<N){get('f',n);if(n<H)get('h',n)}}
      for(const [k,bm] of cache){if(Math.abs(+k.slice(1)-i)>28){bm.close();cache.delete(k)}}
      const a=cache.get('f'+i),k=cur.toFixed(3);
      if(a&&k!==key){const b=cache.get('f'+j);paint(back,a,b,t);if(b)key=k;
        const fa=cache.get('h'+i);if(fa)paint(front,fa,cache.get('h'+j),t)}
      const hero=Math.max(0,1-scrollY/(innerHeight*.7));
      name.style.opacity=String(hero);front.style.opacity=cur<H-1?'1':'0';
      back.style.opacity=front.dataset.dim=String(innerWidth<760?1:1-.25*(1-hero));
      const hd=document.querySelector('header')!;if(scrollY!==sy){const off=scrollY>sy&&scrollY>120;hd.style.opacity=off?'0':'1';hd.style.pointerEvents=off?'none':'';sy=scrollY}
      raf=requestAnimationFrame(tick)};
    const move=(e:PointerEvent)=>{if(e.pointerType==='mouse')mx=e.clientX/innerWidth*2-1};
    addEventListener('resize',size);addEventListener('pointermove',move);size();
    document.documentElement.style.overflow='hidden';
    const timer=setTimeout(()=>{if(!dead){document.documentElement.style.overflow='';setReady(true)}},8000);
    (async()=>{
      try{
        const list=[...Array.from({length:N},(_,i)=>url('f',i)),...Array.from({length:H},(_,i)=>url('h',i))];
        let next=0;
        await Promise.all(Array.from({length:8},async()=>{while(next<list.length){const n=next++;
          try{for(let q=0;;q++){try{const res=await fetch(list[n]);if(!res.ok)throw 0;blobs[n]=await res.blob();break}catch{if(q>3)throw new Error(list[n])}}}catch{}
          setPct(Math.round(++done/list.length*100))}}));
        await Promise.all([get('f',0),get('h',0)]).catch(()=>{});
      }finally{
        clearTimeout(timer);
        if(!dead){document.documentElement.style.overflow='';setReady(true);raf=requestAnimationFrame(tick)}
      }
    })();
    return()=>{dead=true;clearTimeout(timer);cancelAnimationFrame(raf);lenis.destroy();r.dispose();removeEventListener('resize',size);removeEventListener('pointermove',move);document.documentElement.style.overflow=''}
  },[]);
  return <><canvas id="glow"/><canvas id="back"/><div id="name" aria-hidden>Rutuja</div><canvas id="front"/>
    {!ready&&<div className="load">{pct}<small>%</small></div>}</>
}
