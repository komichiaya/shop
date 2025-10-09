import axios, { type AxiosRequestConfig, type AxiosResponse, type AxiosError } from "axios";

// 定义后端返回数据的通用格式
interface ResponseData<T = unknown> {
  code: number;
  message: string;
  data: T;
}

// 创建实例
const instance = axios.create({
  baseURL: "/server/api",
  timeout: 20000,
});

// 请求拦截器
instance.interceptors.request.use((config: AxiosRequestConfig) => {
  // 可在此添加token等逻辑
  return config;
});

// 响应拦截器
instance.interceptors.response.use(
  (res: AxiosResponse<ResponseData>) => {
    // 统一处理响应状态
    if ([200,201].includes(res.status) && res.data.code === 200) {
      return Promise.resolve(res.data);
    }
    return Promise.reject(res.data);
  },
  (err: AxiosError) => {
    // 统一处理网络错误
    console.error('请求错误:', err.message);
    return Promise.reject(err);
  }
);

/* 导出请求方法 */
export const http = {
  get<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ResponseData<T>> {
    return instance.get(url, config);
  },

  post<T = unknown>(
    url: string,
    data?: object,
    config?: AxiosRequestConfig
  ): Promise<ResponseData<T>> {
    return instance.post(url, data, config);
  },
  put<T = unknown>(
    url: string,
    data?: object,
    config?: AxiosRequestConfig
  ): Promise<ResponseData<T>> {
    return instance.put(url, data, config);
  },
  patch<T = unknown>(
    url: string,
    data?: object,
    config?: AxiosRequestConfig
  ): Promise<ResponseData<T>> {
    return instance.patch(url, data, config);
  },
  delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ResponseData<T>> {
    return instance.delete(url, config);
  },
};

export default instance;