function extractBody(html) {
  const bodyStart = html.search(/<body[^>]*>/i)

  if (bodyStart === -1) {
    return html
  }

  const openEnd = html.indexOf('>', bodyStart)
  const closeStart = html.search(/<\/body>/i)

  if (openEnd === -1) {
    return html
  }

  if (closeStart === -1 || closeStart <= openEnd) {
    return html.slice(openEnd + 1)
  }

  return html.slice(openEnd + 1, closeStart)
}

export default function StitchPage({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: extractBody(html) }} />
}
