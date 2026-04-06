import type { DataConnection } from "peerjs"

export interface CommunicationAdapter {
  createRoom(): string
  leaveRoom(connection: DataConnection): void
  joinRoom(id: string): DataConnection
  send(connection: DataConnection, data: any): void
  getId(): Promise<string>
}