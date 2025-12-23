import { createInertiaApp } from '@inertiajs/react'
import ReactDOMServer from 'react-dom/server'
import createServer from '@inertiajs/react/server'
import '../admin/shared/styles/global.css'

createServer((page) =>
  createInertiaApp({
    page,
    render: ReactDOMServer.renderToString,
    resolve: (name) => {
      const pages = import.meta.glob('../admin/pages/**/index.ts', { eager: true }) as Record<
        string,
        { default: React.ComponentType }
      >
      const resolvedPage = pages[`../admin/pages/${name}/index.ts`]
      if (!resolvedPage) {
        throw new Error(`Missing Inertia page component: '${name}'`)
      }
      return resolvedPage
    },
    setup: ({ App, props }) => <App {...props} />,
  })
)
