import { ITrainedModel } from "@/interfaces"
import { albumStore, generatedImageStore, mediaStore, modelStore } from "@/store/useStore"
import { get, post, del } from "@/utils/apiHandlers"
import { generateImageFromSchema } from "@/utils/formsSchemas"
import { errorToast, successToast } from "@/utils/toasters"
import { rehydrateUser } from "@/utils/userCookiesHandlers"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"


export const useMedia = () => {
    const searchParams = useSearchParams();
    const modelId = searchParams.get('modelId');
    const trainedModels = modelStore(state => state.models)

    const [galleryLoading, setGalleryLoading] = useState(false)
    const { setGenerationLoading, setData, setError }: any = generatedImageStore((state) => state);
    const { setImages, setTotalImages } = mediaStore((state) => state);
    const { selectedAlbum } = albumStore((state) => state);

    const generateImageForm = useForm<z.infer<typeof generateImageFromSchema>>({
        resolver: zodResolver(generateImageFromSchema),
        defaultValues: {
            model: modelId || "black-forest-labs/flux-schnell",
            prompt: "",
            guidance: 3.5,
            num_outputs: 1,
            aspect_ratio: "1:1",
            output_format: "jpg",
            output_quality: 80,
            num_inference_steps: 28
        },
    })

    useEffect(() => {
        console.log(generateImageForm, "generateImageForm")
        const subscription = generateImageForm.watch((value, { name }) => {
            if (name === 'model') {
                let newSteps;
                if (value.model === 'black-forest-labs/flux-schnell') {
                    newSteps = 4;
                } else {
                    newSteps = 28;
                }
                if (newSteps !== undefined) {
                    generateImageForm.setValue('num_inference_steps', newSteps);
                }
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [generateImageForm]);


    const onGenerateImageSubmit = async (values: z.infer<typeof generateImageFromSchema>) => {
        setGenerationLoading(true);

        const { model, ...metadata} = values;

        let isTrainedModel: ITrainedModel | undefined = undefined;
        if (!model.startsWith('black-forest-labs')) {
            isTrainedModel = trainedModels?.find((m: ITrainedModel) => m?.modelId === model)
        }

        let payload;

        if (isTrainedModel) {
            payload = {
                destination: `${isTrainedModel.destination}/${isTrainedModel.modelId}:${isTrainedModel.version}`,
                metadata: {
                    ...metadata,
                    model: `dev`,
                    prompt: `ultra realistic photo of ${isTrainedModel.triggerWord}, ${values.prompt}`,
                    extra_lora_scale: 0,
                    prompt_strength: 0.8,
                }
            }
        } else {
            payload = {
                destination: model,
                metadata: {
                    ...metadata,
                    go_fast: true,
                    megapixels: "1",
                    prompt_strength: 0.8,
                }
            }
        }

        try {
            const { data, success, message, statusCode } = await post("/media/generate-images", payload);
            if (success && data?.images) {
                setData(data.images);
                successToast("Success!", message);
                rehydrateUser(true)
            } else {
                setError(message || "Image generation failed.");
            }
        } catch (error: any) {
            const errorMessage = error?.response?.data?.message || error?.message || "Generation failed, please try again.";
            setError(errorMessage);
        }
    }

    const fetchImages = async () => {
        setGalleryLoading(true)
        try {
            const { data, success, message, statusCode } = await get(`/media/images?albumId=${selectedAlbum?._id || ''}&page=1&limit=10`);
            if (success && data?.images) {
                setImages(data.images);
                setTotalImages(data.totalImages)
            } else {
                errorToast("Error!", message);
            }
        } catch (error: any) {
            const errorMessage = error?.response?.data?.message || error?.message || "Fetch failed, please try again.";
            errorToast("Error!", errorMessage);
        } finally {
            setGalleryLoading(false)
        }
    }

    const deleteImage = async (imageId: string, cb?: () => void) => {
        setGalleryLoading(true)
        try {
            const { data, success, message } = await del(`/media/images/${imageId}`);
            if (success) {
                successToast("Success!", message);
                cb?.()
                setTotalImages(data.totalImages)
            } else {
                errorToast("Error!", message);
            }
        } catch (error: any) {
            const errorMessage = error?.response?.data?.message || error?.message || "Deletion failed, please try again.";
            errorToast("Error!", errorMessage);
        } finally {
            setGalleryLoading(false)
        }
    }

    const handleFavoriteImage = async (imageId: string, cb?: () => void) => {
        setGalleryLoading(true)
        try {
            const { success, data, message } = await post(`/media/images/favorite`, { imageId });
            if (success) {
                successToast("Success!", message);
                cb?.()
                return data;
            } else {
                errorToast("Error!", message);
            }
        } catch (error: any) {
            const errorMessage = error?.response?.data?.message || error?.message || "Failed to add or remove from favorite, please try again.";
            errorToast("Error!", errorMessage);
        } finally {
            setGalleryLoading(false)
        }
    }

    return {
        generateImageForm,
        onGenerateImageSubmit,
        fetchImages,
        galleryLoading,
        deleteImage,
        handleFavoriteImage,
        trainedModels
    }
}