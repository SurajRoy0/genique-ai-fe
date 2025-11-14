import RegisterForm from './RegisterForm'
import LoginFrom from './LoginFrom'
import { Button } from '../ui/button'
import Link from 'next/link'
import ResetPasswordForm from './ResetPasswordForm'

const AuthForms = ({formMode, handleFormModeChange}:{formMode:string, handleFormModeChange: (mode:'login' | 'register' | 'reset_password') => void }) => {

  return (
    <div className='space-y-6 px-4'>
      {
        formMode === 'login' ? <>
          <LoginFrom className='' />
          <div className='text-center flex justify-between'>
            <Button variant='link' className='p-0 font-semibold' onClick={() => handleFormModeChange('reset_password')}>
              Forgot password?
            </Button>
            <Button variant='link' className='p-0 font-semibold' onClick={() => handleFormModeChange('register')}>
              Create an account?
            </Button>
          </div>
        </> :
          formMode === 'register' ? <>
            <RegisterForm handleFormModeChange={handleFormModeChange} />
            <div className='text-center'>
              <p className='text-sm text-muted-foreground p-0'>
                Already have an account?
              </p>
              <Button variant='link' className='p-0 font-semibold h-fit' onClick={() => handleFormModeChange('login')}>
                Login now
              </Button>
            </div>
            <p className='px-8 text-sm text-center text-muted-foreground'>
              By Registering, you agree to our <Link href={`/terms-and-conditions`} className='text-primary font-semibold cursor-pointer'>Terms of Service</Link> and <Link href={`privacy-policy`} className='text-primary font-semibold cursor-pointer'>Privacy Policy</Link>.
            </p>
          </> :
            <>
              <ResetPasswordForm />
              <div className='text-center'>
                <p className='text-sm text-muted-foreground p-0'>
                  Remembered your password?
                </p>
                <Button variant='link' className='p-0 font-semibold h-fit' onClick={() => handleFormModeChange('login')}>
                  Login now
                </Button>
              </div>
            </>
      }

    </div>
  )
}

export default AuthForms