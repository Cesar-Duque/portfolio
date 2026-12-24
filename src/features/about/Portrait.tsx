import { useEffect, useRef } from "react"
import { lift, stage } from "./relief"

const FACE = [0.471, 0.335]
const LEVELS = 10

/** Desenha a foto com as linhas do relevo da capa, revela a imagem real e traz os textos conforme o scroll. */
export function Portrait({ src, alt }: { src: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const scene = frame.current!, img = image.current!, surface = canvas.current!
    const box = img.parentElement!
    const track = scene.closest<HTMLElement>(".portrait-track")!
    const layout = scene.parentElement!
    const stories = [...layout.querySelectorAll<HTMLElement>(".story")]
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    const ctx = surface.getContext("2d")
    if (!ctx) return
    let light: Float32Array | undefined
    let cols = 0, rows = 0, request = 0, visible = false
    const mouse = { x: 0, y: 0, power: 0, target: 0 }

    const progress = (pinned: boolean) => {
      const view = innerHeight
      if (pinned) {
        const area = track.getBoundingClientRect()
        const start = view * 0.6
        return (start - area.top) / (start - parseFloat(getComputedStyle(layout).top) + area.height - layout.offsetHeight)
      }
      return (view * 0.92 - box.getBoundingClientRect().top) / (view * 0.7)
    }
    const sample = (x: number, y: number) => {
      const px = Math.min(cols - 1.001, Math.max(0, x * cols - 0.5))
      const py = Math.min(rows - 1.001, Math.max(0, y * rows - 0.5))
      const i = Math.floor(px), j = Math.floor(py), a = px - i, b = py - j, k = j * cols + i
      return (light![k] * (1 - a) + light![k + 1] * a) * (1 - b) + (light![k + cols] * (1 - a) + light![k + cols + 1] * a) * b
    }
    const render = () => {
      request = 0
      if (!light) return
      if (still.matches) {
        img.style.opacity = img.style.transform = ""
        surface.style.opacity = "0"
        return
      }
      // Presa na tela, a cena ocupa toda a largura; nas demais, as linhas ficam dentro da foto.
      const pinned = getComputedStyle(layout).position === "sticky"
      const p = Math.min(1, Math.max(0, progress(pinned)))
      const { form, photo, zoom, texts } = stage(p, pinned ? 3 : 2.3)
      const above = layout.getBoundingClientRect().top
      stories.forEach((story, i) => {
        const entered = pinned ? texts[i] : Math.min(1, Math.max(0, (innerHeight * 0.96 - above - story.offsetTop) / (innerHeight * 0.2)))
        story.style.setProperty("--in", String(entered))
      })
      const w = box.clientWidth, h = box.clientHeight
      // Mesmo enquadramento do object-fit: cover, para as linhas caírem sobre a foto.
      const [ox, oy] = getComputedStyle(img).objectPosition.split(" ").map(n => parseFloat(n) / 100)
      const cover = Math.max(w / img.naturalWidth, h / img.naturalHeight)
      const iw = img.naturalWidth * cover, ih = img.naturalHeight * cover
      const left = (w - iw) * ox, top = (h - ih) * oy
      const fx = left + FACE[0] * iw, fy = top + FACE[1] * ih
      img.style.transformOrigin = `${fx}px ${fy}px`
      img.style.transform = `scale(${zoom})`
      img.style.opacity = String(photo)
      surface.style.opacity = String(1 - photo)
      if (photo === 1) return

      const area = surface.getBoundingClientRect(), inner = box.getBoundingClientRect()
      const cx = inner.left - area.left + fx, cy = inner.top - area.top + fy
      const sw = surface.clientWidth, sh = surface.clientHeight
      mouse.power += (mouse.target - mouse.power) * 0.14
      if (Math.abs(mouse.target - mouse.power) > 0.01) schedule()
      else mouse.power = mouse.target
      const ratio = Math.min(devicePixelRatio, pinned ? 1.5 : 2)
      const pw = Math.round(sw * ratio), ph = Math.round(sh * ratio)
      if (surface.width !== pw || surface.height !== ph) { surface.width = pw; surface.height = ph }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, sw, sh)
      const ink = ctx.createLinearGradient(cx - w * 0.8, 0, cx + w * 0.8, 0)
      for (const [at, color] of [[0, "#51f3dc"], [0.4, "#94fbec"], [0.72, "#739dfa"], [1, "#c797ff"]] as const) ink.addColorStop(at, color)
      ctx.strokeStyle = ink
      // Um caminho por nível de luz: poucos strokes, com traço mais forte onde o rosto é claro.
      const paths = Array.from({ length: LEVELS }, () => new Path2D())
      const gap = pinned ? 4.4 : 3.6
      for (let base = -sh * 0.2; base < sh * 1.25; base += gap) {
        let lastX = 0, lastY = 0, last: Path2D | undefined
        for (let x = 0; x < sw + 12;) {
          // Fora do rosto as linhas ficam fracas, para não disputar com os textos.
          const focus = Math.exp(-(((x - cx) / (w * 0.62)) ** 4))
          const tone = focus < 0.02 ? 0 : focus * sample((fx + (x - cx) / zoom - left) / iw, (fy + (base - cy) / zoom - top) / ih)
          let y = base + sh * lift(x / sw, base / sh, tone, form, p * 7)
          if (mouse.power) {
            const dx = x - mouse.x, dy = y - mouse.y
            y += mouse.power * 0.55 * dy * Math.exp(-(dx * dx + dy * dy) / 5200)
          }
          if (x) {
            const path = paths[Math.round((0.38 * (1 - form) + tone * form) * (LEVELS - 1))]
            if (path !== last) path.moveTo(lastX, lastY)
            path.lineTo(x, y)
            last = path
          }
          lastX = x; lastY = y
          x += focus < 0.02 ? 10 : 2.8
        }
      }
      paths.forEach((path, i) => {
        const strength = i / (LEVELS - 1)
        ctx.globalAlpha = 0.1 + 0.9 * strength
        ctx.lineWidth = 0.5 + 2.1 * strength
        ctx.stroke(path)
      })
    }
    const schedule = () => { if (visible && !request) request = requestAnimationFrame(render) }
    const follow = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const area = surface.getBoundingClientRect()
      mouse.x = e.clientX - area.left
      mouse.y = e.clientY - area.top
      mouse.target = 1
      schedule()
    }
    const release = () => { mouse.target = 0; schedule() }
    const read = () => {
      try {
        const small = document.createElement("canvas")
        small.width = 272
        small.height = Math.round(272 * img.naturalHeight / img.naturalWidth)
        const pen = small.getContext("2d")!
        pen.drawImage(img, 0, 0, small.width, small.height)
        const { data } = pen.getImageData(0, 0, small.width, small.height)
        cols = small.width; rows = small.height
        // Penalizar o verde apaga a folhagem e mantém o contraste do rosto.
        light = Float32Array.from({ length: cols * rows }, (_, i) => {
          const red = data[i * 4], green = data[i * 4 + 1]
          return Math.min(1, Math.max(0, ((red + green) / 2 - Math.max(0, green - red) * 3 - 30) / 175)) ** 1.4
        })
        render()
      } catch {
        light = undefined // Sem leitura de pixels, a foto comum continua visível.
      }
    }
    if (img.complete && img.naturalWidth) read()
    else img.addEventListener("load", read)
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule() }, { rootMargin: "100px" })
    const size = new ResizeObserver(schedule)
    observer.observe(layout)
    size.observe(layout)
    layout.addEventListener("pointermove", follow)
    layout.addEventListener("pointerleave", release)
    addEventListener("scroll", schedule, { passive: true })
    still.addEventListener("change", schedule)
    return () => {
      img.removeEventListener("load", read)
      removeEventListener("scroll", schedule)
      layout.removeEventListener("pointermove", follow)
      layout.removeEventListener("pointerleave", release)
      still.removeEventListener("change", schedule)
      observer.disconnect()
      size.disconnect()
      cancelAnimationFrame(request)
    }
  }, [])

  return <div className="portrait" ref={frame}>
    <canvas ref={canvas} aria-hidden="true"/>
    <div className="portrait-photo"><img ref={image} src={src} alt={alt} width="1086" height="1448"/></div>
  </div>
}
