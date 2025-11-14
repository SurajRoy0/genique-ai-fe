import { BanIcon, CheckCircle2Icon, CircleX, Clock, Layers3Icon } from 'lucide-react';
import CardWrapper from '@/components/common/CardWrapper';
import { ITrainedModel } from '@/interfaces';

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


const RecentModels = ({recentModels}:{recentModels:ITrainedModel[]}) => {
  return (
    <CardWrapper>
      <div className='w-full p-5 space-y-5'>
        <div>
          <h5 className='text-xl font-bold'>
            Recent Models
          </h5>
          <p className='text-md text-muted-foreground'>Here are the recent models you had trained</p>
        </div>
        <div className="space-y-4">
          {recentModels.length === 0 ? (
            <p>No models trained yet</p>
          ) : (
            recentModels.slice(0,3).map((model) => {
              return (
                <div
                  key={model._id}
                  className="flex items-center justify-between space-x-4 border  py-2 px-3 rounded-lg"
                >
                  <div className='flex items-center gap-2 '>
                    <div className='size-7 border rounded-md flex items-center justify-center border-black'>
                      <Layers3Icon className='size-4' />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{model.modelName}</p>
                      <p className="text-xs text-muted-foreground">{model.gender}</p>
                    </div>
                  </div>
                  <span className={`${getStatus(model.trainingStatus)?.color}`}>
                    {getStatus(model.trainingStatus)?.icon}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </CardWrapper>
  )
}

export default RecentModels