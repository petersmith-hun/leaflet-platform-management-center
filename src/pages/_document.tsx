import { Head, Html, Main, NextScript } from 'next/document'

/**
 * Default HTML document structure definition.
 */
export default function Document() {

  return (
    <Html lang="en" className="dark">
      <Head />
      <body className="min-h-screen">
      <Main />
      <NextScript />
      </body>
    </Html>
  )
}
