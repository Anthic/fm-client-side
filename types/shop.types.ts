

export type SubdivisionType = 'WORKSHOP_AND_SEMINARS' | 'LIVE_EVENTS';

export type MediaType = 'VIDEO' | 'AUDIO' | 'SESSION';


export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export interface ICategory {
  id: string;
  name: string;
  slug: string;
  subdivision: SubdivisionType;
  subtitle: string | null;
  description: string;
  imageUrl: string | null;
  displayOrder: number;
  itemCount?: number;
  items?: ICatalogItem[];
  createdAt: string;
  updatedAt: string;
}


export interface ICatalogItem {
  id: string;
  categoryId: string;
  category?: ICategory;
  title: string;
  slug: string;
  mediaType: MediaType;
  subtitle: string | null;
  description: string | null;
  imageUrl: string | null;
  price: number | null;
  buyUrl: string | null;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}
