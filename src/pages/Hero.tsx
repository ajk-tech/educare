import type React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  UserCheck,
  Award,
  ChevronRight,

  MapPin,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuthStore } from "../store/authStore";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  color,
}) => {
  return (
    <div className="bg-white shadow-lg p-6 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
      <div
        className={`${color} text-white p-4 rounded-xl shadow-lg inline-block mb-4`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-600">{description}</p>
      <div className="mt-4">
        <Link
          to="/learn-more"
          className="text-indigo-600 font-medium flex items-center gap-1 hover:gap-2 transition-all"
        >
          Learn more <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const {partOf} =  useAuthStore();
  const coursesRoute = partOf === 'educareguidance' ? '/guidance/courses' : '/academy/courses';

  return (
    <div className="font-sans bg-[#edf5ff] text-gray-800 min-h-screen">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-[#e6f0ff] via-[#edf5ff] to-[#f0f7ff] -z-10"></div>

      <Navbar />

      {/* Hero Section */}
      <div className="pt-28 pb-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <div className="inline-flex items-center px-3 py-1 bg-indigo-100 rounded-full text-indigo-700 text-sm font-medium mb-6">
                <MapPin className="w-4 h-4 mr-2" /> Guidance Educare
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-gray-900">
                <span className="text-indigo-600">Guidance educare </span>
                <br></br>
                Best Coaching near you{" "}
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Personalized coaching and expert guidance to help you excel in
                your academic journey. Join thousands of successful students who
                transformed their learning experience with us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg hover:shadow-indigo-500/30 flex items-center gap-2 group"
                >
                  Get Started{" "}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to={coursesRoute}
                  className="bg-white hover:bg-gray-100 text-indigo-600 border border-indigo-200 px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg"
                >
                  View Courses
                </Link>
              </div>
              <div className="mt-6 flex items-center">
                <div className="flex -space-x-4">
                  <img
                    src="/placeholder.svg?height=40&width=40"
                    alt="Student"
                    className="rounded-full border-2 border-white w-10 h-10"
                  />
                  <img
                    src="/placeholder.svg?height=40&width=40"
                    alt="Student"
                    className="rounded-full border-2 border-white w-10 h-10"
                  />
                  <img
                    src="/placeholder.svg?height=40&width=40"
                    alt="Student"
                    className="rounded-full border-2 border-white w-10 h-10"
                  />
                </div>
                <p className="ml-4 text-sm text-gray-600">
                  <span className="font-semibold text-indigo-600">500+</span>{" "}
                  students enrolled this month
                </p>
              </div>
            </div>
            <div className="md:w-1/2 md:pl-10">
              <div className="relative bg-white p-4 rounded-2xl shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://img.freepik.com/premium-vector/person-with-book-back-school-vector-illustration_779162-282.jpg"
                  alt="Students learning"
                  className="rounded-xl w-full h-auto"
                />
              </div>
            </div>
          </div>
          {/* Stats Section */}
          {/* <div className="mt-16 -mb-32 relative z-10">
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  {
                    label: "Success Rate",
                    value: "95%",
                    icon: <Award className="w-8 h-8" />,
                  },
                  {
                    label: "Expert Tutors",
                    value: "50+",
                    icon: <UserCheck className="w-8 h-8" />,
                  },
                  {
                    label: "Courses Offered",
                    value: "100+",
                    icon: <BookOpen className="w-8 h-8" />,
                  },
                  {
                    label: "Happy Students",
                    value: "10K+",
                    icon: <Users className="w-8 h-8" />,
                  },
                ].map((stat, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-indigo-100 text-indigo-600 rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                        {stat.icon}
                      </div>
                    </div>
                    <p className="text-4xl font-extrabold text-gray-800 group-hover:text-indigo-600 transition-colors">
                      {stat.value}
                    </p>
                    <p className="text-gray-600 mt-2 font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Features Section */}
      <div className="pt-40 pb-20 px-6 md:px-12 bg-[#e6f0ff]">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 bg-indigo-100 rounded-full text-indigo-700 text-sm font-medium mb-4">
              Our Approach
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Why Choose{" "}
              <span className="text-indigo-600">Guidance Educare?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine innovative teaching methods with personalized attention
              to ensure every student achieves their academic goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen size={32} />}
              title="Personalized Learning"
              description="Tailored study plans designed to meet your unique learning style and goals."
              color="bg-gradient-to-br from-blue-500 to-indigo-600"
            />
            <FeatureCard
              icon={<UserCheck size={32} />}
              title="Expert Instructors"
              description="Learn from seasoned educators with proven track records of student success."
              color="bg-gradient-to-br from-orange-500 to-amber-600"
            />
            <FeatureCard
              icon={<Award size={32} />}
              title="Guaranteed Results"
              description="Our structured approach ensures measurable improvement in your academic performance."
              color="bg-gradient-to-br from-emerald-500 to-teal-600"
            />
          </div>
        </div>
      </div>

      {/* Branch Information Section */}
      <div className="py-20 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-[#f0f7ff] to-[#e6f0ff] rounded-3xl p-10 md:p-16 shadow-xl relative overflow-hidden border border-blue-100">
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-blue-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
            <div className="absolute -left-10 -top-10 w-64 h-64 bg-indigo-200/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row gap-10">
                <div className="md:w-1/2">
                  <h2 className="text-3xl font-bold mb-6 text-gray-900">
                    Facilities we provide
                  </h2>
                  <ul className="space-y-4 text-gray-700">
                    {[
                      "State-of-the-art digital classrooms",
                      "Well-stocked library with study materials",
                      "Computer lab with high-speed internet",
                      "Dedicated doubt-clearing sessions",
                      "Regular mock tests and assessments",
                      "Comfortable study areas",
                    ].map((facility, i) => (
                      <li key={i} className="flex items-start">
                        <div className="bg-indigo-600 rounded-full p-1 mt-1 mr-3">
                          <ChevronRight className="w-4 h-4 text-white" />
                        </div>
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      to="/branch-tour"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg inline-block"
                    >
                      Schedule a Visit
                    </Link>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="bg-white p-6 rounded-xl shadow-xl h-full">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">
                      Contact Information
                    </h3>
                    <div className="space-y-4 text-gray-700">
                      <p className="flex items-start">
                        <MapPin className="w-5 h-5 text-indigo-600 mr-3 mt-1" />
                        <span>PHE Tiniali,Hengerabari Road,Ghy-36, Assam</span>
                      </p>
                      <p>
                        <span className="block text-gray-900 font-medium mb-1">
                          Operating Hours:
                        </span>
                        Monday to Saturday: 9:00 AM - 7:00 PM
                      </p>
                      <p>
                        <span className="block text-gray-900 font-medium mb-1">
                          Contact:
                        </span>
                        +91 60018 42706 | central@guidanceeducare.com
                      </p>
                      <div className="pt-4 border-t border-gray-200 mt-4">
                        <h4 className="font-medium mb-2">Branch Head</h4>
                        <div className="flex items-center">
                          <img
                            src="/placeholder.svg?height=60&width=60"
                            alt="Branch Head"
                            className="w-14 h-14 rounded-full border-2 border-indigo-200 mr-4"
                          />
                          <div>
                            <p className="font-bold text-gray-900">
                              Dr. Rajesh Kumar
                            </p>
                            <p className="text-sm text-gray-500">
                              Ph.D. in Education | 15+ years experience
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
