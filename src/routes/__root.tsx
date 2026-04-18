import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { IdentityProvider } from '../lib/identity-context'
import { CallbackHandler } from '../components/CallbackHandler'
import { Header } from '../components/Header'

import { CartProvider } from '../lib/cart-context'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'herbal vedha',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <IdentityProvider>
          <CartProvider>
            <CallbackHandler>
              <Header />
              <main className="min-h-screen">
                {children}
              </main>
            </CallbackHandler>
          </CartProvider>
        </IdentityProvider>
        <Scripts />
      </body>
    </html>
  )
}
