import  { useState } from 'react';

export function Courses() {
    const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

    const courses = [
        {
            id: "1",
            title: "Complete Web Development Bootcamp",
            instructor: "John Doe",
            duration: "12 weeks",
            price: "₹4999",
            description: "Learn web development from scratch. Master HTML, CSS, JavaScript, React, and more.",
            thumbnail: "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg"
        },
        {
            id: "2",
            title: "Data Science Fundamentals",
            instructor: "Jane Smith",
            duration: "10 weeks",
            price: "₹5999",
            description: "Master data analysis, machine learning, and statistical modeling with Python.",
            thumbnail: "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg"
        },
        {
            id: "3",
            title: "Mobile App Development with React Native",
            instructor: "Mike Johnson",
            duration: "8 weeks",
            price: "₹6999",
            description: "Build cross-platform mobile apps using React Native and JavaScript.",
            thumbnail: "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg"
        },
        {
            id: "4",
            title: "UI/UX Design Masterclass",
            instructor: "Sarah Wilson",
            duration: "6 weeks",
            price: "₹3999",
            description: "Learn modern UI/UX design principles and tools like Figma and Adobe XD.",
            thumbnail: "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg"
        }
    ];

    const handleEnroll = (courseId: string) => {
        setEnrolledCourses([...enrolledCourses, courseId]);
        // Add your enrollment logic here
    };

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Available Courses</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {courses.map((course) => (
                        <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                            <div className="relative">
                                <img 
                                    src={course.thumbnail} 
                                    alt={course.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                            </div>
                            
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h2 className="text-xl font-bold text-gray-900">{course.title}</h2>
                                    <p className="text-xl font-bold text-blue-600">{course.price}</p>
                                </div>
                                
                                <div className="mb-4">
                                    <p className="text-gray-600">Instructor: {course.instructor}</p>
                                    <p className="text-gray-600">Duration: {course.duration}</p>
                                </div>
                                
                                <p className="text-gray-600 mb-6">{course.description}</p>
                                
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <div className="flex items-center">
                                            <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            <span className="ml-1 text-gray-600">4.5</span>
                                        </div>
                                        <span className="text-gray-600">•</span>
                                        <span className="text-gray-600">1.2k students</span>
                                    </div>
                                    
                                    <button
                                        onClick={() => handleEnroll(course.id)}
                                        disabled={enrolledCourses.includes(course.id)}
                                        className={`px-6 py-2 rounded-full text-sm font-semibold ${
                                            enrolledCourses.includes(course.id)
                                            ? 'bg-green-500 text-white cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200'
                                        }`}
                                    >
                                        {enrolledCourses.includes(course.id) ? 'Enrolled ✓' : 'Enroll Now'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}