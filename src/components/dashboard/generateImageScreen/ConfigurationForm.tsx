"use client";;
import React from 'react';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { Slider } from "@/components/ui/slider"
import { Textarea } from '../../ui/textarea'
import Link from 'next/link'
import { InfoIcon } from 'lucide-react';
import { useMedia } from '@/hooks/useMedia';
import { generatedImageStore } from '@/store/useStore';
import CommonButton from '@/components/common/CommonButton';

const ConfigurationForm: React.FC = () => {
    const {
        generateImageForm,
        onGenerateImageSubmit,
        trainedModels
    } = useMedia();

    console.log(trainedModels)

    const { generationLoading } = generatedImageStore((state) => state);

    return (
        <div className='grid-span-1'>
            {/* <legend className='px-2 font-semibold'>SETTINGS</legend> */}
            <div className='h-full space-y-4'>
                <TooltipProvider>
                    <Form {...generateImageForm}>
                        <form onSubmit={generateImageForm.handleSubmit(onGenerateImageSubmit as any)} className="space-y-4">
                            <FormField
                                control={generateImageForm.control as any}
                                name="model"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='flex items-center gap-2'>Model
                                            <Tooltip>
                                                <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                <TooltipContent>
                                                    <p>You can select any model from the dropdown menu.</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a model" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="black-forest-labs/flux-schnell">Flux Schnell</SelectItem>
                                                <SelectItem value="black-forest-labs/flux-dev">Flux Dev</SelectItem>
                                                {trainedModels?.length > 0  && trainedModels.map((model) => {
                                                        return model.trainingStatus === 'succeeded' &&  <SelectItem key={model._id} value={model.modelId}>{model.modelName}</SelectItem>
                                                })}
                                                
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>

                                )}
                            />
                            <div className='grid grid-cols-2 gap-4'>
                                <FormField
                                    control={generateImageForm.control as any}
                                    name="aspect_ratio"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='flex items-center gap-2'>Aspect Ratio
                                                <Tooltip>
                                                    <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Enter a detailed description of the image you want to generate.</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select aspect-ratio" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="1:1">1:1</SelectItem>
                                                    <SelectItem value="16:9">16:9</SelectItem>
                                                    <SelectItem value="9:16">9:16</SelectItem>
                                                    <SelectItem value="21:9">21:9</SelectItem>
                                                    <SelectItem value="9:21">9:21</SelectItem>
                                                    <SelectItem value="4:5">4:5</SelectItem>
                                                    <SelectItem value="5:4">5:4</SelectItem>
                                                    <SelectItem value="4:3">4:3</SelectItem>
                                                    <SelectItem value="3:4">3:4</SelectItem>
                                                    <SelectItem value="2:3">2:3</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={generateImageForm.control as any}
                                    name="num_outputs"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='flex items-center gap-2'>Number of outputs
                                                <Tooltip>
                                                    <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Specify the number of images you want to generate (1-4).</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </FormLabel>
                                            <Select onValueChange={value => field.onChange(+value)} defaultValue={String(field.value)}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select number of images" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="1">1</SelectItem>
                                                    <SelectItem value="2">2</SelectItem>
                                                    <SelectItem value="3">3</SelectItem>
                                                    <SelectItem value="4">4</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={generateImageForm.control as any}
                                name="guidance"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='flex items-center justify-between'>
                                            <div className='flex items-center gap-2'>Guidance
                                                <Tooltip>
                                                    <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Controls how closely the model follows your prompt. Higher values increase adherence but may reduce creativity.</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </div>
                                            <span>{field.value}</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Slider defaultValue={[field.value]} min={0} max={10} step={.01}
                                                onValueChange={value => field.onChange([value])}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={generateImageForm.control as any}
                                name="output_quality"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='flex items-center justify-between'>
                                            <div className='flex items-center gap-2'>Output Quality
                                                <Tooltip>
                                                    <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Adjust the quality of the generated image (1-100). Higher values mean better quality but larger file sizes.</p>
                                                    </TooltipContent>
                                                </Tooltip></div>
                                            <span>{field.value}</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Slider defaultValue={[field.value]} min={1} max={100} step={1}
                                                onValueChange={value => field.onChange([value])}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={generateImageForm.control as any}
                                name="num_inference_steps"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='flex items-center justify-between'>
                                            <div className='flex items-center gap-2'>Num Inference Steps
                                                <Tooltip>
                                                    <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>More steps usually lead to better image quality but take longer to generate (1-50).</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </div>
                                            <span>{field.value}</span>
                                        </FormLabel>
                                        <FormControl>
                                            <Slider defaultValue={[field.value]} min={1} max={
                                                generateImageForm.watch('model') === 'black-forest-labs/flux-schnell' ? 4 : 50
                                            } step={.5}
                                                onValueChange={value => field.onChange([value])}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={generateImageForm.control as any}
                                name="output_format"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='flex items-center gap-2'>Output Format
                                            <Tooltip>
                                                <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                <TooltipContent>
                                                    <p>Choose the file format for the generated image.</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={String(field.value)}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select image format" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="webp">WebP</SelectItem>
                                                <SelectItem value="png">PNG</SelectItem>
                                                <SelectItem value="jpg">JPG</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={generateImageForm.control as any}
                                name="prompt"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='flex items-center gap-2'>Prompt
                                            <Tooltip>
                                                <TooltipTrigger asChild><InfoIcon className='size-4' /></TooltipTrigger>
                                                <TooltipContent>
                                                    <p>Enter a detailed description of the image you want to generate.</p>
                                                </TooltipContent>
                                            </Tooltip>

                                        </FormLabel>
                                        <FormControl>
                                            <Textarea rows={6} placeholder="Describe here ..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className='pt-2'>
                                <CommonButton
                                    className='h-11'
                                    actionText={'GENERATE IMAGE'}
                                    isLoading={generationLoading}
                                    type="submit"
                                />
                            </div>

                        </form>
                    </Form>
                </TooltipProvider>

                <div className='rounded-xl border bg-muted w-full p-4'>
                    <p className='text-sm'>
                        For more information on how to use this tool, check out our
                        <Link
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className='text-primary underline ml-1'
                        >
                            Guide
                        </Link>.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default ConfigurationForm
