import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { cn } from '@/utils/helperFunctions';
interface IUserInfoProps {
    user: {
        fullName: string;
        email: string;
        avatar: string;
        name: string;
        credits: number;
    },
    isLandingPage?: boolean
}

const UserInfo: React.FC<IUserInfoProps> = ({ user, isLandingPage }) => {
    return (
        <div className="w-fit flex gap-2">
            <div className={cn("flex-1 text-end text-sm leading-tight",
                isLandingPage ? "hidden" : "grid"
            )}>
                <span className="font-semibold text-md">{user?.fullName}</span>
                <span className="text-sm">{user?.email}</span>
            </div>
            <Avatar className={cn("h-9 w-9",
                isLandingPage ? "rounded-full" : "rounded-lg"
            )}>
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback className="rounded-lg">{user?.fullName[0]}</AvatarFallback>
            </Avatar>
        </div>
    )
}

export default UserInfo