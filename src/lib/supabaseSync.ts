import type { UserProgress } from '../types/progress'

const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  'https://cncmosvhkhxartbegibl.supabase.co'

const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  'sb_publishable_Qw9hbR1abv1hmjgGox9UqA_6EVNv4VV'

const TABLE_ENDPOINT = `${SUPABASE_URL}/rest/v1/revision_profiles`

export interface CloudProfileRecord {
  username_key: string
  display_name: string
  progress: UserProgress
  created_at: string
  updated_at: string
}

export type CloudFetchResult =
  | { status: 'found'; record: CloudProfileRecord }
  | { status: 'not_found' }
  | { status: 'error'; message: string }

export type CloudWriteResult =
  | { ok: true; record?: CloudProfileRecord }
  | { ok: false; conflict?: boolean; message: string }

function buildHeaders(
  usernameKey: string,
  extra?: Record<string, string>,
): Record<string, string> {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    'Content-Type': 'application/json',
    'x-revision-username': usernameKey,
    ...extra,
  }
}

export async function fetchCloudProfile(
  usernameKey: string,
): Promise<CloudFetchResult> {
  try {
    const url = `${TABLE_ENDPOINT}?username_key=eq.${encodeURIComponent(usernameKey)}&select=username_key,display_name,progress,created_at,updated_at&limit=1`
    const res = await fetch(url, {
      method: 'GET',
      headers: buildHeaders(usernameKey),
    })

    if (!res.ok) {
      return { status: 'error', message: `Cloud lookup failed (${res.status}).` }
    }

    const rows = (await res.json()) as CloudProfileRecord[]
    if (!Array.isArray(rows) || rows.length === 0) {
      return { status: 'not_found' }
    }

    return { status: 'found', record: rows[0] }
  } catch {
    return {
      status: 'error',
      message: 'Offline or unable to reach cloud sync.',
    }
  }
}

export async function createCloudProfile(
  usernameKey: string,
  displayName: string,
  progress: UserProgress,
): Promise<CloudWriteResult> {
  try {
    const res = await fetch(TABLE_ENDPOINT, {
      method: 'POST',
      headers: buildHeaders(usernameKey, { Prefer: 'return=representation' }),
      body: JSON.stringify({
        username_key: usernameKey,
        display_name: displayName,
        progress,
      }),
    })

    if (res.status === 409) {
      return {
        ok: false,
        conflict: true,
        message: 'Username already registered.',
      }
    }

    if (!res.ok) {
      return { ok: false, message: `Cloud registration failed (${res.status}).` }
    }

    const rows = (await res.json()) as CloudProfileRecord[]
    return { ok: true, record: rows[0] }
  } catch {
    return { ok: false, message: 'Offline or unable to reach cloud sync.' }
  }
}

export async function saveCloudProfile(
  usernameKey: string,
  displayName: string,
  progress: UserProgress,
): Promise<CloudWriteResult> {
  try {
    const patchUrl = `${TABLE_ENDPOINT}?username_key=eq.${encodeURIComponent(usernameKey)}`
    const patchRes = await fetch(patchUrl, {
      method: 'PATCH',
      headers: buildHeaders(usernameKey, { Prefer: 'return=representation' }),
      body: JSON.stringify({
        display_name: displayName,
        progress,
      }),
    })

    if (!patchRes.ok) {
      return { ok: false, message: `Cloud save failed (${patchRes.status}).` }
    }

    const updatedRows = (await patchRes.json()) as CloudProfileRecord[]
    if (Array.isArray(updatedRows) && updatedRows.length > 0) {
      return { ok: true, record: updatedRows[0] }
    }

    // If profile did not exist in cloud yet (e.g. created while offline), insert it now
    return await createCloudProfile(usernameKey, displayName, progress)
  } catch {
    return { ok: false, message: 'Offline or unable to reach cloud sync.' }
  }
}
