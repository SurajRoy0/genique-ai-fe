import { ITrainedModel } from '@/interfaces';
import { modelStore } from '@/store/useStore';
import { del, get, post } from '@/utils/apiHandlers';
import { modelFormSchema } from '@/utils/formsSchemas';
import { zipImages } from '@/utils/helperFunctions';
import { errorToast, successToast } from '@/utils/toasters';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form';
import { z } from 'zod';

export const useModel = () => {
  const [isModelFormOpen, setIsModelFormOpen] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(false)
  const modelTrainForm = useForm<z.infer<typeof modelFormSchema>>({
    resolver: zodResolver(modelFormSchema),
    defaultValues: {
      modelName: "",
      gender: "man",
      files: undefined,
    }
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImages, setPreviewImages] = useState<File[]>([]);

  const { setModels, setTotalModels } = modelStore.getState();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const jpegFiles = newFiles.filter(file => file.type === "image/jpeg");

    // Combine old and new files
    const mergedFiles = [...previewImages, ...jpegFiles];

    // Keep only the first 16 files
    const trimmedFiles = mergedFiles.slice(0, 16);

    setPreviewImages(trimmedFiles);

    // Create a new FileList with trimmed files
    const dataTransfer = new DataTransfer();
    trimmedFiles.forEach(file => dataTransfer.items.add(file));
    modelTrainForm.setValue("files", dataTransfer.files);
    modelTrainForm.trigger("files");
  };

  const handleDeleteImage = (index: number) => {
    const newImages = [...previewImages];
    newImages.splice(index, 1);
    setPreviewImages(newImages);

    const dataTransfer = new DataTransfer();
    newImages.forEach(file => dataTransfer.items.add(file));
    modelTrainForm.setValue("files", dataTransfer.files);
    modelTrainForm.trigger("files"); // re-validate after delete
  };

  const onModelTrainFormSubmit = async (values: z.infer<typeof modelFormSchema>) => {
    try {
      setIsModelLoading(true);

      const formData = new FormData();
      formData.append("modelName", values.modelName);
      formData.append("gender", values.gender);

      const files = values.files;
      if (files && files.length) {
        const zipFile = await zipImages(Array.from(files));
        formData.append("zipFile", zipFile);
      } else {
        throw new Error("No files selected for training.");
      }

      const { data, success, message, statusCode } = await post("/models/train-model", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(data, "data ##");
      successToast("Success!", "Model training started.");
      setIsModelFormOpen(false)
      fetchModels();
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Uploading failed, please try again.";
      errorToast("Error!", errorMessage);
    } finally {
      setIsModelLoading(false);
    }
  };

  const fetchModels = async () => {
    try {
      // Optional: you could set a loading state here if you want
      const { success, data, message } = await get("/models");

      if (success && data?.models) {
        setModels(data.models);
        setTotalModels(data.totalModels)
      } else {
        errorToast("Error!", message || "Failed to fetch models.");
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || error?.message || "Fetching models failed.";
      errorToast("Error!", errorMessage);
    }
  };

  const [deleteDialogOpen, setDeleteDialogOpen] = useState<{ modelId: string; version: string; } | null>(null);

  const handleDeleteConfirmation = async () => {
    if (deleteDialogOpen) {
      setIsModelLoading(true);
      try {
        const { success, data, message } = await del(`/models?modelId=${deleteDialogOpen?.modelId}&version=${deleteDialogOpen.version}`);
        if (success) {

          const updatedModels = modelStore.getState().models.filter(
            (model) => model.modelId !== deleteDialogOpen?.modelId
          );
          setModels(updatedModels);
          setTotalModels(data.totalModels)
          setDeleteDialogOpen(null)
          successToast("Deleted!", "Model deleted successfully.");
        } else {
          errorToast("Error!", message || "Failed to delete model.");
        }
      } catch (error: any) {
        const errorMessage =
          error?.response?.data?.message || error?.message || "Deleting model failed.";
        errorToast("Error!", errorMessage);
      } finally {
        setIsModelLoading(false);
      }
    }
  }

  const [cancelDialogOpen, setCancelDialogOpen] = useState<string| null>(null)

  const handleCancelTraining = async () => {
    if (cancelDialogOpen) {
      setIsModelLoading(true);
      try {
        const { success, data, message } = await del(`/models/cancel-training?trainingId=${cancelDialogOpen}`);
        if (success) {

          const updatedModels:ITrainedModel[] = modelStore.getState().models.map(
            (model) => {
              if(model.trainingId === cancelDialogOpen){
                return {
                  ...model,
                  trainingStatus: 'canceled'
                }
              }else{
                return model
              }
            }
          );
          setModels( updatedModels );
          setCancelDialogOpen(null)
          successToast("Canceled!", "Training canceled successfully.");
        } else {
          errorToast("Error!", message || "Failed to cancel training.");
        }
      } catch (error: any) {
        const errorMessage =
          error?.response?.data?.message || error?.message || "Training cancel failed.";
        errorToast("Error!", errorMessage);
      } finally {
        setIsModelLoading(false);
      }
    }
  }

  return {
    fileInputRef,
    modelTrainForm,
    onModelTrainFormSubmit,
    handleImageChange,
    handleDeleteImage,
    previewImages,
    isModelLoading,
    fetchModels,
    deleteDialogOpen,
    setDeleteDialogOpen,
    handleDeleteConfirmation,
    isModelFormOpen, 
    setIsModelFormOpen,
    cancelDialogOpen, 
    setCancelDialogOpen,
    handleCancelTraining
  };
};

