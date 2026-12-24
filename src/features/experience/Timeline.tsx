import { useRef } from "react"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { Plus } from "@phosphor-icons/react"
import { experience } from "@/data/experience"

export function Timeline() {
  const list = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 80%", "end 80%"] })
  // Mede a posição real de cada ponto, que muda quando um item é aberto.
  useMotionValueEvent(scrollYProgress, "change", p => {
    const reach = p * list.current!.offsetHeight
    list.current!.querySelectorAll("details").forEach(item => item.classList.toggle("lit", item.offsetTop + 42 <= reach))
  })
  return <div className="timeline" ref={list}>
    <motion.i aria-hidden="true" style={{ scaleY: scrollYProgress }}/>
    {experience.map(e=><details key={e.id}>
      <summary><small>{e.period}</small><h3>{e.company}</h3><span>{e.role}</span><Plus/></summary>
      <div className="job"><p>{e.description}</p><small>{e.stack.join(" · ")}</small></div>
    </details>)}
  </div>
}
