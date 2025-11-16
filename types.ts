
export interface User {
  email: string;
  plan: 'free' | 'premium';
}

export interface ImageFile {
  id: string;
  name: string;
  size: number; // in bytes
  url: string; // data URL for preview
  thumbUrl: string; // data URL for thumbnail
  uploadedAt: string;
}
