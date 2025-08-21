import {
  ApksResponseType,
  ContentBlocksResponseType,
  SectionBlocksResponseType,
  SosialMediasResponseType,
  SupportedDevicesResponseType,
  TvChannelsResponseType,
} from "@/types/ResponseTypes";
import { httpService } from "./services/request";
import { API_ENDPOINTS } from "./services/endpoints";
import { REVALIDATE } from "./constant";

export const getSectionBlocks = async (params: {
  page: number;
  page_size: number;
}) => {
  return httpService.get<SectionBlocksResponseType>(
    API_ENDPOINTS.SECTION_BLOCKS,
    params,
    { next: { revalidate: REVALIDATE } }
  );
};

export const getContentBlocks = async (params: {
  page: number;
  page_size: number;
  section_block_id: number;
}) => {
  return httpService.get<ContentBlocksResponseType>(
    API_ENDPOINTS.CONTENT_BLOCKS,
    params,
    { next: { revalidate: REVALIDATE } }
  );
};

export const getTvChannels = async (params: {
  page: number;
  page_size: number;
}) => {
  return httpService.get<TvChannelsResponseType>(
    API_ENDPOINTS.TV_CHANELS,
    params,
    { next: { revalidate: REVALIDATE } }
  );
};

export const getSupportedDevices = async (params: {
  page: number;
  page_size: number;
}) => {
  return httpService.get<SupportedDevicesResponseType>(
    API_ENDPOINTS.SUPPORTED_DEVICES,
    params,
    { next: { revalidate: REVALIDATE } }
  );
};

export const getApks = async (params: { page: number; page_size: number }) => {
  return httpService.get<ApksResponseType>(API_ENDPOINTS.APK, params, {
    next: { revalidate: REVALIDATE },
  });
};

export const getSosialMedias = async (params: {
  page: number;
  page_size: number;
}) => {
  return httpService.get<SosialMediasResponseType>(
    API_ENDPOINTS.SOSIAL_MEDIAS,
    params,
    {
      next: { revalidate: REVALIDATE },
    }
  );
};
