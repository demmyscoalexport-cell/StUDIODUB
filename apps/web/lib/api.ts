import { NextResponse } from 'next/server'
import { getSession } from '@/lib/session'

export function json<T>(data: T, status = 200) {
  return NextResponse.json(data, { status })
}

export function error(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status })
}

export async function requireApiSession() {
  const session = await getSession()
  if (!session) {
    return { session: null, response: error('Unauthorized', 401) }
  }
  return { session, response: null }
}

export async function requireApiOrganization() {
  const result = await requireApiSession()
  if (result.response) return result
  if (!result.session!.organization) {
    return { session: result.session, response: error('Organization required', 403) }
  }
  return { session: result.session, response: null }
}
