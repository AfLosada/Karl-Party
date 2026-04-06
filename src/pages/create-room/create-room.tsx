import type { CommunicationAdapter } from '@/adapter/p2p/api'
import { usePeerToPeer } from '@/p2p/P2P'
import { Button } from '@/components/ui/button'
import { CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Spinner } from '@/components/ui/spinner'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { BackButton } from '@/components/back-button/back-button'

export const CreateRoomPage = () => {
  const conn = usePeerToPeer()
  const [roomId, setRoomId] = useState('no id yet')
  useEffect(() => {
    conn?.getId()?.then((id) => {
      setRoomId(id)
    })
  }, [conn])

  return (
    <>
      <BackButton />
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Room Id</EmptyTitle>
          <EmptyDescription>{roomId}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className='flex-row justify-center gap-2'>
          <NavLink to={`/room/${roomId}`}>
            <Button>Go to your room</Button>
          </NavLink>
        </EmptyContent>
      </Empty>
    </>
  )
}
