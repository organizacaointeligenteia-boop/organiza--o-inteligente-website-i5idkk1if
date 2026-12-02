import { describe, expect, it } from 'vitest'
import { ADMIN_USER_ID, isAdminUser } from '../lib/adminAccess'

describe('admin access guard', () => {
  it('accepts only the existing verified administrator', () => {
    expect(isAdminUser({ id: ADMIN_USER_ID, verified: true })).toBe(true)
    expect(isAdminUser({ id: ADMIN_USER_ID, verified: false })).toBe(false)
    expect(isAdminUser({ id: 'another-user', verified: true })).toBe(false)
    expect(isAdminUser(null)).toBe(false)
  })
})
