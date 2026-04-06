import { Button } from '@/components/ui/button'
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent } from '@/components/ui/empty'
import { Header } from '@/components/header/header'
import { NavLink } from 'react-router'

export const LandingPage = () => {
  return (
    <>
      <Header />
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Not in a room</EmptyTitle>
          <EmptyDescription>You haven't joined or created a room</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className='flex-row justify-center gap-2'>
          <NavLink to='/create-room'>
            <Button>Create Room</Button>
          </NavLink>
          <NavLink to='/join-room'>
            <Button>Join Room</Button>
          </NavLink>
        </EmptyContent>
      </Empty>
    </>
  )
}
