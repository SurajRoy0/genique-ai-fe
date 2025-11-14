import { Facebook, Instagram, Linkedin, MessageCircle, Share2, WheatIcon } from 'lucide-react';
import { IImage } from '@/interfaces';
import { getImageUrl } from '@/utils/helperFunctions';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import CardWrapperTwo from './CardWrapperTwo';

const SharePopover = ({ image }: { image: IImage }) => {
    const shareUrl = getImageUrl(image?.url);

    const platforms = [
        { name: 'LinkedIn', icon: <Linkedin strokeWidth={1} />, url: `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${image?.metadata.prompt || 'Shared Image'}` },
        { name: 'Facebook', icon: <Facebook strokeWidth={1}  />, url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
        { name: 'Instagram', icon: <Instagram strokeWidth={1}  />, url: `https://www.instagram.com/?url=${shareUrl}` },
        { name: 'WhatsApp', icon: <WheatIcon strokeWidth={1}  />, url: `https://wa.me/?text=${shareUrl}` },
        { name: 'Telegram', icon: <MessageCircle strokeWidth={1}  />, url: `https://t.me/share/url?url=${shareUrl}&text=${image?.metadata.prompt || 'Shared Image'}` },
    ];

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Share2 className="size-5" />
            </PopoverTrigger>
            <PopoverContent className="w-fit mt-2  shadow-lg rounded-md p-2">
                <div className="flex gap-2">
                    {platforms.map((platform) => (
                        <a
                            key={platform.name}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 rounded-md text-sm text-foreground hover:text-gray-700"
                        >
                            {platform.icon}
                        </a>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default SharePopover
