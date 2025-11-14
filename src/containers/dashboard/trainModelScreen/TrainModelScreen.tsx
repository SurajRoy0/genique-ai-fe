"use client";
import AlertDialogPop from '@/components/common/AlertDialogPop';
import CardWrapper from '@/components/common/CardWrapper';
import SectionWrapper from '@/components/common/SectionWrapper';
import ModelCard from '@/components/dashboard/trainModelScreen/ModelCard'
import ModelTrainingForm from '@/components/dashboard/trainModelScreen/ModelTrainingForm'
import { useModel } from '@/hooks/useModel';
import { modelStore } from '@/store/useStore';
import { Image } from 'lucide-react';
import Link from 'next/link';


const TrainModelScreen = () => {
  const {
    deleteDialogOpen,
    setDeleteDialogOpen,
    handleDeleteConfirmation,
    isModelLoading,
    cancelDialogOpen,
    setCancelDialogOpen,
    handleCancelTraining
  } = useModel()

  const { models } = modelStore(state => state)
  console.log(models, "models ##")
  return (
    <SectionWrapper
      title={`Train Model`}
      description={`Here you can train models with your images. To Train model follow the guidelines below.`}
      actionBtn={
        <CardWrapper className='w-fit'>
          <Link href={'/account/generate-image'} className={`text-sm w-full text-foreground hover:scale-110 transition-all duration-200 px-5 py-2 flex items-center gap-2 font-normal`}>GENERATE IMAGES<Image className='size-4' /></Link>
        </CardWrapper>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <ModelTrainingForm />
        {
          models?.length > 0 && models.map((model) => (
            <ModelCard key={model._id} model={model} cancelDialogOpen={cancelDialogOpen} setCancelDialogOpen={setCancelDialogOpen} setDeleteDialogOpen={setDeleteDialogOpen} />
          ))
        }
      </div>
      <AlertDialogPop
        open={!!deleteDialogOpen || !!cancelDialogOpen}
        onClose={() => {
          cancelDialogOpen && setCancelDialogOpen(null)
          deleteDialogOpen && setDeleteDialogOpen(null)
        }}
        title="Confirmation"
        description="Are you sure you want to Delete?"
        actionText="Delete"
        onConfirm={() => {
          cancelDialogOpen && handleCancelTraining()
          deleteDialogOpen && handleDeleteConfirmation()
        }}
        isLoading={isModelLoading}
      />
    </SectionWrapper>
  )
}

export default TrainModelScreen