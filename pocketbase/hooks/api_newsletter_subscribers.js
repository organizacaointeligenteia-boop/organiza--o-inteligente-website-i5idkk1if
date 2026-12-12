const requireConfiguredAdminForSubscriberList = (e) => {
  if (!e.auth || e.auth.get('id') !== 'g6me0ls5dg1g92f' || !e.auth.get('verified')) {
    throw new ForbiddenError('Acesso administrativo não autorizado')
  }
  return e.next()
}

routerAdd(
  'GET',
  '/backend/v1/newsletter/subscribers',
  (e) => {
    // Only the configured, verified administrator may read the subscriber list.
    if (!e.auth || e.auth.get('id') !== 'g6me0ls5dg1g92f' || !e.auth.get('verified')) {
      throw new ForbiddenError('Acesso administrativo não autorizado')
    }
    const result = $app.findRecordsByFilter('newsletter_subscribers', '', '-created', 1000, 0)
    return e.json(200, { items: result })
  },
  $apis.requireAuth(),
  requireConfiguredAdminForSubscriberList,
)
