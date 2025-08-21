declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_API_URL: string;
      NEXT_PUBLIC_IMAGE_URL: string;
      IMAGE_PROTOCOL?: string;
      IMAGE_HOSTNAME?: string;
      IMAGE_PORT?: string;
      IMAGE_PATHNAME?: string;
    }
  }
}
