import { z } from "zod";


// const passwordRegex = new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$');
const passwordRegex = /^[A-Za-z\d]{8,}$/;


export const registerFormSchema = z.object({
    fullName: z.string().min(3, {
        message: "Full name must be at least 3 characters long",
    }),
    email: z.string().email({
        message: "Please enter a valid email address",
    }),
    password: z.string({
        required_error: "Password is required!",
    }).min(8, {
        message: "Password must be at least 8 characters long",
    }).regex(passwordRegex, {
        message: "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    }),
    conFirmPassword: z.string({
        required_error: "Confirm Password is required!",
    })
}).refine((data) => data.password === data.conFirmPassword, {
    message: "Passwords don't match!",
    path: ["conFirmPassword"]
});


export const loginFormSchema = z.object({
    email: z.string().email({
        message: "Please enter a valid email address",
    }),
    password: z.string().min(8, {
        message: "Password must be at least 8 characters long",
    })
})


export const profileUpdateSchema = z.object({
    fullName: z.string().min(3, {
      message: "Full name must be at least 3 characters long",
    }),
    email: z.string(),
    avatar: z.any().refine((file) => file instanceof File || typeof file === "string", {
      message: "Avatar is required",
    }),
  })

export const generateImageFromSchema = z.object({
    model: z.string({
        required_error: 'Please choose a model'
    }),
    prompt: z.string().min(3, {
        message: "Prompt must be at least 10 characters long",
    }),
    guidance: z.number({
        required_error: 'Guidance is required'
    }),
    num_outputs: z.number().min(1, { message: 'Number of output should be at least 1' }).
        max(4, { message: 'Number of output must be less than or equal to 4' }),
    aspect_ratio: z.string({
        required_error: 'Please choose aspect ratio'
    }),
    output_format: z.string({
        required_error: 'Please choose output format'
    }),
    output_quality: z.number().min(1, { message: 'Output quality should be at least 1' }).
        max(100, { message: 'Output quality must be less than or equal to 100' }),
    num_inference_steps: z.number().min(1, { message: 'Number of inference steps should be at least 1' }).
        max(50, { message: 'Number of inference steps must be less than or equal to 50' }),
})


const ACCEPTED_ZIP_FILES = ["application/x-zip-compressed", "application/zip"];
const MAX_FILE_SIZE = 45 * 1024 * 1024; // 45 MB

export const modelFormSchema = z.object({
    modelName: z.string().min(1, "Model name is required"),
    gender: z.enum(["man", "women"]),
    files: z
      .custom<FileList>((val) => val instanceof FileList, {
        message: "Invalid file input",
      })
      .refine(
        (files) => files.length >= 12 && files.length <= 16,
        { message: "Please upload between 12 to 16 JPEG images" }
      )
      .refine(
        (files) => Array.from(files).every((file) => file.type === "image/jpeg"),
        { message: "Only JPEG images are allowed" }
      ),
  });
  