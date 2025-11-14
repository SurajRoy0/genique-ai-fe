"use client";
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useRef, useState } from "react";
import { patch, post } from "@/utils/apiHandlers";
import { useRouter } from "next/navigation";
import { errorToast, successToast } from "@/utils/toasters";
import { IResponse } from "@/interfaces/Response.interfaces";
import { handleLoginData, handleLogoutData, rehydrateUser } from "@/utils/userCookiesHandlers";
import { loginFormSchema, profileUpdateSchema, registerFormSchema } from "@/utils/formsSchemas";
import { userStore } from "@/store/useStore";



export const useUser = () => {
  const { push } = useRouter()
  const [loading, setLoading] = useState(false);
  const {user} = userStore(state =>  state)

  
  //Register Starts
  const registerForm = useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      conFirmPassword: '',
    },
  })

  const onRegisterSubmit = async (values: z.infer<typeof registerFormSchema>, cb?:()=> void) => {
    setLoading(true);
    try {
      const response: IResponse = await post("/users/register", values);
      successToast("Registration Successful", response?.message);
      cb?.();
    } catch (error: any) {
      const errorMessage =
        error?.message || "Registration failed, please try again.";
      errorToast("Registration Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };
  //Register Ends

  //Login Starts
  const loginForm = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onLoginSubmit = async (values: z.infer<typeof loginFormSchema>) => {
    setLoading(true);
    try {
      const response: IResponse = await post("/users/login", values);
      handleLoginData(response?.data)
      successToast("Login Successful", response?.message);
      push("/account/dashboard");
    } catch (error: any) {
      const errorMessage =
        error?.message || "Login failed, please try again.";
      errorToast("Login Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  }
  //Login Ends

  //Update Starts
    const avatarInputRef = useRef<HTMLInputElement>(null)
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  
    const profileUpdateForm = useForm<z.infer<typeof profileUpdateSchema>>({
      resolver: zodResolver(profileUpdateSchema),
      defaultValues: {
        fullName: user?.fullName || '',
        avatar: user?.avatar || '',
        email: user?.email || '',
      },
    })

    const onUpdateSubmit = async (values: z.infer<typeof profileUpdateSchema>) => {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("fullName", values.fullName);
    
        if (values.avatar instanceof File) {
          formData.append("avatar", values.avatar);
        }
    
        const response: IResponse = await patch("/users/update", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        
        successToast("Profile Updated", response?.message);
        // rehydrateUser(true)
      } catch (error: any) {
        const errorMessage = error?.message || "Profile update failed, please try again.";
        errorToast("Update Failed", errorMessage);
      } finally {
        setLoading(false);
      }
    };
  //Update Ends

  //Logout starts
  const logoutHandler = async () => {
    setLoading(true);
    try {
      const response: IResponse = await post("/users/logout");
      handleLogoutData()
      successToast("Logout Successful", response?.message);
      push("/");
    } catch (error: any) {
      const errorMessage =
        error?.message || "Logout failed, please try again.";
      errorToast("Logout Failed", errorMessage);
      handleLogoutData()
      push("/auth?site=login");
    } finally {
      setLoading(false);
    }
  }
  //Logout ends



  


  return (
    {
      registerForm,
      onRegisterSubmit,
      loginForm,
      onLoginSubmit,
      logoutHandler,
      loading,
      avatarInputRef,
      avatarPreview, 
      setAvatarPreview,
      profileUpdateForm,
      onUpdateSubmit
    }
  )
}
