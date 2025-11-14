export interface IAlbum {
    _id: string;
    title: string;
    userId: string;
    createdAt: string;  
    updatedAt: string;    
    __v: number;
  }


  export interface IImage {
    _id: string;
    url: string;
    isFavorite: boolean;
    userId: string;
    albums: IAlbum[]; 
    metadata: {
      model?: string;
      prompt?: string;
      go_fast?: boolean;
      guidance?: number;
      megapixels?: string;
      num_outputs?: number;
      aspect_ratio?: string;
      output_format?: string;
      output_quality?: number;
      prompt_strength?: number;
      num_inference_steps?: number;
    };
    createdAt: string;
    updatedAt: string;
  }

  export interface IUser {
    _id: string;
    email: string;
    fullName: string;
    avatar?: string;
  
    password: string;
    refreshToken?: string;
  
    credits: number;
    superCredits: number;
  
    isVerified: boolean;
    verificationToken?: string;
    verificationTokenExpiry?: Date;
    resetPasswordToken?: string;
    resetPasswordTokenExpiry?: Date;
    isActive: boolean;
  
    createdAt: Date;
    updatedAt: Date;
  
    // Virtual fields
    generatedPhotos?: IImage[];
  }

  export interface ITrainedModel {
    _id: string;
    modelName: string;
    gender: string;
    modelId: string;
    trainingId: string;
    triggerWord: string;
    destination: string;
    trainingStatus: 'succeeded' | 'in_progress' | 'failed' | 'canceled';
    trainingTime?: number;
    trainingSteps: number;
    thumbnail?: string;
    description?: string;
    trainedWith?: string;
    version?: string;
    userId: string;
    tags: string[];
    createdAt: string;
    updatedAt: string;
  }

export interface IDashboardDetails {
  totalImages: number,
  totalModels: number,
  last15Images: IImage[]
}
  
  



  
  