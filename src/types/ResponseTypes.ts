export type SectionBlocksResponseType = {
  count: number;
  next: string | null;
  previous: string | null;
  results: SectionBlockType[];
};

export type SectionBlockType = {
  id: number | null;
  order: number | null;
  section_name: string | null;
  headline: string | null;
  body: string | null;
  cta_text: string | null;
  cta_link: string | null;
  background_image: string | null;
};

export type ContentBlocksResponseType = {
  count: number | null;
  next: string | null;
  previous: null;
  results: ContentBlockType[];
};

export type ContentBlockType = {
  id: number | null;
  type: string | null;
  section_block: {
    id: number | null;
    type: string | null;
    order: number | null;
    section_name: string | null;
    headline: string | null;
  } | null;
  order: number | null;
  headline: string | null;
  icon_light: string | null;
  icon_dark: string | null;
  body: string | null;
  video: string | null;
  image: string | null;
  cta_text: string | null;
  cta_link: string | null;
};

export type TvChannelsResponseType = {
  count: 1;
  next: null;
  previous: null;
  results: TvChannelType[];
};

export type TvChannelType = {
  id: number | null;
  order: number | null;
  logo_light: string | null;
  logo_dark: string | null;
  original_name: string | null;
  name: string | null;
};

export type SupportedDevicesResponseType = {
  count: null | number;
  next: string | null;
  previous: string | null;
  results: SupportedDevicesType[];
};

export type SupportedDevicesType = {
  id: number;
  name: string;
  logo_light: string;
  logo_dark: string;
};

export type ApksResponseType = {
  count: number;
  next: string | null;
  previous: string | null;
  results: ApkType[];
};

export type ApkType = {
  id: number;
  file: string;
  version: string;
};

export type SuccessResponse = {
  cardnumber: string;
  start: string;
  end: string;
  packet: string;
  price: string;
  period: number;
  prodleniye: number;
};

export type SosialMediasResponseType = {
  count: number;
  next: string | null;
  previous: string | null;
  results: SosialMediaType[];
};

export type SosialMediaType = {
  id: number;
  social_media: {
    name: string;
    logo_light: string;
    logo_dark: string;
  };
  account_name: string;
  link: string;
};
