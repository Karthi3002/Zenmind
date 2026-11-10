import { useEffect } from 'react'

type PageMetaProps = {
  title: string
  description: string
  jsonLd?: Record<string, unknown>
}

export default function PageMeta({ title, description, jsonLd }: PageMetaProps) {
  useEffect(() => {
    // If title already has brand suffix like '| Zenmind', use it as-is
    document.title = title.includes('Zenmind') ? title : `${title} | Zenmind Technologies`

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', description)

    // Handle CreativeWork JSON-LD
    let scriptTag = document.getElementById('page-jsonld') as HTMLScriptElement | null
    if (jsonLd) {
      if (!scriptTag) {
        scriptTag = document.createElement('script')
        scriptTag.id = 'page-jsonld'
        scriptTag.type = 'application/ld+json'
        document.head.appendChild(scriptTag)
      }
      scriptTag.textContent = JSON.stringify(jsonLd)
    } else if (scriptTag) {
      scriptTag.remove()
    }

    return () => {
      const existing = document.getElementById('page-jsonld')
      if (existing) existing.remove()
    }
  }, [title, description, jsonLd])

  return null
}
