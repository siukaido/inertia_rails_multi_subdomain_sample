import { createInertiaApp } from '@inertiajs/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../www/shared/styles/tailwind.css'
import '../www/shared/styles/global.scss'

createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('../www/pages/**/*.tsx', { eager: true }) as Record<
      string,
      { default: React.ComponentType }
    >
    const page = pages[`../www/pages/${name}.tsx`]
    if (!page) {
      throw new Error(`Missing Inertia page component: '${name}'`)
    }
    return page
  },

  setup({ el, App, props }) {
    createRoot(el).render(
      <StrictMode>
        <App {...props} />
      </StrictMode>
    )
  },
})
