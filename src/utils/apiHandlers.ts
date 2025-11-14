import axios, {
    AxiosInstance,
    AxiosRequestConfig,
    InternalAxiosRequestConfig,
    AxiosResponse,
  } from 'axios';
  
  const axiosInstance: AxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  // Update interceptor to use InternalAxiosRequestConfig and ensure headers are defined.
  axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
      const token = localStorage.getItem('authToken');
      // Ensure headers are always defined.
      config.headers = config.headers ?? {} as Record<string, string>;
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
  
  // Response interceptor remains unchanged.
  axiosInstance.interceptors.response.use(
    (response: AxiosResponse): AxiosResponse => response,
    (error) => {
      console.error('API error:', error);
      return Promise.reject(error?.response?.data || error);
    }
  );
  
  // Generic helper functions
  export const get = async <T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    const response: AxiosResponse<T> = await axiosInstance.get<T>(url, config);
    return response.data;
  };
  
  export const post = async <T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    const response: AxiosResponse<T> = await axiosInstance.post<T>(url, data, config);
    return response.data;
  };
  
  export const put = async <T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    const response: AxiosResponse<T> = await axiosInstance.put<T>(url, data, config);
    return response.data;
  };


export const patch = async <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await axiosInstance.patch<T>(url, data, config);
  return response.data;
};
  
  export const del = async <T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    const response: AxiosResponse<T> = await axiosInstance.delete<T>(url, config);
    return response.data;
  };
  
  export default axiosInstance;
  