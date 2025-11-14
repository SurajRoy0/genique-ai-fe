import { toast } from "sonner"

export const successToast = (title:string, message?: string) => {
    toast.success(title, {
        description: message,
        duration: 2000,
        closeButton: true,
        icon: true,
        style:{
          color:"#01ff0e"
        }
      }, )
}

export const errorToast = (title:string, message?: string) => {
    toast.success(title, {
        description: message,
        duration: 2000,
        closeButton: true,
        icon: true,
        style:{
          color:"red"
        }
      }, )
}