'use client'

import { useForm } from '@tanstack/react-form'
import * as z from 'zod'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ArrowLeft } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router'

const formSchema = z.object({
  roomId: z.string().nonempty().max(32, 'RoomId must be at most 32 characters.'),
})

export function JoinRoomForm() {
  const nav = useNavigate()
  const form = useForm({
    defaultValues: {
      roomId: '',
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      nav(`/room/${value.roomId}`)
    },
  })

  return (
    <>
      <Field orientation='horizontal' className='flex-row-reverse'>
        <NavLink to='/'>
          <Button type='button' variant='default'>
            <ArrowLeft />
          </Button>
        </NavLink>
      </Field>
      <form
        id='join-room-form'
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
      >
        <FieldGroup>
          <form.Field
            name='roomId'
            children={(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Room ID</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    placeholder='Ex: klasf-4-512-asd'
                    autoComplete='off'
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
        </FieldGroup>
      </form>
      <br></br>
      <Field orientation='horizontal' className='justify-between'>
        <Button type='button' variant='outline' onClick={() => form.reset()}>
          Reset
        </Button>
        <Button type='submit' form='join-room-form'>
          Submit
        </Button>
      </Field>
    </>
  )
}

export const JoinRoomPage = () => {
  return <JoinRoomForm />
}
