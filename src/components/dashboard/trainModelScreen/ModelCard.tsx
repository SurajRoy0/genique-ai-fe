import CardWrapper from '@/components/common/CardWrapper';
import { Button } from '@/components/ui/button'
import { ITrainedModel } from '@/interfaces';
import { formatRelativeTime, formatDuration } from "../../../utils/helperFunctions"
import {
    BanIcon,
    CheckCircle2Icon,
    CircleX,
    Clock,
    InfoIcon,
    MoveRightIcon,
    Trash2,
    User2Icon,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ModelCardProps {
    model: ITrainedModel;
    setDeleteDialogOpen: ({ modelId, version }: { modelId: string; version: string; }) => void;
    setCancelDialogOpen: (trainingId: string) => void;
    cancelDialogOpen: string | null;
}


const getStatus = (status: string) => {
    switch (status) {
        case 'succeeded':
            return {
                icon: <CheckCircle2Icon className='w-4 h-4' />,
                text: 'Ready',
                color: 'text-foreground',
            };
        case 'in_progress':
            return {
                icon: <Clock className='w-4 h-4' />,
                text: 'In Progress',
                color: 'text-neutral-400',
            };
        case 'canceled':
            return {
                icon: <CircleX className='w-4 h-4' />,
                text: 'Canceled',
                color: 'text-neutral-600',
            };
        case 'failed':
            return {
                icon: <BanIcon className='w-4 h-4' />,
                text: 'Failed',
            };
        default:
            return null;
    }
}

const ModelCard: React.FC<ModelCardProps> = ({ model, setDeleteDialogOpen, setCancelDialogOpen, cancelDialogOpen }) => {
    const { push } = useRouter()
    const handleUseModel = () => {
        push(`/account/generate-image?modelId=${model.modelId}`)
    }
    return (
        <CardWrapper>
            <div className='flex flex-col justify-between w-full aspect-video p-5'>
                <div className='flex justify-between w-full '>
                    <div>
                        <h1 className='mb-1'>{model.modelName}</h1>
                        <p className='text-muted-foreground text-sm'>Created at {formatRelativeTime(model.createdAt)}</p>
                    </div>
                    <div className='flex items-start gap-4'>
                        <span className={`flex items-center gap-2 text-sm font-semibold ${getStatus(model.trainingStatus)?.color}`}>
                            {getStatus(model.trainingStatus)?.icon}
                            {getStatus(model.trainingStatus)?.text}
                        </span>
                        <div className='h-[20px] w-[1px] bg-gray-700' />
                        <Trash2 onClick={() => setDeleteDialogOpen({ modelId: model.modelId || "", version: model.version || "" })} className='w-5 h-5 text-neutral-300 cursor-pointer' />
                        <div className='h-[20px] w-[1px] bg-gray-700' />
                        <InfoIcon onClick={() => { }} className='w-5 h-5 text-neutral-300 cursor-pointer' />
                    </div>
                </div>
                <div className='flex items-center gap-4 w-full'>
                    <div className='bg-primary/5 rounded-lg py-2 px-4 w-full h-full'>
                        {model.trainingStatus === 'in_progress' ? <div className='w-full h-full flex items-center '><div className='model-loader mx-auto' /> </div> : <>
                            <span className='flex items-center gap-2 text-muted-foreground text-sm mb-1'>
                                Training Duration <Clock className='w-4 h-4' />
                            </span>
                            <span className='text-xl font-semibold'>{model?.trainingTime ? formatDuration(model.trainingTime) : '--'}</span>
                        </>}

                    </div>
                    <div className='bg-primary/5  rounded-lg p-2 px-4 w-full'>
                        <span className='flex items-center gap-2 text-muted-foreground text-sm mb-1'>Model Gender<User2Icon className='w-4 h-4' /></span>
                        <span className='text-xl font-semibold capitalize'>{model.gender}</span>
                    </div>
                </div>
                <CardWrapper>
                    <Button
                        onClick={() => {
                            model.trainingStatus === 'in_progress' ? setCancelDialogOpen(model.trainingId) : handleUseModel()
                        }}
                        type="submit"
                        disabled={model.trainingStatus !== 'succeeded' && model.trainingStatus !== 'in_progress'}
                        className="w-full text-foreground hover:scale-110 transition-all duration-200"
                    >
                        {model.trainingStatus === 'in_progress' ? (
                            "CANCEL TRAINING"
                        ) : (
                            <>
                                USE MODEL <MoveRightIcon className="ml-2" />
                            </>
                        )}
                    </Button>

                </CardWrapper>
            </div>
        </CardWrapper>
    )
}

export default ModelCard