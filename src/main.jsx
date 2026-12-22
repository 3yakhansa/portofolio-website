import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/dm-sans/latin-700.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import './index.css'
const root = document.getElementById('root')
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)

// Reveal text and cards as they scroll into view. Without this script everything is simply visible.
const targets = document.querySelectorAll('main section:not(#home) :is(h2, h3, article, figure, img, p, dl, li, .glass, .skill-box)')
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      target.style.animationDelay = `${Math.min(i, 8) * 70}ms`
      target.classList.replace('wait', 'show')
      // Drop the animation afterwards so hover effects work again.
      target.addEventListener('animationend', (e) => e.target === target && target.classList.remove('show'))
      observer.unobserve(target)
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  targets.forEach((el) => {
    el.classList.add('wait')
    observer.observe(el)
  })
}
