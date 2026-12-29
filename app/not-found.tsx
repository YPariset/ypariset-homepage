import Link from 'next/link'
import { content } from '@/lib/content'
import './globals.css'

export default function NotFound() {
  return (
    <html lang="fr" data-phase="night">
      <body>
        <title>404, Yoann Pariset</title>
        <main className="lost">
          <h1>{content.fr.notFound[0]}</h1>
          <p lang="en">{content.en.notFound[0]}</p>
          <p>
            <Link className="button" href="/">
              {content.fr.notFound[1]}
            </Link>
          </p>
        </main>
      </body>
    </html>
  )
}
