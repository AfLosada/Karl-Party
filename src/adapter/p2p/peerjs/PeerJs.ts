import { Peer } from "peerjs";
import type { DataConnection } from "peerjs";
import type { CommunicationAdapter } from "../api";
import type { PeerErrorHandler } from "@/error/ErrorHandler";
import type { State } from "@/p2p/P2P";

export const buildCommunicationAdapter = (
  errorHandler: PeerErrorHandler,
  stateHandler: (newState: State) => void
): CommunicationAdapter => {
  const peer = new Peer
  let id: string | undefined;
  let idPromiseResolve: Function

  const idPromise = new Promise<string>((resolve) => {
    // Assign the internal resolve function to our outer variable
    idPromiseResolve = resolve;
  });

  peer.on('open', (newId) => {
    console.log(newId)
    id = newId
    idPromiseResolve(newId)
  })
  peer.on('error', (error) => {
    errorHandler(error)
  })
  peer.on('connection', (connection) => {
    connection.addListener("error", errorHandler)
    connection.addListener("data", (data) => {
      stateHandler(data as State)
    })
  })
  return {
    createRoom: function (): string {
      if (id === null) {
        console.error("No id found, probably an error in connection")
      }
      return id!
    },
    leaveRoom: function (connection: DataConnection): void {
      connection.close()
    },
    joinRoom: function (id: string): DataConnection {
      const connection = peer.connect(id)
      return connection
    },
    send: function (connection: DataConnection, data: State): void {
      connection.send(data)
      stateHandler(data)
    },
    getId: async function () {
      return await idPromise
    },
  }
}