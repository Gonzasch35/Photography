// The built page is prerendered static HTML (scripts/prerender.mjs), so production ships no React.
// In development #root starts empty and React renders it once, before the kit starts.
const loadKit = () => {
  // The design-system kit lives in public/assets as plain files.
  for (const file of ['system.js', 'motion/motion.js', 'layout/layout.js']) {
    import(/* @vite-ignore */ new URL(`assets/${file}`, document.baseURI).href)
  }
}

const container = document.getElementById('root')
if (import.meta.env.DEV && container && !container.firstElementChild) {
  import('./dev.jsx').then(({ mount }) => { mount(container); loadKit() })
} else {
  loadKit()
}
