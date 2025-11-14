"use client";;
import AuthForms from "@/components/authScreen/AuthForms"
import { BorderBeam } from "@/components/magicui/border-beam"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useParams } from "next/navigation";
import { ReactNode, Suspense, useEffect, useState } from "react";


const AuthScreenContent = ({ initialForm, children }: { initialForm?: 'login' | 'register' | 'reset_password', children: ReactNode }) => {
    const [formMode, setFormMode] = useState<'login' | 'register' | 'reset_password'>('login')
    const handleFormModeChange = (mode: 'login' | 'register' | 'reset_password') => {
        setFormMode(mode)
    }
    // const searchParams = useSearchParams();
    const params = useParams();
    const site = params?.site;
    console.log("site", site, params);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (site === 'login') {
            setOpen(true);
        }
    }, [site])
    return (
        <section className=''>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger onClick={() => handleFormModeChange(initialForm || 'login')} asChild>
                    {children}
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="text-center text-2xl">{formMode === 'login' ? 'Welcome back!' : formMode === 'register' ? 'Create an account' : 'Reset your password?'}</DialogTitle>
                        <DialogDescription className="text-center text-sm">
                            {formMode === 'login' ? 'Enter your credentials to access your account.' : formMode === 'register' ? 'Enter your details to create an account.' : 'Enter your email to reset your password.'}
                        </DialogDescription>
                    </DialogHeader>
                    <AuthForms handleFormModeChange={handleFormModeChange} formMode={formMode} />
                    <BorderBeam
                        duration={6}
                        size={400}
                        className="from-transparent via-pink-500 to-transparent"
                    />
                    <BorderBeam
                        duration={6}
                        delay={3}
                        size={400}
                        className="from-transparent via-blue-500 to-transparent"
                    />
                </DialogContent>
            </Dialog>
        </section>
    )
}

const AuthScreen = (props: any) => (
    <Suspense fallback={null}>
        <AuthScreenContent {...props} />
    </Suspense>
)

export default AuthScreen;