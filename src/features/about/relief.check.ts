// Execute com: node src/features/about/relief.check.ts
import assert from "node:assert/strict"
import { lift, stage } from "./relief.ts"

assert.deepEqual(stage(0, 3), { form: 0, photo: 0, zoom: 3, texts: [0, 0] })
assert.deepEqual(stage(1, 3), { form: 1, photo: 1, zoom: 1, texts: [1, 1] })
assert.deepEqual(stage(-1, 3), stage(0, 3))
assert.deepEqual(stage(2, 3), stage(1, 3))
for (let p = 0; p < 1; p += 0.01) {
  const now = stage(p, 3), next = stage(p + 0.01, 3)
  assert.ok(next.form >= now.form && next.photo >= now.photo && next.zoom <= now.zoom)
  if (now.photo > 0) assert.equal(now.form, 1, "a foto só entra com o rosto formado")
}
assert.ok(lift(0.5, 0.5, 1, 1, 0) < lift(0.5, 0.5, 0, 1, 0), "luz levanta a linha")
console.log("relief ok")
