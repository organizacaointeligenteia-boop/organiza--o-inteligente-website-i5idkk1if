const requireConfiguredAdminForArticleDelete = (e) => {
  if (!e.auth || e.auth.get('id') !== 'g6me0ls5dg1g92f' || !e.auth.get('verified')) {
    throw new ForbiddenError('Acesso administrativo não autorizado')
  }
  return e.next()
}

routerAdd(
  'DELETE',
  '/backend/v1/articles/{id}/delete',
  (e) => {
    const id = e.request.pathValue('id')
    const record = $app.findRecordById('articles', id)
    $app.delete(record)
    return e.json(200, { success: true })
  },
  $apis.requireAuth(),
  requireConfiguredAdminForArticleDelete,
)
