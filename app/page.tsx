'use client';
import {useEffect,useRef,useState} from 'react';
import {motion,useScroll,useTransform,useInView,animate,MotionValue} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Stage from './Stage';
const GH='https://github.com/rutujachavan9499-source',LI='https://linkedin.com/in/rutuja-chavan-9b0bb4385',MAIL='rutujachavan9499@gmail.com';
const H=({a,b}:{a:string,b:string})=><h2>{a}<em>{b}</em></h2>;
const Count=({to,d=0,s='',l}:{to:number,d?:number,s?:string,l:string})=>{const ref=useRef<HTMLDivElement>(null),b=useRef<HTMLElement>(null),v=useInView(ref);
 useEffect(()=>{if(v){const c=animate(0,to,{duration:1.4,onUpdate:n=>{b.current!.textContent=n.toFixed(d)+s}});return()=>c.stop()}},[v,to,d,s]);
 return <div ref={ref}><b ref={b}>0</b><span>{l}</span></div>};
const Word=({p,i,n,w}:{p:MotionValue<number>,i:number,n:number,w:string})=>{const o=useTransform(p,[i/n,(i+1)/n],[.18,1]);return <motion.span style={{opacity:o}}>{w} </motion.span>};
function About(){const ref=useRef<HTMLElement>(null),{scrollYProgress:p}=useScroll({target:ref,offset:['start .6','end end']}),q=useTransform(p,[0,.7],[0,1]);
 const w='I study Electronics and Telecommunication Engineering in Pune, and I build systems that recover on their own, from cloud services to computer vision pipelines and robots.'.split(' ');
 return <section id="about" ref={ref} style={{height:'320vh'}}><div className="pin low"><H a="About" b="the builder"/>
  <p className="big">{w.map((x,i)=><Word key={i} p={q} i={i} n={w.length} w={x}/>)}</p>
  <div className="glass strip"><Count to={9.7} d={2} l="CGPA out of 10"/><Count to={99.8} d={2} s="%" l="Class X score"/><Count to={3} l="projects"/><Count to={5} l="certifications"/></div></div></section>}
const SK:[string,string[]][]=[['Systems',['Linux administration','Process management','Partitioning','Troubleshooting','TCP/IP','DNS','Subnetting','OSI layers','Operating systems']],
 ['Cloud',['AWS EC2','S3','IAM','Lambda','CloudWatch','Docker health checks','Restart policies','System telemetry','Threshold alerting']],
 ['Code',['Python','Bash','C','C++','Embedded C','SQL','Git','GitHub']],['Vision',['OpenCV','Image processing','Real-time video pipelines','NumPy','Data analytics','Visualization']],
 ['Hardware',['Arduino','Sensor interfacing','Dual-rail power','Failure isolation']],['Languages',['English','Marathi','Hindi','Japanese (elementary, NPTEL certified)']]];
function Skills(){const ref=useRef<HTMLElement>(null),{scrollYProgress:p}=useScroll({target:ref}),x=useTransform(p,[0,1],['10%','-60%']),y=useTransform(p,[0,1],['-50%','0%']),[t,set]=useState(0);
 return <section id="skills" ref={ref} style={{height:'240vh'}}><div className="pin"><motion.div className="out" style={{x}}>Linux AWS Docker</motion.div><motion.div className="out" style={{x:y}}>Python OpenCV Arduino</motion.div>
  <H a="Skills" b="on the console"/><div className="glass console"><div className="tabs" role="tablist">{SK.map(([n],i)=><button role="tab" aria-selected={i===t} key={n} onClick={()=>set(i)}>{n}</button>)}</div>
  <motion.ul key={t} initial="a" animate="b" transition={{staggerChildren:.04}}>{SK[t][1].map(s=><motion.li key={s} variants={{a:{opacity:0,x:-12},b:{opacity:1,x:0}}}>{s}</motion.li>)}</motion.ul></div></div></section>}
const PR=[['Self-Healing Cloud Health Monitor','A FastAPI service that tracks CPU, memory and disk, with Docker and CloudWatch recovery.','Python, FastAPI, Docker, AWS EC2, CloudWatch · 2026','pulse'],
 ['Aerial Object and Human Detection','NIDAR, Team SkyForger. Tracks people in live drone feeds on CPU-limited hardware.','Python, OpenCV, NumPy · 2026','scan'],
 ['Autonomous Fire-Fighting Robot','1st place, Arduino UNO Battle. Three infrared sensors and dual-rail power.','Embedded C, Arduino · 2025','radar']];
const tilt=(e:React.PointerEvent<HTMLElement>)=>{const c=e.currentTarget,r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};
const CE=[['AWS re/Start Graduate','AWS Training and Certification, Credly verified'],['OpenCV Bootcamp','OpenCV University, 100% grade, Dec 2026'],['Data Science: Mastering the Fundamentals','Scaler Topics, 7 modules'],['Python Essentials 2','Cisco Networking Academy, June 2026'],['Introduction to Semiconductors','MeitY, India Semiconductor Mission and Intel India']];
const EX=[['AWS Student Builder Group','Member, JSPM RSCOE · 2026 to present','Hands-on infrastructure labs, architecture workshops and the AWS re/Start program.'],['Technology and Data Virtual Intern','Forage simulations · June 2026','Deloitte Australia debugging and documentation; Tata data visualisation dashboards.']];
export default function Page(){
 const [copied,setCopied]=useState(false);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const m=gsap.context(()=>{const reel=document.querySelector<HTMLElement>('.reel')!;
  gsap.to(reel,{x:()=>-(reel.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:'#projects',start:'top top',end:'bottom bottom',scrub:.4,invalidateOnRefresh:true}})});return()=>m.revert()},[]);
 const copy=()=>navigator.clipboard.writeText(MAIL).then(()=>setCopied(true));
 return <><Stage/><header><a href="#top">Rutuja Chavan</a><nav>{['About','Skills','Projects','Certifications','Experience','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav></header><main id="top">
 <section style={{height:'170vh'}}><div className="hero"><h1>Rutuja Sushil Chavan</h1><p>E&amp;TC undergraduate working in cloud and Linux.<br/>I build services that heal themselves.</p><a className="glass btn" href="#projects">View work</a></div></section>
 <About/><Skills/>
 <section id="projects" style={{height:'400vh'}}><div className="pin"><H a="Projects" b="that run"/><div className="reel">{PR.map(([t,d,s,v])=><article key={t} className="glass card" onPointerMove={tilt} onPointerLeave={e=>{e.currentTarget.style.transform=''}}>
  <div className={'vis '+v} aria-hidden><i/><i/><i/></div><h3>{t}</h3><p>{d}</p><small>{s}</small><a href={GH} target="_blank" rel="noreferrer">View code</a></article>)}</div></div></section>
 <section id="certifications" style={{height:'230vh'}}><div className="pin"><H a="Certifications" b="earned"/><motion.div className="grid" initial="a" whileInView="b" transition={{staggerChildren:.08}}>{CE.map(([t,d])=><motion.div className="glass cert" key={t} variants={{a:{x:'-100vw',rotateY:180,rotate:-12},b:{x:0,rotateY:0,rotate:0,transition:{duration:.7}}}}><h3>{t}</h3><p>{d}</p></motion.div>)}</motion.div></div></section>
 <section id="experience" className="exp" style={{minHeight:'115vh'}}><H a="Experience" b="so far"/><div className="map"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden><motion.path d="M0 170 C180 170 150 40 300 60 S560 190 700 120 S900 20 1000 40" initial={{pathLength:0}} whileInView={{pathLength:1}} transition={{duration:1.8}}/></svg><i className="dot" style={{left:'30%',top:'30%'}}/><i className="dot" style={{left:'70%',top:'60%'}}/></div>
  <div className="two">{EX.map(([t,m,d])=><div className="glass sq" key={t}><h3>{t}</h3><small>{m}</small><p>{d}</p></div>)}</div></section>
 <section id="contact" style={{height:'130vh'}}><div className="pin"><H a="Let’s build something" b="that stays up"/><div className="glass mail"><a href={'mailto:'+MAIL}>{MAIL}</a></div>
  <div className="row"><button className="glass btn" onClick={copy}>{copied?'Email copied':'Copy email'}</button><a className="glass btn" href={GH} target="_blank" rel="noreferrer">GitHub</a><a className="glass btn" href={LI} target="_blank" rel="noreferrer">LinkedIn</a><a className="glass btn" href="/resume.jpg" download="Rutuja_Chavan_Resume.jpg">Resume</a></div></div></section>
 </main></>}
