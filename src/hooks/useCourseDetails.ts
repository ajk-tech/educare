// import { useQuery } from '@tanstack/react-query';
// import axios from 'axios';
// import { useAuthStore } from '../store/authStore';

// interface Video {
//   id: string;
//   title: string;
//   description: string;
//   videoUrl: string;
//   thumbnailUrl: string | null;
//   order: number;
// }

// interface Course {
//   id: string;
//   title: string;
//   description: string;
//   price: number;
//   thumbnailUrl: string;
//   video: Video[];
//   user: {
//     firstName: string;
//     lastName: string;
//   };
// }

// export const useCourseDetails = (courseId: string | undefined) => {
//   const { accessToken } = useAuthStore();
//   const API_URL = 'http://localhost:3000/api';

//   return useQuery({
//     queryKey: ['course', courseId],
//     queryFn: async (): Promise<Course> => {
//       if (!courseId) throw new Error('Course ID is required');
      
//       const response = await axios.get(`${API_URL}/courses/${courseId}`, {
//         headers: { Authorization: `Bearer ${accessToken}` },
//       });

//       return {
//         id: response.data.id,
//         title: response.data.title,
//         description: response.data.description,
//         price: response.data.price,
//         thumbnailUrl: response.data.thumbnailUrl,
//         user: response.data.user,
//         video: response.data.video || []
//       };
//     },
//     enabled: !!courseId && !!accessToken,
//   });
// };