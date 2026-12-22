import { useState, useEffect, useRef } from "react"
import { ArrowDown, ArrowUp, ArrowUpRight, CaretRight, FileText, GithubLogo, LinkedinLogo, List, TerminalWindow, X, Plus, Minus } from "@phosphor-icons/react"
import { Terrain } from "./features/hero/Terrain"
import { TerminalModal } from "./features/terminal/TerminalModal"
import { ResumePage } from "./features/resume/ResumePage"
import { projects } from "./data/projects"
import { profile } from "./data/profile"
import { experience } from "./data/experience"
import type { Project } from "./types"
import "@fontsource-variable/space-grotesk/wght.css"
import "@fontsource-variable/inter/wght.css"
import "./portfolio.css"

const sections = [["projects","Projetos"],["about","Sobre"],["experience","Experiência"]]
const photo = (slug: string) => (window as Window & {portfolioShots?:Record<string,string>}).portfolioShots?.[slug] ?? "./"+slug+".png"
const shot = (p: Project) => photo(p.slug)
function Socials(){
  return <div className="socials">{profile.socials.slice(0,2).map((s,i)=>
    <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
      {i?<LinkedinLogo weight="fill"/>:<GithubLogo weight="fill"/>}{s.label}<ArrowUpRight/>
    </a>)}</div>
}
function Links({item}:{item:Project}){
  return <div className="links">{item.links.map(link=><a key={link.url} className={link.type==="demo"||link.type==="live"?"primary":""} href={link.url} target="_blank" rel="noreferrer">
    {link.type==="github" && <GithubLogo/>}{link.label}<ArrowUpRight/>
  </a>)}</div>
}
function ProjectDialog({item,close}:{item:Project,close:()=>void}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const dialog=ref.current!
    dialog.showModal()
    return ()=>dialog.close()
  },[])
  return <dialog ref={ref} aria-labelledby="project-name" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
    <article>
      <button className="dismiss" aria-label="Fechar projeto" onClick={close}><X/></button>
      <h2 id="project-name">{item.title}</h2>
      {item.featured && <img src={shot(item)} alt={"Interface de "+item.title}/>}
      <p>{item.description}</p>
      <small>{item.tags.join(" · ")}</small>
      <Links item={item}/>
    </article>
  </dialog>
}
export default function App(){
  const [resume,setResume]=useState(location.hash==="#curriculo")
  const [menu,setMenu]=useState(false)
  const [terminal,setTerminal]=useState(false)
  const [project,setProject]=useState<Project>()
  const [more,setMore]=useState(false)
  useEffect(()=>{
    function route(){
      setResume(location.hash==="#curriculo")
      setMenu(false)
      if(location.hash==="#curriculo" || !location.hash) window.scrollTo(0,0)
      else requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
    }
    function key(e:KeyboardEvent){
      if(e.key==="Escape")setMenu(false)
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&!terminal&&!resume&&!project){
        e.preventDefault();setTerminal(true);setMenu(false)
      }
    }
    window.addEventListener("hashchange",route)
    window.addEventListener("keydown",key)
    return ()=>{window.removeEventListener("hashchange",route);window.removeEventListener("keydown",key)}
  },[terminal,resume,project])
  useEffect(()=>{
    document.body.style.overflow=project||terminal?"hidden":""
    return ()=>{document.body.style.overflow=""}
  },[project,terminal])
  if(resume)return <ResumePage/>
  return <><div className="site" id="hero">
    <header className="bar"><div className="wrap">
      <a className="mark" href="#hero" aria-label="Cesar Duque, início" onClick={()=>setMenu(false)}><b>&lt;</b>CD<b>/&gt;</b></a>
      <nav id="nav" className={menu?"expanded":""}>{sections.map(([id,title])=><a key={id} href={"#"+id} onClick={()=>setMenu(false)}>{title}</a>)}</nav>
      <div className="tools">
        <button aria-label="Abrir terminal" title="Terminal (Ctrl + K)" onClick={()=>{setTerminal(true);setMenu(false)}}><TerminalWindow/></button>
        <a href="#contact" onClick={()=>setMenu(false)}>Contato <ArrowUpRight/></a>
        <button className="burger" aria-label="Menu" aria-controls="nav" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<List/>}</button>
      </div>
    </div></header>
    <main onClick={()=>setMenu(false)}>
      <section className="cover">
        <Terrain/>
        <div className="wrap">
          <div className="status"><i/>{profile.availability}</div>
          <h1>Cesar Duque<em>.</em></h1>
          <h2>{profile.title} <span>AI-First</span></h2>
          <p>Desenvolvo aplicações web com React, Laravel e .NET. Também crio ferramentas para consultar documentos com <strong>LLMs</strong>, <strong>RAG</strong> e busca semântica.</p>
          <div className="links"><a href="#projects" className="primary">Ver projetos <ArrowDown/></a>
          <a href="#curriculo"><FileText/>Currículo</a></div>
          <Socials/>
        </div>
      </section>
      <section id="projects" className="block">
        <div className="wrap">
          <div className="heading"><h2>Projetos em destaque<em>.</em></h2><a href="https://github.com/Cesar-Duque?tab=repositories" target="_blank" rel="noreferrer">Repositórios no GitHub <ArrowUpRight/></a></div>
          <div className="gallery">{projects.filter(p=>p.featured).map(p=><article key={p.id} className={p.id==="axiom"?"spotlight":undefined}>
            <button className={"preview "+p.id} onClick={()=>setProject(p)} aria-label={"Detalhes de "+p.title}>
              <img loading="lazy" src={shot(p)} alt={"Interface de "+p.title}/>
            </button>
            <h3><button onClick={()=>setProject(p)}>{p.title} <CaretRight/></button></h3>
            <p>{p.summary}</p>
            <small>{p.tags.join(" · ")}</small>
            <Links item={p}/>
          </article>)}</div>
          <button className="row" aria-expanded={more} onClick={()=>setMore(!more)}>Outros projetos e estudos {more?<Minus/>:<Plus/>}</button>
          {more && projects.filter(p=>!p.featured).map(p=><button className="row study" key={p.id} onClick={()=>setProject(p)}>{p.title}<ArrowUpRight/></button>)}
        </div>
      </section>
      <section className="block" id="about"><div className="wrap">
        <div className="portrait-layout">
          <img className="portrait" src={photo("cesar-duque")} alt="Cesar Duque em um banco de jardim à noite" loading="lazy" width="1086" height="1448"/>
          <div className="story">
            <h2>Sobre mim<em>.</em></h2>
            <p>Comecei na infraestrutura de TI da Universidade Vila Velha. Depois, passei a desenvolver sistemas web, de simulados com correção automática a painéis para acompanhar frotas de impressão.</p>
            <h3>Como trabalho com IA</h3>
            <p>Na minha fábrica de sites, uso agentes de IA para testar ideias com o conteúdo real de cada projeto. Gosto de colocar duas versões lado a lado e abrir as duas no celular antes de decidir o que fica.</p>
            <p>No <a href="https://axiom.lscs.com.br/" target="_blank" rel="noreferrer" style={{display:"inline",fontSize:"inherit",color:"var(--mint)"}}>AXIOM</a>, delego tarefas de código e reviso as mudanças antes de aprovar o commit. Já nos projetos com <strong>LLMs</strong> e <strong>RAG</strong>, ajusto a busca e confiro quais trechos dos documentos chegaram ao modelo.</p>
          </div>
        </div>
        <div className="background-info">
          <div id="stack"><h3>Tecnologias</h3>
            <dl>{[["IA e dados","LLMs, RAG, Python e Looker Studio"],["Front-end","React, TypeScript e Angular"],["Back-end","PHP, Laravel, C# e ASP.NET Core"],["Bancos de dados","PostgreSQL e MySQL"]].map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <div><h3>Formação</h3>{profile.education.map(e=><p key={e.course}><strong className="degree">{e.degree}</strong>{e.course}<small>{e.school} · {e.period}</small></p>)}</div>
        </div>
      </div></section>
      <section className="block" id="experience"><div className="wrap">
        <div className="heading"><h2>Experiência<em>.</em></h2><a href="#curriculo"><FileText/> Ver currículo</a></div>
        {experience.map(e=><details key={e.id}>
          <summary><small>{e.period}</small><h3>{e.company}</h3><span>{e.role}</span><Plus/></summary>
          <div className="job"><p>{e.description}</p><small>{e.stack.join(" · ")}</small></div>
        </details>)}
      </div></section>
      <section id="contact" className="block"><div className="wrap">
        <h2>Vamos conversar<em>?</em></h2>
        <a className="email" href={"mailto:"+profile.email}>{profile.email} <ArrowUpRight/></a>
        <footer><Socials/><a href="#hero">Início <ArrowUp/></a></footer>
      </div></section>
    </main>
    {project&&<ProjectDialog item={project} close={()=>setProject(undefined)}/>}
  </div>
    <TerminalModal open={terminal} onClose={()=>setTerminal(false)} onScrollTo={id=>{
      document.getElementById(id)?.scrollIntoView()
    }} onOpenProject={slug=>{setTerminal(false);setProject(projects.find(p=>p.slug===slug))}}/>
  </>
}


