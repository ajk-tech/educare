import { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import PaymentButton from '../components/PaymentButton';
import { Loader } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnailUrl: string;
  partOf: 'educareguidance' | 'educareintegratedacademy';
  instructor?: {
    firstName: string;
    lastName: string;
  };
  user?: {
    firstName: string;
    lastName: string;
  };
  hasAccess?: boolean;
}

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const { accessToken } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  // Determine which courses to show based on the current route
  const isGuidancePage = location.pathname.includes('/guidance/courses');
  const partOf = isGuidancePage ? 'educareguidance' : 'educareintegratedacademy';

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true);
        console.log('Fetching courses for:', partOf);
        const response = await axios.get<{ courses: Course[] }>(`https://educare-production.up.railway.app/api/courses`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          params: {
            partOf,
            search: searchTerm || undefined,
          },
        });

        console.log('API Response:', response.data);
        setCourses(response.data.courses);
      } catch (err) {
        console.error('Error fetching courses:', err);
        setError('Failed to load courses. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchEnrollments = async () => {
      try {
        const response = await axios.get(`https://educare-production.up.railway.app/api/enrollments`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        
        // Extract course IDs from enrollments
        //@ts-ignore
        const enrolledCourseIds = response.data.map((course: any) => course.id);
        setEnrolledCourses(enrolledCourseIds);
      } catch (err) {
        console.error('Error fetching enrollments:', err);
      }
    };

    if (accessToken) {
      fetchCourses();
      fetchEnrollments();
    }
  }, [partOf, searchTerm, accessToken]);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInstructorName = (course: Course) => {
    if (course.instructor) {
      return `${course.instructor.firstName} ${course.instructor.lastName}`;
    }
    if (course.user) {
      return `${course.user.firstName} ${course.user.lastName}`;
    }
    return 'Unknown Instructor';
  };

  const handleCourseClick = (courseId: string) => {
    navigate(`/courses/${courseId}`);
  };

  const handlePaymentSuccess = () => {
    // Refresh the enrollments and courses
    window.location.reload();
  };

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen animate-spin"><Loader size={50} /></div>;
  }

  if (error) {
    return <div className="text-center text-red-600 py-10">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 mb-20">
      <h1 className="text-3xl font-bold mb-8">
        {isGuidancePage ? 'Guidance Courses' : 'Academy Courses'}
      </h1>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Course Cards */}
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-2">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
            >
              <div 
                className="cursor-pointer"
                onClick={() => handleCourseClick(course.id)}
              >
                <img
                  src={course.thumbnailUrl || '/default-course-image.jpg'}
                  alt={course.title}
                  className="w-full h-52 object-cover rounded-t-2xl"
                />
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h2 className="text-xl font-semibold text-gray-800">
                      {course.title}
                    </h2>
                    <span className="text-lg font-bold text-blue-600">
                      ₹{course.price}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Instructor: {getInstructorName(course)}
                  </p>
                  <p className="text-gray-600">{course.description}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <div className="flex justify-end">
                  {enrolledCourses.includes(course.id) ? (
                    <button
                      onClick={() => handleCourseClick(course.id)}
                      className="bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium shadow-sm transition duration-200"
                    >
                      View Course
                    </button>
                  ) : (
                    <div className="flex flex-col items-end">
                      <PaymentButton 
                        courseId={course.id} 
                        amount={course.price} 
                        title={course.title}
                        onSuccess={handlePaymentSuccess}
                      />
                      <button
                        onClick={() => handleCourseClick(course.id)}
                        className="mt-2 text-blue-600 hover:text-blue-800 text-sm"
                      >
                        View Details
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            {searchTerm 
              ? `No courses found for "${searchTerm}"` 
              : 'No courses available at the moment.'}
          </p>
        )}
      </div>
    </div>
  );
}
