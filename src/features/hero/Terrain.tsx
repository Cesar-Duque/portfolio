import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "@phosphor-icons/react"

export function Terrain() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches)
  const clock = useRef(0)
  useEffect(() => {
    const surface = canvas.current!
    const ctx = surface.getContext("2d")
    if (!ctx) return
    let frame = 0, last = 0, visible = false
    const cover = surface.closest<HTMLElement>(".cover")!
    const touch = { u: .5, v: .5, power: 0, target: 0 }
    const follow = (e: PointerEvent) => {
      const area = surface.getBoundingClientRect()
      const u = (e.clientX - area.left) / area.width
      touch.u = u
      touch.v = Math.min(1, Math.max(0, ((e.clientY - area.top) / area.height * 720 - 461 + 62*u) / 295))
      clearTimeout(fade)
      touch.target = u > -.1 ? 1 : 0
    }
    let fade = 0
    // O toque termina logo, então a elevação espera um pouco antes de sumir.
    const release = (e: PointerEvent) => {
      clearTimeout(fade)
      fade = setTimeout(()=>{ touch.target = 0 }, e.pointerType === "mouse" ? 0 : 700)
    }
    const render = () => {
      const w = surface.width, h = surface.height
      const t = clock.current
      ctx.clearRect(0,0,w,h)
      ctx.save()
      ctx.scale(w / 1000, h / 720)
      const ink = ctx.createLinearGradient(140,0,960,0)
      for(const [at, color] of [[0,"#197f95"],[0.32,"#51f3dc"],[0.56,"#94fbec"],[0.78,"#739dfa"],[1,"#c797ff"]] as const) ink.addColorStop(at,color)
      ctx.lineWidth = 1
      ctx.strokeStyle = ink
      // Draw from the distant ridge to the foreground so each ridge hides the one behind it.
      const previous: number[] = []
      for (let row=0;row<=70;row++) {
        const v = row / 70
        const line = new Path2D(), cross = new Path2D()
        const ridge = (x:number, center:number, spread:number) => Math.exp(-(((x-center)/spread)**2))
        for(let i=0;i<=150;i++){
          const u=i/150, x=u*1000
          const y = 461 + 295*v - 62*u
            - (232+60*Math.cos(v*6+t))*ridge(u,.56+.12*Math.sin(v*5+t*.5),.173)*ridge(v,.18,.46)
            - 182*ridge(u,.96-.15*Math.cos(v*5+t*.34),.204)*ridge(v,.53,.38)
            - 125*ridge(u,.32+.08*Math.sin(t*.57+v*4),.17)*ridge(v,.65,.31)
            + 36*Math.sin(11*u + 6*v + t*.65) + 20*Math.sin(14*u-8*v+t*.8)
            - 95*touch.power*ridge(u,touch.u,.11)*ridge(v,touch.v,.24)
          line.lineTo(x,y)
          if(row && i%2===0){cross.moveTo(x,previous[i]);cross.lineTo(x,y)}
          previous[i]=y
        }
        const fill = new Path2D(line)
        fill.lineTo(1000,850);fill.lineTo(0,850)
        ctx.fillStyle="#07101d"
        ctx.globalAlpha=1;ctx.fill(fill)
        ctx.globalAlpha=.87-.48*v;ctx.stroke(line)
        ctx.globalAlpha=.39-.19*v;ctx.stroke(cross)
      }
      ctx.restore()
    }
    const tick = (now:number) => {
      if(!visible || paused) return
      if(now-last>=40) {
        clock.current+=Math.min(now-last,70)/1400
        touch.power+=(touch.target-touch.power)*.12
        render()
        last=now
      }
      frame=requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      cancelAnimationFrame(frame)
      if(visible && !paused) frame=requestAnimationFrame(tick)
    })
    const size = new ResizeObserver(()=>{
      const ratio=Math.min(devicePixelRatio,1.65)
      surface.width=surface.clientWidth*ratio
      surface.height=surface.clientHeight*ratio
      render()
    })
    observer.observe(surface); size.observe(surface)
    cover.addEventListener("pointermove",follow)
    cover.addEventListener("pointerdown",follow)
    for(const type of ["pointerleave","pointercancel"] as const) cover.addEventListener(type,release)
    return ()=>{
      cover.removeEventListener("pointermove",follow)
      cover.removeEventListener("pointerdown",follow)
      for(const type of ["pointerleave","pointercancel"] as const) cover.removeEventListener(type,release)
      clearTimeout(fade);observer.disconnect();size.disconnect();cancelAnimationFrame(frame)
    }
  },[paused])
  return <div className="terrain">
    <canvas ref={canvas} aria-hidden="true"/>
    <button type="button" onClick={()=>setPaused(!paused)} aria-label={paused?"Animar relevo":"Pausar relevo"}>
      {paused?<Play weight="fill"/>:<Pause weight="fill"/>}
    </button>
  </div>
}
