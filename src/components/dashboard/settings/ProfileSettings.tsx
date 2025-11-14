"use client";;
import { Badge } from '@/components/ui/badge'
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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import CardWrapper from '@/components/common/CardWrapper'
import CommonButton from '@/components/common/CommonButton'
import { Camera } from 'lucide-react';
import { useUser } from '@/hooks/useUser';

const ProfileSettings = () => {
  const {
    loading,
    avatarInputRef,
    avatarPreview,
    setAvatarPreview,
    profileUpdateForm,
    onUpdateSubmit
  } = useUser()

  return (
    <section>
      <CardWrapper className='h-full' innerClassName='h-full'>
        <div className="px-5 pt-5 pb-8 ">
          <div className='flex items-center justify-between mb-5 '>
            <h3 className="text-base font-semibold flex flex-wrap items-center gap-x-2">
              <span className='text-xl '>Profile</span>
              <Badge variant="secondary" className="bg-primary/10">Verify & get free 30 credits</Badge>
            </h3>
            <Button variant={'outline'} className='w-fit'>Change Password</Button>
          </div>

          <Form {...profileUpdateForm}>
            <form onSubmit={profileUpdateForm.handleSubmit(onUpdateSubmit)} className="space-y-4">
              <div className='flex items-center justify-center gap-5'>
                <div className='w-fit'>
                  {/* Avatar Upload */}
                  <FormField
                    control={profileUpdateForm.control}
                    name="avatar"
                    render={({ field: { onChange } }) => (
                      <FormItem className=''>
                        <FormControl>
                          <div>
                            <div
                              className="w-[200px] aspect-square relative"
                            >
                              <Avatar className="w-full h-full border-2">
                                <AvatarImage src={avatarPreview || undefined} alt="avatar" className='object-cover' />
                                <AvatarFallback className='text-[100px] font-bold'>S</AvatarFallback>
                              </Avatar>
                              <div onClick={() => avatarInputRef.current?.click()} className='cursor-pointer absolute -bottom-5 left-1/2 transform -translate-x-1/2 bg-black border p-3 rounded-full'>
                                <Camera className='size-5' />
                              </div>
                            </div>

                            <input
                              type="file"
                              accept="image/*"
                              hidden
                              ref={avatarInputRef}
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) {
                                  onChange(file)
                                  const reader = new FileReader()
                                  reader.onloadend = () => {
                                    setAvatarPreview(reader.result as string)
                                  }
                                  reader.readAsDataURL(file)
                                }
                              }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="w-full space-y-6">
                  <FormField
                    control={profileUpdateForm.control}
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
                    control={profileUpdateForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input disabled type='email' {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <CommonButton
                    actionText={'UPDATE'}
                    isLoading={loading}
                    type="submit"
                  />

                </div>
              </div>
            </form>
          </Form>
        </div>
      </CardWrapper>
    </section>
  )
}

export default ProfileSettings
