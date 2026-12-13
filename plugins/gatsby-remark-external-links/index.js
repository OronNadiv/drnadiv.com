const visit = (node, fn) => {
  fn(node)
  if (Array.isArray(node.children)) {
    node.children.forEach((child) => visit(child, fn))
  }
}

module.exports = ({ markdownAST }, { ignoreDomains = [] } = {}) => {
  const normalizedIgnored = ignoreDomains.map((domain) =>
    domain.replace(/^www\./i, '').toLowerCase()
  )

  visit(markdownAST, (node) => {
    if (node.type !== 'link' || !node.url) return
    if (!/^https?:\/\//i.test(node.url)) return

    try {
      const { hostname } = new URL(node.url)
      const normalizedHost = hostname.replace(/^www\./i, '').toLowerCase()
      if (normalizedIgnored.includes(normalizedHost)) return
    } catch {
      return
    }

    node.data = node.data || {}
    node.data.hProperties = {
      ...node.data.hProperties,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  })

  return markdownAST
}
