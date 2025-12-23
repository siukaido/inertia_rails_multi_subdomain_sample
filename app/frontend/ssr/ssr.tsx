import { createInertiaApp } from '@inertiajs/react'
import ReactDOMServer from 'react-dom/server'
import createServer from '@inertiajs/react/server'

createServer((page) =>
  createInertiaApp({
    page,
    render: ReactDOMServer.renderToString,
    resolve: (name) => {
      const pages = import.meta.glob('../pages/**/*.tsx', { eager: true })
      return pages[`../pages/${name}.tsx`]
    },
    setup: ({ App, props }) => <App {...props} />,
  })
)
