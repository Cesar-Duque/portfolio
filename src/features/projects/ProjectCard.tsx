import { useRef, type PointerEvent, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { CaretRight } from "@phosphor-icons/react"
import type { Project } from "@/types"

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return
  const card = e.currentTarget, area = card.parentElement!.getBoundingClientRect()
  card.style.setProperty("--ry", `${((e.clientX - area.left) / area.width - 0.5) * 10}deg`)
  card.style.setProperty("--rx", `${((e.clientY - area.top) / card.offsetHeight - 0.5) * -10}deg`)
}
function settle(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty("--rx")
  e.currentTarget.style.removeProperty("--ry")
}

export function ProjectCard({ item, order, image, open, children }: { item: Project; order: number; image: string; open: () => void; children: ReactNode }) {
  const card = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const spotlight = item.id === "axiom"
  const half = item.id === "mawari" || item.id === "fio"
  const { scrollYProgress } = useScroll({ target: card, offset: ["start end", "center 55%"] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1])
  return <motion.article ref={card} className={spotlight ? "spotlight" : half ? "half" : undefined}
    initial={still || spotlight ? false : { opacity: 0, y: 56 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.7, delay: order * 0.12, ease: [0.16, 1, 0.3, 1] }}>
    <motion.button className={"preview " + item.id} style={spotlight && !still ? { scale } : undefined}
      onPointerMove={spotlight ? undefined : tilt} onPointerLeave={settle}
      onClick={open} aria-label={"Detalhes de " + item.title}>
      <img loading="lazy" src={image} alt={"Interface de " + item.title}/>
    </motion.button>
    <h3><button onClick={open}>{item.title} <CaretRight/></button></h3>
    <p>{item.summary}</p>
    <small>{item.tags.join(" · ")}</small>
    {children}
  </motion.article>
}
