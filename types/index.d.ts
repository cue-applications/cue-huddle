export type Post = {
  seq: number
  at: number
  memberId: string
  author: string
  kind: 'turn' | 'message' | 'system' | 'handoff' | 'file'
  text: string
  /** On a 'file' post: the shared document's id. */
  fileId?: string
}

/** A document a member shared with the room, as the relay lists it. */
export type SharedFile = {
  id: string
  name: string
  type: string
  size: number
  sha256: string
  author: string
  at: number
}

export type Member = { id: string; name: string; lastSeenAt: number }

/** This session's seat in a room. The token is this member's alone. */
export type Seat = {
  relayUrl: string
  roomId: string
  code: string
  name: string
  memberId: string
  token: string
}

export type RoomView = {
  members: Member[]
  posts: Post[]
  /** Documents shared in the room, oldest first. Absent in a view stored before v0.3.0. */
  files?: SharedFile[]
  /** Highest seq read from the relay. */
  seq: number
  /** Highest seq already handed to this session's Claude. */
  givenSeq: number
  /** False until the first feed after joining has set givenSeq to the room's latest. */
  isPrimed: boolean
  /** Last relay error, shown in the pane; null when healthy. */
  error: string | null
}

declare module 'claude-code' {
  interface PluginState {
    'cue-huddle': {
      seat: Shaped<Seat | null>
      view: Shaped<RoomView>
    }
  }
}
