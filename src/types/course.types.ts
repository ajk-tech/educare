export interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  order: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  price: number;
  videos: Video[];
  partOf: 'educareguidance' | 'educareintegratedacademy';
  createdAt: Date;
  updatedAt: Date;
}