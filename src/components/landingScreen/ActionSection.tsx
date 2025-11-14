import AuthScreen from '@/containers/authScreen/AuthScreen'
import { ShimmerButton } from '../magicui/shimmer-button'
import { VideoText } from '../magicui/video-text'

const ActionSection = () => {
    return (
        <section className="w-full pt-16 py-16 bg-background">
            <div className="container px-5 mx-auto">
                <div className="relative w-full h-[150px] overflow-hidden">
                    <VideoText fontSize={6} src="/videos/text_video.mp4">GENIQUE AI</VideoText>
                </div>

                <div className="flex flex-col items-center space-y-2 text-center">
                    <h2 className="subHeading font-bold">
                        Ready to Transform Your Photos?
                    </h2>
                    <p className="text-center">
                        Join thousands of users who are already creating amazing AI-generated images.
                    </p>
                    <AuthScreen initialForm='register'>
                        <ShimmerButton className='mt-10' >
                            <span className=" font-semibold text-foreground py-1">
                                ✨ Create Your First AI Model ✨
                            </span>
                        </ShimmerButton>
                    </AuthScreen>

                </div>
            </div>
        </section>
    )
}

export default ActionSection
   