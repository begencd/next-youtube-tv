import { getQueryURL } from "../helper";
import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

interface RequestOptions {
  headers?: HeadersInit;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
  onProgress?: (progress: number) => void;
  lang?: string;
}

class HttpService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = BASE_URL;
    if (!this.baseUrl) {
      throw new Error("NEXT_PUBLIC_API_URL is not defined");
    }
  }

  private async getDefaultHeaders(): Promise<HeadersInit> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    const cookieStore = await cookies();
    const locale = cookieStore.get("NEXT_LOCALE")?.value;
    if (locale) {
      headers["Accept-Language"] = locale;
    }

    return headers;
  }

  private handleError(method: string, endpoint: string, error: unknown): void {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`${method} ${endpoint} failed: ${message}`);
    // Hata fırlatma kaldırıldı, sadece konsola yazdırılıyor
  }

  async get<T>(
    endpoint: string,
    params: Record<string, any> = {},
    options: RequestOptions = {}
  ): Promise<T | undefined> {
    try {
      const queryParams = { ...params };
      if (options.lang) {
        queryParams.lang = options.lang;
      }
      const url = getQueryURL(`${this.baseUrl}${endpoint}`, queryParams);
      const headers = {
        ...(await this.getDefaultHeaders()),
        ...options.headers,
      };

      const response = await fetch(url, {
        method: "GET",
        headers,
        cache: options.cache ?? "default",
        next: options.next,
      });

      console.log("---------------------------------------------");
      console.log("URL:", url);
      console.log("---------------------------------------------");

      if (!response.ok) {
        throw new Error(`Status: ${response.status}`);
      }

      if (options.onProgress && response.body) {
        const contentLength = response.headers.get("content-length");
        const totalLength = contentLength ? parseInt(contentLength, 10) : null;
        let loadedLength = 0;

        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          chunks.push(value);
          loadedLength += value.length;

          if (totalLength) {
            options.onProgress((loadedLength / totalLength) * 100);
          }
        }

        const combinedChunks = new Uint8Array(loadedLength);
        let position = 0;
        for (const chunk of chunks) {
          combinedChunks.set(chunk, position);
          position += chunk.length;
        }

        const decodedResponse = new TextDecoder().decode(combinedChunks);
        return JSON.parse(decodedResponse) as T;
      }

      return response.json() as Promise<T>;
    } catch (error) {
      this.handleError("GET", endpoint, error);
      return undefined; // Hata durumunda undefined dön
    }
  }

  async post<T>(
    endpoint: string,
    data: Record<string, any> = {},
    options: RequestOptions & { skipBody?: boolean } = {}
  ): Promise<T | undefined> {
    try {
      const queryParams = options.lang ? { lang: options.lang } : {};
      const url = getQueryURL(`${this.baseUrl}${endpoint}`, queryParams);
      const headers = {
        ...(await this.getDefaultHeaders()),
        ...options.headers,
      };

      const config: RequestInit = {
        method: "POST",
        headers,
        cache: options.cache ?? "no-store",
        next: options.next,
      };

      if (!options.skipBody) {
        config.body = JSON.stringify(data);
      }

      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`Status: ${response.status}`);
      }

      return response.json() as Promise<T>;
    } catch (error) {
      this.handleError("POST", endpoint, error);
      return undefined; // Hata durumunda undefined dön
    }
  }

  async put<T>(
    endpoint: string,
    data: Record<string, any> = {},
    options: RequestOptions = {}
  ): Promise<T | undefined> {
    try {
      const queryParams = options.lang ? { lang: options.lang } : {};
      const url = getQueryURL(`${this.baseUrl}${endpoint}`, queryParams);
      const headers = {
        ...(await this.getDefaultHeaders()),
        ...options.headers,
      };

      const response = await fetch(url, {
        method: "PUT",
        headers,
        body: JSON.stringify(data),
        cache: options.cache ?? "no-store",
        next: options.next,
      });

      if (!response.ok) {
        throw new Error(`Status: ${response.status}`);
      }

      return response.json() as Promise<T>;
    } catch (error) {
      this.handleError("PUT", endpoint, error);
      return undefined; // Hata durumunda undefined dön
    }
  }

  async delete<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T | undefined> {
    try {
      const queryParams = options.lang ? { lang: options.lang } : {};
      const url = getQueryURL(`${this.baseUrl}${endpoint}`, queryParams);
      const headers = {
        ...(await this.getDefaultHeaders()),
        ...options.headers,
      };

      const response = await fetch(url, {
        method: "DELETE",
        headers,
        cache: options.cache ?? "no-store",
        next: options.next,
      });

      if (!response.ok) {
        throw new Error(`Status: ${response.status}`);
      }

      return response.json() as Promise<T>;
    } catch (error) {
      this.handleError("DELETE", endpoint, error);
      return undefined; // Hata durumunda undefined dön
    }
  }
}

export const httpService = new HttpService();
