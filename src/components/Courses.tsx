import { useState } from "react";
import Navbar from "../components/Navbar";

export function Courses() {
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const courses = [
    {
      id: "1",
      title: "Complete Web Development Bootcamp",
      instructor: "John Doe",
      duration: "12 weeks",
      price: "₹4999",
      description:
        "Learn web development from scratch. Master HTML, CSS, JavaScript, React, and more.",
      thumbnail:
        "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg",
    },
    {
      id: "2",
      title: "Data Science Fundamentals",
      instructor: "Jane Smith",
      duration: "10 weeks",
      price: "₹5999",
      description:
        "Master data analysis, machine learning, and statistical modeling with Python.",
      thumbnail:
        "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg",
    },
    {
      id: "3",
      title: "Mobile App Development with React Native",
      instructor: "Mike Johnson",
      duration: "8 weeks",
      price: "₹6999",
      description:
        "Build cross-platform mobile apps using React Native and JavaScript.",
      thumbnail:
        "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg",
    },
    {
      id: "4",
      title: "UI/UX Design Masterclass",
      instructor: "Sarah Wilson",
      duration: "6 weeks",
      price: "₹3999",
      description:
        "Learn modern UI/UX design principles and tools like Figma and Adobe XD.",
      thumbnail:
        "https://blogcdn.aakash.ac.in/wordpress_media/2022/04/Blog-Image-30.jpg",
    },
  ];

  const handleEnroll = (courseId: string) => {
    setEnrolledCourses([...enrolledCourses, courseId]);
  };

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="font-sans bg-[#edf5ff] text-gray-800 min-h-screen">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-[#e6f0ff] via-[#edf5ff] to-[#f0f7ff] -z-10"></div>
      <Navbar />
      <br></br>
      <br></br>
      <div className="mt-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6 text-center">
          🎓 Explore Our Courses
        </h1>
      </div>

      {/* Search Bar */}
      <div className="mb-10 flex justify-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search courses..."
          className="w-full max-w-md px-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm text-sm"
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
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-52 object-cover rounded-t-2xl"
              />
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {course.title}
                  </h2>
                  <span className="text-lg font-bold text-blue-600">
                    {course.price}
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  Instructor: {course.instructor}
                </p>
                <p className="text-sm text-gray-500">
                  Duration: {course.duration}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {course.description}
                </p>

                <div className="flex justify-between items-center pt-4">
                  <div className="flex items-center text-sm text-gray-500 space-x-2">
                    <div className="flex items-center">
                      <svg
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="ml-1">4.5</span>
                    </div>
                    <span>•</span>
                    <span>1.2k students</span>
                  </div>
                  <button
                    onClick={() => handleEnroll(course.id)}
                    disabled={enrolledCourses.includes(course.id)}
                    className={`px-5 py-2 rounded-full text-sm font-medium shadow-sm transition duration-200 ${
                      enrolledCourses.includes(course.id)
                        ? "bg-green-500 text-white cursor-not-allowed"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {enrolledCourses.includes(course.id)
                      ? "Enrolled ✓"
                      : "Enroll Now"}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No courses found for "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  );
}
