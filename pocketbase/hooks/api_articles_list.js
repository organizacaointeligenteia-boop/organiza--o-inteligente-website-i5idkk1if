routerAdd('GET', '/backend/v1/articles', (e) => {
  const limit = parseInt(e.request.url.query().get('limit')) || 12
  const offset = parseInt(e.request.url.query().get('offset')) || 0

  // Public list: only published articles (publishedAt filled and not in the future).
  const now = new Date().toISOString().replace('T', ' ')
  const result = $app.findRecordsByFilter(
    'articles',
    'publishedAt != null && publishedAt <= {:now}',
    '-publishedAt',
    limit,
    offset,
    { now: now },
  )

  return e.json(200, { items: result })
})
