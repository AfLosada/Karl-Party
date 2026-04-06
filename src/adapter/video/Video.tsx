import { stateStore, type State } from '@/p2p/P2P'
import { useStore } from '@tanstack/react-store'
import { useEffect } from 'react'

const doUpdate = async (videoElement: HTMLVideoElement, state: State) => {
  const {currentTime, leader, paused, start} = state
  videoElement.currentTime = currentTime
  
  if (!start) {
    return
  }

  if (paused) {
    videoElement.pause()
  }
  else {
    await videoElement.play()
  }

}

export const useUpdateVideo = () => {
  const state = useStore(stateStore, (state) => state)
  useEffect(() => {
    const videoElement = document.querySelector("video")
    if (!videoElement) {
      console.error("no video element found")
      return
    }
    doUpdate(videoElement, state)
  }, [state])
}
