routerAdd('GET', '/backend/v1/articles/{slug}', (e) => {
  const slug = e.request.pathValue('slug')
  // Public article: only published (publishedAt filled and not in the future).
  const now = new Date().toISOString().replace('T', ' ')
  try {
    const records = $app.findRecordsByFilter(
      'articles',
      'slug = {:slug} && publishedAt != null && publishedAt <= {:now}',
      '',
      1,
      0,
      { slug: slug, now: now },
    )
    if (!records || records.length === 0) {
      throw new NotFoundError('Article not found')
    }
    return e.json(200, records[0])
  } catch (err) {
    throw new NotFoundError('Article not found')
  }
})
