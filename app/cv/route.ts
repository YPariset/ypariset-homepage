import { CV_SOURCE } from '@/lib/content'

/** Sert le CV depuis notre domaine : le navigateur peut ainsi le télécharger. */
export async function GET() {
  try {
    const res = await fetch(CV_SOURCE, {
      signal: AbortSignal.timeout(8000),
      cache: 'no-store'
    })
    const pdf = await res.arrayBuffer()
    const isPdf = new TextDecoder().decode(pdf.slice(0, 5)) === '%PDF-'
    if (!res.ok || !isPdf) throw new Error(`unexpected answer (${res.status})`)
    return new Response(pdf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="CV-Yoann-Pariset.pdf"',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'X-Robots-Tag': 'noindex'
      }
    })
  } catch (error) {
    console.error('[cv]', error instanceof Error ? error.message : error)
    return new Response(
      'CV indisponible pour l’instant. / Resume unavailable right now.',
      {
        status: 502,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      }
    )
  }
}
