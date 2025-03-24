import React from 'react';

import { Link } from 'react-router-dom';
import { BookOpen, UserCheck, Award } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md transition-transform duration-300 hover:transform hover:scale-105">
      <div className="text-indigo-600 mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <div className="font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center fixed w-full z-10">
        <div className="flex items-center">
          <span className="text-xl font-bold">
            <span className="text-indigo-600">Edu</span>Care
          </span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#" className="text-gray-700 hover:text-indigo-600">Home</a>
          <Link to="/courses" className="text-gray-700 hover:text-indigo-600">Courses</Link>
          <a href="#" className="text-gray-700 hover:text-indigo-600">About</a>
          <a href="#" className="text-gray-700 hover:text-indigo-600">Testimonials</a>
          <a href="#" className="text-gray-700 hover:text-indigo-600">Contact</a>
        </div>
        <div>

          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors cursor-pointer"> 
            <Link to="/login">
            Enroll Now
            </Link>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-24 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 mb-4">
                Unlock Your <span className="text-indigo-600">Academic Potential</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Personalized coaching and expert guidance to help you excel in your academic journey. Join thousands of successful students who transformed their learning experience with us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-md font-medium flex items-center justify-center hover:bg-indigo-700 transition-colors">
                  <Link to="/signup">
                  Get Started 
                  </Link>
                </button>
                <button className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-md font-medium hover:bg-indigo-50 transition-colors">
                 

                  <Link to="/courses">
                  View Courses
                  </Link>
                </button>
              </div>
              <div className="mt-4 flex items-center">
                <div className="flex -space-x-4">
                  <img src="https://img.favpng.com/12/22/4/computer-icons-avatar-user-profile-png-favpng-3p1iZVKa5YWcfPt11TumPDH30.jpg" alt="Student" className="rounded-full border-2 border-white w-10 h-10" />
                  <img src="https://img.favpng.com/12/22/4/computer-icons-avatar-user-profile-png-favpng-3p1iZVKa5YWcfPt11TumPDH30.jpg" alt="Student" className="rounded-full border-2 border-white w-10 h-10" />
                  <img src="https://img.favpng.com/12/22/4/computer-icons-avatar-user-profile-png-favpng-3p1iZVKa5YWcfPt11TumPDH30.jpg" alt="Student" className="rounded-full border-2 border-white w-10 h-10" />
                </div>
                <p className="ml-4 text-sm text-gray-600">
                  <span className="font-semibold text-indigo-600">500+</span> students enrolled this month
                </p>
              </div>
            </div>
            <div className="md:w-1/2 md:pl-10">
              <img 
                src="https://img.freepik.com/premium-vector/person-with-book-back-school-vector-illustration_779162-282.jpg" 
                alt="Students learning" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-indigo-600 font-bold text-3xl">95%</p>
              <p className="text-gray-600">Success Rate</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-indigo-600 font-bold text-3xl">50+</p>
              <p className="text-gray-600">Expert Tutors</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-indigo-600 font-bold text-3xl">100+</p>
              <p className="text-gray-600">Courses Offered</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-indigo-600 font-bold text-3xl">10k+</p>
              <p className="text-gray-600">Happy Students</p>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-10">Why Choose Educare?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<BookOpen size={32} />}
                title="Personalized Learning"
                description="Tailored study plans designed to meet your unique learning style and goals."
              />
              <FeatureCard 
                icon={<UserCheck size={32} />}
                title="Expert Instructors"
                description="Learn from seasoned educators with proven track records of student success."
              />
              <FeatureCard 
                icon={<Award size={32} />}
                title="Guaranteed Results"
                description="Our structured approach ensures measurable improvement in your academic performance."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;