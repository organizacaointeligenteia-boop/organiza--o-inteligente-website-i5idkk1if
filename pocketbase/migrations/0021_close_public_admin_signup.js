migrate(
  (app) => {
    // The public site has no customer account registration. The users collection
    // is reserved for administrators, provisioned by a trusted operator.
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    users.createRule = null
    app.save(users)

    // Subscriptions are accepted only by the dedicated validation route.
    const newsletter = app.findCollectionByNameOrId('newsletter_subscribers')
    newsletter.createRule = null
    app.save(newsletter)
  },
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    users.createRule = ''
    app.save(users)

    const newsletter = app.findCollectionByNameOrId('newsletter_subscribers')
    newsletter.createRule = ''
    app.save(newsletter)
  },
)
