import { createInertiaApp } from '@inertiajs/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../admin/shared/styles/tailwind.css'
import '../admin/shared/styles/global.scss'

createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('../admin/pages/**/*.tsx', { eager: true }) as Record<
      string,
      { default: React.ComponentType }
    >
    const page = pages[`../admin/pages/${name}.tsx`]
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
