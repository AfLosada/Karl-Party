import { ArrowLeft } from 'lucide-react'
import { NavLink } from 'react-router'
import { Button } from '../ui/button'

export const BackButton = () => (
  <div className='flex flex-row-reverse'>
    <NavLink to='/'>
      <Button type='button' variant='default'>
        <ArrowLeft />
      </Button>
    </NavLink>
  </div>
)
