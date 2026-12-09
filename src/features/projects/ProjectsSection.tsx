import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Section } from "@/shared/components/Section"
import { projects } from "@/data/projects"
import type { Project, ProjectStatus } from "@/types"
import { cn } from "@/shared/lib/utils"
import {
  X,
  ArrowUpRight,
  GithubLogo,
  BookOpen,
  PlayCircle,
  CheckCircle,
  Clock,
  Archive,
} from "@phosphor-icons/react"
import { MagneticButton } from "@/shared/components/MagneticButton"

const statusMeta: Record<ProjectStatus, { label: string; icon: React.FC<any>; cls: string }> = {
  live: { label: "Em uso", icon: CheckCircle, cls: "text-terminal-green" },
  wip: { label: "Em construção", icon: Clock, cls: "text-terminal-yellow" },
  archived: { label: "Arquivado", icon: Archive, cls: "text-text-muted" },
}

const linkIcon: Record<string, React.FC<any>> = {
  github: GithubLogo,
  live: ArrowUpRight,
  demo: PlayCircle,
  docs: BookOpen,
}

interface ProjectsProps {
  openProjectSlug: string | null
  onCloseProject: () => void
  onOpenProject: (slug: string) => void
}

export function ProjectsSection({
  openProjectSlug,
  onCloseProject,
  onOpenProject,
}: ProjectsProps) {
  const active = openProjectSlug
    ? projects.find((p) => p.slug === openProjectSlug) ?? null
    : null

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseProject()
    }
    document.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [active, onCloseProject])

  return (
    <Section id="projects" eyebrow="03 · Projetos" title="Trabalhos em destaque">
      <div className="grid gap-5 md:grid-cols-3">
        {projects.filter((project): project is Project & { preview: NonNullable<Project["preview"]> } => Boolean(project.preview)).map((project) => (
          <button
            key={project.slug}
            onClick={() => onOpenProject(project.slug)}
            className="group card-surface flex flex-col overflow-hidden text-left transition-colors hover:bg-bg-raised focus-visible:outline-accent"
          >
            <img src={`${import.meta.env.BASE_URL}projetos/${project.preview.file}`}
              alt={project.preview.alt} width="640" height="320" loading="lazy" className="w-full" />
            <div className="flex flex-1 flex-col items-start gap-3 p-5">
              <h3 className="text-xl font-semibold leading-tight">{project.title}</h3>
              <p className="text-sm leading-relaxed">{project.summary}</p>
              <span className="mt-auto pt-2 text-sm text-accent">Ver projeto ↗</span>
            </div>
          </button>
        ))}
      </div>

      <details className="mt-8 rounded-2xl border border-border px-5">
        <summary className="cursor-pointer py-4 font-medium text-text-heading">Outros projetos e estudos</summary>
        <ul className="divide-y divide-white/10 pb-2">
          {projects.filter((project) => !project.preview).map((project) => (
            <li key={project.slug}>
              <button onClick={() => onOpenProject(project.slug)}
                className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-accent">
                <span>{project.title}</span>
                <ArrowUpRight aria-hidden size={16} />
              </button>
            </li>
          ))}
        </ul>
      </details>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={onCloseProject} />}
      </AnimatePresence>
    </Section>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const meta = statusMeta[project.status]
  const StatusIcon = meta.icon
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center sm:p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-bg/85 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative z-10 w-full max-w-5xl bg-bg-soft/80 backdrop-blur-xl hairline-strong rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-soft"
        initial={{ y: 80, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 80, opacity: 0, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        <div className="relative bg-bg-raised px-5 pb-5 pt-12 sm:px-7">
          <button
            onClick={onClose}
            aria-label="Fechar detalhe do projeto"
            className="absolute top-4 right-4 rounded-pill bg-bg/70 hairline backdrop-blur p-2 text-text-heading hover:bg-bg-raised"
          >
            <X size={16} />
          </button>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="eyebrow mb-2 !text-text-heading/80">
                <span className="h-px w-6 bg-accent" />
                {project.role} · {project.year}
              </div>
              <h2 className="font-display font-semibold tracking-tightest text-text-heading text-3xl sm:text-4xl leading-[0.95] text-balance max-w-2xl">
                {project.title}
              </h2>
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 chip !bg-bg/70 backdrop-blur font-medium shrink-0",
                meta.cls,
              )}
            >
              <StatusIcon size={12} weight="fill" />
              {meta.label}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-7 md:p-9 space-y-6 max-h-[55vh] overflow-y-auto no-scrollbar">
          {project.preview && (
            <img src={`${import.meta.env.BASE_URL}projetos/${project.preview.file}`} alt={project.preview.alt}
              width="640" height="320" className="w-full max-w-xl rounded-xl" />
          )}
          <header>
            <p className="text-[15px] sm:text-base leading-relaxed text-text/90 max-w-3xl">
              {project.description}
            </p>
          </header>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          <div>
            <div className="eyebrow mb-3">
              <span className="h-px w-6 bg-accent" /> O que desenvolvi
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 card-surface p-4 items-start">
                  <CheckCircle
                    size={16}
                    weight="duotone"
                    className="text-accent mt-0.5 shrink-0"
                  />
                  <span className="text-sm leading-relaxed text-text/90">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.links.map((l) => {
                const Icon = linkIcon[l.type] ?? ArrowUpRight
                return (
                  <MagneticButton
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={l.type === "live" ? "primary" : "ghost"}
                  >
                    <Icon size={15} />
                    {l.label}
                  </MagneticButton>
                )
              })}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
