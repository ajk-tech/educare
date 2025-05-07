import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import PaymentButton from '../components/PaymentButton';
import { Loader } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string | null;
  order: number;
}

interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnailUrl: string;
  video: Video[]; // Changed from 'videos' to 'video'
  user: {
    firstName: string;
    lastName: string;
  };
}

export default function CourseDetails() {
  const { courseId } = useParams();
  const { accessToken } = useAuthStore();
  const navigate = useNavigate(); // Make sure this is at the top
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(`https://educare-production.up.railway.app/api/courses/${courseId}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        
        setCourse({
          //@ts-ignore
          id: response.data.id ,
           //@ts-ignore
          title: response.data.title,
           //@ts-ignore
          description: response.data.description,
           //@ts-ignore
          price: response.data.price,
           //@ts-ignore
          thumbnailUrl: response.data.thumbnailUrl,
           //@ts-ignore
          user: response.data.user,
           //@ts-ignore
          video: response.data.video || []
        });
         //@ts-ignore
        setHasAccess(response.data.hasAccess);
        
        // Set the first video as selected if there are videos
         //@ts-ignore
        if (response.data.video?.length > 0) {
           //@ts-ignore
          setSelectedVideo(response.data.video[0]);
        }
        
        setLoading(false);
      } catch (err) {
        setError('Failed to load course details');
        setLoading(false);
      }
    };

    if (courseId && accessToken) {
      fetchCourse();
    }
  }, [courseId, accessToken]);

  if (loading) return <div className="flex justify-center items-center min-h-screen animate-spin" ><Loader size={50} /></div>;
  if (error) return <div className="text-center py-10 text-red-600">{error}</div>;
  if (!course) return <div className="text-center py-10">Course not found</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button and Header Section */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:text-blue-800 flex items-center mb-4 font-medium"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 mr-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M10 19l-7-7m0 0l7-7m-7 7h18" 
              />
            </svg>
            Back
          </button>

          {/* Course Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="flex items-center text-sm text-gray-500">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                />
              </svg>
              Instructor: {course.user.firstName} {course.user.lastName}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player Section */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden">
            {selectedVideo ? (
              <>
                <div className="bg-black">
                  {hasAccess ? (
                    <video
                      className="w-full aspect-video"
                      src={selectedVideo.videoUrl}
                      controls
                      poster={selectedVideo.thumbnailUrl || undefined}
                    />
                  ) : (
                    <div className="w-full aspect-video bg-gray-800 flex flex-col items-center justify-center text-white p-6">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <h3 className="text-xl font-bold mb-2">Content Locked</h3>
                      <p className="text-center mb-4">Purchase this course to access all video content</p>
                      <PaymentButton 
                        courseId={course!.id} 
                        amount={course!.price} 
                        title={course!.title}
                        onSuccess={() => {
                          // Refresh the page to update access status
                          window.location.reload();
                        }}
                      />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{selectedVideo.title}</h3>
                  <p className="text-gray-600">{selectedVideo.description}</p>
                </div>
              </>
            ) : (
              <div className="aspect-video bg-gray-100 flex items-center justify-center">
                <p className="text-gray-500">No videos available</p>
              </div>
            )}
          </div>

          {/* Video List Section */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Course Content</h2>
            </div>
            <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
              {course.video?.map((video) => (
                <button
                  key={video.id}
                  onClick={() => setSelectedVideo(video)}
                  className={`w-full p-4 text-left hover:bg-gray-50 transition duration-150 ${
                    selectedVideo?.id === video.id ? 'bg-gray-50' : ''
                  }`}
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 mr-4 relative">
                      {video.thumbnailUrl ? (
                        <img
                          src={video.thumbnailUrl}
                          alt=""
                          className="w-20 h-12 object-cover rounded"
                        />
                      ) : (
                        <div className="w-20 h-12 bg-gray-200 rounded" />
                      )}
                      {!hasAccess && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{video.title}</h3>
                      <p className="text-sm text-gray-500 truncate">{video.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            
            {/* Purchase button for users without access */}
            {!hasAccess && course && (
              <div className="p-4 border-t border-gray-200">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Get Full Access</h3>
                  <p className="text-blue-700 text-sm mb-3">
                    Purchase this course to unlock all videos and content.
                  </p>
                  <PaymentButton 
                    courseId={course.id} 
                    amount={course.price} 
                    title={course.title}
                    onSuccess={() => {
                      window.location.reload();
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
