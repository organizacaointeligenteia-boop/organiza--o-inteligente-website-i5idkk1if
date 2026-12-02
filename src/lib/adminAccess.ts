// UX guard only. The PocketBase hooks enforce this same identity server-side.
export const ADMIN_USER_ID = 'g6me0ls5dg1g92f'

export function isAdminUser(record: { id?: string; verified?: boolean } | null | undefined) {
  return record?.id === ADMIN_USER_ID && record.verified === true
}
