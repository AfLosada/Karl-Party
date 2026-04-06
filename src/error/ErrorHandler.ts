import type { PeerError } from "peerjs";

export interface PeerErrorHandler {
  (error: PeerError<`${string}`>): void
}