import type React from "react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
// import React from "react";
import { Button } from "../components/moving-borders";
import {
  BookOpen,
  UserCheck,
  Award,
  ChevronRight,
  GraduationCap,
  Users,
  MapPin,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";
import {
  TextRevealCard,
  TextRevealCardDescription,
  TextRevealCardTitle,
} from "../components/text-reveal";
import { useNavigate } from "react-router-dom";

const EducareAcademy: React.FC = () => {
  const { partOf, accessToken } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="font-sans bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800 min-h-screen">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-indigo-600 via-indigo-500 to-blue-500 -z-10"></div>

      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-20 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="inline-block px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
                Transforming Education Since 2010
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-black">
                A Premier Institute{" "}
                <span className="text-blue-600 font-extrabold">Guidance </span>
                <span className="text-blue-400 font-sans">
                  educare & integrated academy
                </span>
              </h1>
              <p className="text-lg text-black/90 max-w-xl mb-8">
                Welcome to the #1 coaching hub in Guwahati – where we empower
                students from 5th to 12th grade with top-tier education and a
                passion for success!
              </p>

              <div className="flex gap-4 flex-wrap">
                <Button
                  onClick={() => navigate("/login")}
                  borderRadius="1.75rem"
                  className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800"
                >
                  Get Started{" "}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                {partOf === "educareguidance" ? (
                  <Link
                    to="guidance/courses"
                    className="bg-white hover:bg-gray-100 text-indigo-600 px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg"
                  >
                    Explore Courses
                  </Link>
                ) : (
                  <Link
                    to="academy/courses"
                    className="bg-white hover:bg-gray-100 text-indigo-600 px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg"
                  >
                    Explore Courses
                  </Link>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="relative bg-white p-4 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://img.freepik.com/premium-vector/person-with-book-back-school-vector-illustration_779162-282.jpg"
                  alt="Guidance Educare Hero"
                  className="rounded-xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 -mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                {
                  label: "Success Rate",
                  value: "95%",
                  icon: <Award className="w-8 h-8" />,
                },
                {
                  label: "Expert Mentors",
                  value: "20+",
                  icon: <UserCheck className="w-8 h-8" />,
                },
                {
                  label: "Courses",
                  value: "100+",
                  icon: <BookOpen className="w-8 h-8" />,
                },
                {
                  label: "Happy Students",
                  value: "1K+",
                  icon: <Users className="w-8 h-8" />,
                },
              ].map((stat, i) => (
                <div key={i} className="group">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-indigo-50 text-indigo-600 rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      {stat.icon}
                    </div>
                  </div>
                  <p className="text-4xl font-extrabold text-indigo-600 group-hover:text-indigo-700 transition-colors">
                    {stat.value}
                  </p>
                  <p className="text-slate-600 mt-2 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center bg-gradient-to-b from-blue-200 to-slate-80 h-[40rem] rounded-2xl w-full">
            <TextRevealCard
              text="You bring the ambition"
              revealText="We bring the transition "
            >
              <TextRevealCardTitle>Why Choose Guidance??</TextRevealCardTitle>
              <TextRevealCardDescription>
                Hover below to see our secret
              </TextRevealCardDescription>
            </TextRevealCard>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <BookOpen size={32} />,
                title: "Personalized Learning",
                desc: "Adaptive study plans tailored to individual strengths and learning styles for maximum effectiveness.",
                color: "bg-gradient-to-br from-blue-50 to-indigo-100",
                iconBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
              },
              {
                icon: <UserCheck size={32} />,
                title: "Expert Instructors",
                desc: "Learn from top-tier educators with proven track records who are committed to your academic growth.",
                color: "bg-gradient-to-br from-orange-50 to-amber-100",
                iconBg: "bg-gradient-to-br from-orange-500 to-amber-600",
              },
              {
                icon: <GraduationCap size={32} />,
                title: "Guaranteed Results",
                desc: "Our proven strategies and methodologies consistently lead to improved performance and real success.",
                color: "bg-gradient-to-br from-emerald-50 to-teal-100",
                iconBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`${feature.color} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2`}
              >
                <div className="mb-6">
                  <div
                    className={`${feature.iconBg} text-white p-4 rounded-xl shadow-lg inline-block`}
                  >
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-700">{feature.desc}</p>
                <div className="mt-6">
                  <Link
                    to="/learn-more"
                    className="text-indigo-600 font-medium flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Learn more <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section (New) */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-indigo-600 via-indigo-500 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4">
              Student Voices
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Students Say
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Hear from students who have transformed their academic journey
              with Guidance Educare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                role: "JEE Advanced, AIR 342",
                image: "/placeholder.svg?height=80&width=80",
                quote:
                  "The personalized coaching and constant support from Guidance Educare mentors helped me achieve my dream rank in JEE Advanced.",
              },
              {
                name: "Rahul Verma",
                role: "NEET, AIR 156",
                image: "/placeholder.svg?height=80&width=80",
                quote:
                  "Their unique approach to difficult concepts and regular mock tests were game-changers in my NEET preparation journey.",
              },
              {
                name: "Ananya Patel",
                role: "UPSC CSE, AIR 89",
                image: "/placeholder.svg?height=80&width=80",
                quote:
                  "Guidance Educare's comprehensive study material and expert guidance were instrumental in my UPSC success.",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-white/50"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-white/90 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section (New) */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-10 md:p-16 shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          <div className="absolute -left-10 -top-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

          <div className="relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Ready to Transform Your Learning Journey?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-8">
              Join thousands of successful students who have achieved their
              academic goals with Guidance Educare's personalized coaching.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                to="/signup"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg hover:shadow-indigo-500/30"
              >
                Enroll Now
              </Link>
              <Link
                to="/free-trial"
                className="bg-white hover:bg-gray-100 text-indigo-600 border border-indigo-200 px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg"
              >
                Try Free Demo Class
              </Link>
            </div>
          </div>
        </div>
      </section>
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

export default EducareAcademy;
