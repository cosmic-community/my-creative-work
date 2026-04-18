export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface ImageFile {
  url: string;
  imgix_url: string;
}

export interface GalleryItem {
  image: ImageFile;
  caption?: string;
}

export interface SocialLinks {
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  github?: string;
  dribbble?: string;
  behance?: string;
  [key: string]: string | undefined;
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    project_title?: string;
    short_description?: string;
    full_description?: string;
    featured_image?: ImageFile;
    gallery?: GalleryItem[];
    project_url?: string;
    category?: string;
    completion_date?: string;
  };
}

export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    full_name?: string;
    headline?: string;
    bio?: string;
    profile_photo?: ImageFile;
    skills?: string[] | string;
    resume?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Contact extends CosmicObject {
  type: 'contact';
  metadata: {
    email?: string;
    phone?: string;
    location?: string;
    social_links?: SocialLinks;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}