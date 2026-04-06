import { stateStore } from '@/p2p/P2P'
import { EmptyHeader, EmptyTitle, EmptyDescription, Empty, EmptyContent } from '@/components/ui/empty'
import { useStore } from '@tanstack/react-store'
import { NavLink, useParams } from 'react-router'
import { useUpdateVideo } from '@/adapter/video/Video'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { BackButton } from '@/components/back-button/back-button'

export const RoomPage = () => {
  const { roomId } = useParams()
  const { currentTime, paused } = useStore(stateStore, (state) => state)
  useUpdateVideo()
  return (
    <>
      <BackButton />
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Room Id</EmptyTitle>
          <EmptyDescription>{roomId}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className='flex-row justify-center gap-2'>
          <p>Time: {currentTime},</p>
          <p>{paused ? 'paused' : 'playing'}</p>
        </EmptyContent>
      </Empty>
    </>
  )
}
