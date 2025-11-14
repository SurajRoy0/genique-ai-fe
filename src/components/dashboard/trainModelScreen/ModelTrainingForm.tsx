"use client";;
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useModel } from "@/hooks/useModel";
import { PlusIcon } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import CardWrapper from "@/components/common/CardWrapper";
import Image from "next/image";
import CommonButton from "@/components/common/CommonButton";



const ModelTrainingForm = () => {

    const {
        fileInputRef,
        modelTrainForm,
        onModelTrainFormSubmit,
        handleImageChange,
        handleDeleteImage,
        previewImages,
        isModelLoading,
        isModelFormOpen, 
        setIsModelFormOpen,
    } = useModel();
    
    const isDisabled = previewImages.length >= 16;


    return (
        <Sheet open={isModelFormOpen} onOpenChange={setIsModelFormOpen}>
            <CardWrapper>
                <SheetTrigger className="flex items-center justify-center w-full aspect-video p-8 ">
                    <div>
                        <PlusIcon strokeWidth={.5} className="w-20 h-20 text-neutral-700" />
                    </div>
                </SheetTrigger>
            </CardWrapper>
            <SheetContent className="max-w-full sm:max-w-2xl w-full backdrop-blur-md bg-black/10">
                <SheetHeader>
                    <SheetTitle>Train Model With Your Own Images</SheetTitle>
                    <div className="h-screen overflow-y-auto pb-[60px] text-start">
                        <Form {...modelTrainForm}>
                            <form onSubmit={modelTrainForm.handleSubmit(onModelTrainFormSubmit)} className="space-y-8 sm:p-8">
                                <fieldset className="grid gap-6 ">
                                    <FormField
                                        control={modelTrainForm.control}
                                        name="modelName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Model Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Enter model name" {...field} />
                                                </FormControl>
                                                <FormDescription>
                                                    This will be the name of your trained model.
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={modelTrainForm.control}
                                        name="gender"
                                        render={({ field }) => (
                                            <FormItem className="space-y-3">
                                                <FormLabel>Please select the gender of the images</FormLabel>
                                                <FormControl>
                                                    <RadioGroup
                                                        onValueChange={field.onChange}
                                                        defaultValue={field.value}
                                                        className="flex flex-col space-y-1"
                                                    >
                                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value="man" />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">
                                                                Male
                                                            </FormLabel>
                                                        </FormItem>
                                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value="women" />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">
                                                                Female
                                                            </FormLabel>
                                                        </FormItem>
                                                    </RadioGroup>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={modelTrainForm.control}
                                        name="files"
                                        render={() => (
                                            <FormItem>
                                                <FormLabel>Upload JPEG Images</FormLabel>

                                                <div className="mb-4 rounded-lg shadow-sm pb-4 text-card-foreground">
                                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                                        <li>• Provide 10, 12 or 15 images in total</li>
                                                        <li>• Ideal breakdown for 12 images:</li>
                                                        <ul className="ml-4 mt-1 space-y-1">
                                                            <li>- 6 face closeups</li>
                                                            <li>- 3/4 half body closeups (till stomach)</li>
                                                            <li>- 2/3 full body shots</li>
                                                        </ul>
                                                        <li>• No accessories on face/head ideally</li>
                                                        <li>• No other people in images</li>
                                                        <li>• Different expressions, clothing, backgrounds with good lighting</li>
                                                        <li>• Images to be in 1:1 resolution (1048x1048 or higher)</li>
                                                        <li>• Use images of similar age group (ideally within past few months)</li>
                                                    </ul>
                                                    <p className="text-xs text-muted-foreground">12–16 images (JPEG only)</p>
                                                </div>

                                                <FormControl>
                                                    <div>
                                                        {/* Hidden input for real file selection */}
                                                        <input
                                                            ref={fileInputRef}
                                                            type="file"
                                                            accept=".jpeg,.jpg"
                                                            multiple
                                                            onChange={handleImageChange}
                                                            className="hidden"
                                                            disabled={isDisabled}
                                                        />

                                                        {/* Custom upload UI */}
                                                        <div className="grid grid-cols-2 sm:grid-cols-3 flex-wrap gap-5 my-4">

                                                            {/* Image previews */}
                                                            {previewImages.map((file, index) => (
                                                                <div
                                                                    key={index}
                                                                    className="w-full aspect-square relative group border rounded overflow-hidden"
                                                                >
                                                                    <Image
                                                                        src={URL.createObjectURL(file)}
                                                                        alt={`preview-${index}`}
                                                                        fill
                                                                        className="object-cover"
                                                                    />
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleDeleteImage(index)}
                                                                        className="size-6 absolute top-1 right-1 bg-black/70 text-white text-xs rounded-full px-2 py-0.5 opacity-0 group-hover:opacity-100 transition"
                                                                    >
                                                                        ✕
                                                                    </button>
                                                                </div>
                                                            ))}

                                                            {/* Upload button (show if less than 16 images) */}
                                                            {previewImages.length < 16 && (
                                                                <div
                                                                    onClick={() => !isDisabled && fileInputRef.current?.click()}
                                                                    className={`w-full aspect-square flex flex-col items-center justify-center cursor-pointer border border-dashed rounded-lg p-6 text-center ${isDisabled ? "bg-muted cursor-not-allowed opacity-60" : "hover:bg-muted/50"
                                                                        }`}
                                                                >
                                                                    <PlusIcon strokeWidth={0.6} className="w-8 h-8 text-muted-foreground mb-1" />
                                                                    <span className="text-sm text-muted-foreground">
                                                                        +{16 - previewImages.length} more
                                                                    </span>
                                                                </div>
                                                            )}

                                                        </div>

                                                    </div>
                                                </FormControl>

                                                <FormDescription>
                                                    Upload 12 to 16 JPEG images (face, half-body, full-body as per guide).
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <CommonButton
                                        actionText={'START TRAINING'}
                                        isLoading={isModelLoading}
                                        type="submit"
                                    />
                                </fieldset>
                            </form>
                        </Form>
                    </div>
                </SheetHeader>
            </SheetContent>
        </Sheet>
    );
}

export default ModelTrainingForm