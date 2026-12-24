const clamp = (n: number) => Math.min(1, Math.max(0, n))
const smooth = (from: number, to: number, n: number) => {
  const t = clamp((n - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** Etapas do retrato para um progresso de scroll entre 0 e 1. "closeup" é o zoom inicial no rosto. */
export function stage(p: number, closeup: number) {
  return {
    form: smooth(0.08, 0.42, p),
    photo: smooth(0.56, 0.78, p),
    zoom: 1 + (closeup - 1) * (1 - smooth(0.5, 0.88, p)),
    texts: [smooth(0.08, 0.22, p), smooth(0.52, 0.68, p)],
  }
}

/** Deslocamento vertical da linha: onda da capa quando form = 0, volume do rosto quando form = 1. */
export function lift(u: number, v: number, light: number, form: number, phase: number) {
  const wave =
    0.075 * Math.sin(7 * u + 5 * v + phase) +
    0.045 * Math.sin(12 * u - 7 * v + phase * 1.4) -
    0.12 * Math.exp(-(((u - 0.55 - 0.1 * Math.sin(v * 5 + phase)) / 0.22) ** 2))
  return wave * (1 - form) - 0.012 * light * form
}
