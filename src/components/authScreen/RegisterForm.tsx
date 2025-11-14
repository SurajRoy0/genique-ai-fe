import React from 'react'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { cn } from '@/utils/helperFunctions'
import { useUser } from '@/hooks/useUser'
import CardWrapper from '../common/CardWrapper'
import Image from 'next/image'
import google_icon from '../../../public/icons/google_icon.svg'
import { registerFormSchema } from '@/utils/formsSchemas'
import { z } from 'zod'
import CommonButton from '../common/CommonButton'


const RegisterForm: React.FC<{ className?: string; handleFormModeChange: (mode: 'login' | 'register' | 'reset_password') => void }> = ({ className, handleFormModeChange }) => {
  const {
    registerForm,
    onRegisterSubmit,
    loading
  } = useUser()

  return (
    <div className={cn("grid gap-6", className)}>
      <CardWrapper className='w-fit mx-auto'>
        <Button type="submit" className=''><Image src={google_icon} alt={'google_icon'} className='size-7 ' /> Continue with Google</Button>
      </CardWrapper>
      <h2 className='mx-auto'>OR</h2>
      <Form {...registerForm}>
        <form onSubmit={registerForm.handleSubmit((values: z.infer<typeof registerFormSchema>) => onRegisterSubmit(values, () => handleFormModeChange('login')))} className="space-y-4">
          <FormField
            control={registerForm.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input type='text' placeholder="Enter your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={registerForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type='email' placeholder="username@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={registerForm.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type='password' placeholder="Enter your password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={registerForm.control}
            name="conFirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <Input type='password' placeholder="Confirm your password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <CommonButton
            actionText={'CREATE ACCOUNT'}
            isLoading={loading}
            type="submit"
          />
        </form>
      </Form>
    </div>
  )
}

export default RegisterForm
