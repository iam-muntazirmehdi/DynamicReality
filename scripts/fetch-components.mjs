// Downloads the exact upstream component source this site uses, pinned to a commit.
// Runs automatically after `npm install` (postinstall) and skips files that already exist.
//   React Bits         https://reactbits.dev            (github.com/DavidHDev/react-bits)
//   Motion Primitives  https://motion-primitives.com    (github.com/ibelick/motion-primitives)
// Check each project's license before using the result in a commercial site.
import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname } from 'node:path'

const RB = 'https://raw.githubusercontent.com/DavidHDev/react-bits/5427a690fb5f489113f83cbfbde0f29e7f345e0c/src/content'
const MP = 'https://raw.githubusercontent.com/ibelick/motion-primitives/120f64f6ca60348e251f929e9c81f11ccbe45eda'

const files = [
  [`${RB}/Backgrounds/Aurora/Aurora.jsx`, 'src/components/react-bits/Aurora.jsx'],
  [`${RB}/Backgrounds/Aurora/Aurora.css`, 'src/components/react-bits/Aurora.css'],
  [`${RB}/TextAnimations/ShinyText/ShinyText.jsx`, 'src/components/react-bits/ShinyText.jsx'],
  [`${RB}/TextAnimations/ShinyText/ShinyText.css`, 'src/components/react-bits/ShinyText.css'],
  [`${RB}/TextAnimations/BlurText/BlurText.jsx`, 'src/components/react-bits/BlurText.jsx'],
  [`${RB}/Components/SpotlightCard/SpotlightCard.jsx`, 'src/components/react-bits/SpotlightCard.jsx'],
  [`${RB}/Components/SpotlightCard/SpotlightCard.css`, 'src/components/react-bits/SpotlightCard.css'],
  [`${MP}/components/core/text-effect.tsx`, 'src/components/motion-primitives/text-effect.tsx'],
  [`${MP}/components/core/magnetic.tsx`, 'src/components/motion-primitives/magnetic.tsx'],
  [`${MP}/components/core/in-view.tsx`, 'src/components/motion-primitives/in-view.tsx'],
  [`${MP}/components/core/tilt.tsx`, 'src/components/motion-primitives/tilt.tsx'],
  [`${MP}/components/core/infinite-slider.tsx`, 'src/components/motion-primitives/infinite-slider.tsx'],
]

const exists = (p) => access(p).then(() => true, () => false)
let failed = 0

for (const [url, dest] of files) {
  if (await exists(dest)) continue
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await mkdir(dirname(dest), { recursive: true })
    await writeFile(dest, await res.text())
    console.log('fetched', dest)
  } catch (err) {
    failed++
    console.warn(`could not fetch ${dest}: ${err.message}`)
  }
}

if (failed) console.warn(`\n${failed} component file(s) missing. Re-run: npm run setup`)
