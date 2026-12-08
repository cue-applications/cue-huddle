// Data layer of the mod: the relay's HTTP API, through the host's `$.http`.
// Plain top-level functions taking `$`: the engine only follows `$` into those.

import type { EngineInterface } from 'claude-code'
import type { Member, Post, SharedFile } from '../types'

type Engine = EngineInterface

export type Joined = {
  room: { id: string; code: string; name: string; members: Member[] }
  memberId: string
  token: string
}
export type Feed = { room: { members: Member[]; lastHandoffSeq?: number | null; files?: SharedFile[] }; posts: Post[]; seq: number }

export class RelayError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function call<T>($: Engine, baseUrl: string, method: string, path: string, body?: unknown, token?: string, timeoutMs = 8_000): Promise<T> {
  const base = baseUrl.replace(/\/+$/, '')
  const headers: Record<string, string> = { 'content-type': 'application/json' }
  if (token) headers.authorization = `Bearer ${token}`
  let res
  try {
    res = await $.http.fetch(base + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      timeoutMs,
    })
  } catch {
    throw new RelayError(0, `Can't reach the huddle relay at ${base}.`)
  }
  let json: any = {}
  try {
    json = res.text ? JSON.parse(res.text) : {}
  } catch {
    throw new RelayError(res.status, `The relay at ${base} answered something that isn't JSON.`)
  }
  if (!res.ok) throw new RelayError(res.status, json.message ?? `Relay error ${res.status}.`)
  return json as T
}

// key: the team key a public relay asks for to start a huddle (joining needs only the code).
export function createRoom($: Engine, base: string, name: string, memberName: string, key?: string) {
  return call<Joined>($, base, 'POST', '/rooms', key ? { name, memberName, key } : { name, memberName })
}

export function joinRoom($: Engine, base: string, code: string, memberName: string) {
  return call<Joined>($, base, 'POST', '/rooms/join', { code, memberName })
}

export function readFeed($: Engine, base: string, roomId: string, token: string, after: number) {
  return call<Feed>($, base, 'GET', `/rooms/${roomId}/feed?after=${after}`, undefined, token)
}

export function addPost($: Engine, base: string, roomId: string, token: string, kind: 'turn' | 'message' | 'handoff', text: string) {
  return call<{ post: Post }>($, base, 'POST', `/rooms/${roomId}/posts`, { kind, text }, token)
}

export function leaveRoom($: Engine, base: string, roomId: string, token: string) {
  return call<{ ok: true }>($, base, 'POST', `/rooms/${roomId}/leave`, {}, token)
}

// Documents travel as base64 in JSON; a few MB on a slow line needs more than a post's 8 s.
const FILE_TIMEOUT_MS = 90_000

export function shareFile($: Engine, base: string, roomId: string, token: string, file: { name: string; type: string; data: string }) {
  return call<{ file: SharedFile; post: Post }>($, base, 'POST', `/rooms/${roomId}/files`, file, token, FILE_TIMEOUT_MS)
}

export function readFile($: Engine, base: string, roomId: string, token: string, fileId: string) {
  return call<{ file: SharedFile; data: string }>($, base, 'GET', `/rooms/${roomId}/files/${encodeURIComponent(fileId)}`, undefined, token, FILE_TIMEOUT_MS)
}
