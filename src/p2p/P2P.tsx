import { buildCommunicationAdapter } from '@/adapter/p2p/peerjs/PeerJs'
import { createStore, useStore } from '@tanstack/react-store'

export type State = {
  leader: boolean
  paused: boolean
  currentTime: number
  start: boolean
}

export const stateStore = createStore<State>({
  leader: false,
  paused: true,
  currentTime: 0,
  start: false,
})

const commAdapter = buildCommunicationAdapter(
  (err) => {
    console.error(err)
  },
  (newData: Partial<State>) => {
    useStore(stateStore, (state) => ({ ...state, ...newData }))
  },
)

export const p2pStore = createStore({
  adapter: commAdapter,
})

export const usePeerToPeer = () => {
  return useStore(p2pStore, (state) => state['adapter'])
}
