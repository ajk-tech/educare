import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Mail,
  Phone,
  Globe,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

const AboutPage = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "mission"
  );

  const toggleSection = (section: string) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Header Banner */}
      <div className="bg-blue-900 text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-800 opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Guidance Academy
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl font-light">
            Empowering minds and shaping futures since 2019
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-6">
              <h3 className="font-bold text-lg mb-4 text-blue-900">
                Quick Facts
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Clock className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <span>Established in 2019</span>
                </li>
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <span>Campuses in Hengerabari, Guwahati</span>
                </li>
                <li className="flex items-start">
                  <Globe className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <span>Over 1,000+ students from all over Guwahati</span>
                </li>
                <li className="flex items-start">
                  <Mail className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <span>guidanceintegratedacademy@gmail.com</span>
                </li>
                <li className="flex items-start">
                  <Mail className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <span>guidanceeducare1@gmail.com</span>
                </li>
                <li className="flex items-start">
                  <Phone className="h-5 w-5 text-blue-700 mr-2 mt-1 flex-shrink-0" />
                  <span>+91 6001842706</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-800 p-6 rounded-lg text-white">
              <h3 className="font-bold text-lg mb-4">Visit Our Campus</h3>
              <p className="mb-4">
                Experience Guidance Academy in person. Schedule a tour with our
                admissions team.
              </p>
              <Link to="/contact">
                <button className="bg-white text-blue-800 font-medium px-4 py-2 rounded hover:bg-blue-50 transition-colors w-full">
                  Schedule a Visit
                </button>
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Our Story */}
            <section>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-700 mb-4">
                Since its founding in 2019, Guidance Academy has been driven by
                a bold vision—to revolutionize education through innovative
                teaching and a steadfast dedication to academic excellence. From
                humble beginnings as a small center with just 30 students, it
                has grown into a trusted educational institution, now serving
                over 500 students each year across a diverse range of programs.
              </p>
              <p className="text-gray-700">
                Our journey reflects our enduring commitment to evolve with
                changing educational needs while staying true to our founding
                principles of accessibility, excellence, and student-centered
                learning.
              </p>
            </section>

            {/* Collapsible Sections */}
            <div className="space-y-4">
              {/* Mission Section */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                  onClick={() => toggleSection("mission")}
                >
                  <span className="font-bold text-lg text-blue-900">
                    Our Mission
                  </span>
                  {expandedSection === "mission" ? (
                    <ChevronUp className="h-5 w-5 text-blue-700" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-700" />
                  )}
                </button>
                {expandedSection === "mission" && (
                  <div className="p-4 bg-white">
                    <p className="text-gray-700">
                      At Guidance Academy, we empower students to unlock their
                      potential, follow their passions, and build the skills
                      they need to succeed in a rapidly evolving world. We
                      believe education goes beyond textbooks and
                      classrooms—it's about nurturing lifelong curiosity and
                      shaping strong, principled individuals.
                    </p>
                  </div>
                )}
              </div>

              {/* Values Section */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                  onClick={() => toggleSection("values")}
                >
                  <span className="font-bold text-lg text-blue-900">
                    Our Values
                  </span>
                  {expandedSection === "values" ? (
                    <ChevronUp className="h-5 w-5 text-blue-700" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-700" />
                  )}
                </button>
                {expandedSection === "values" && (
                  <div className="p-4 bg-white">
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold mr-3 mt-1 flex-shrink-0">
                          E
                        </div>
                        <div>
                          <span className="font-medium text-blue-900">
                            Excellence
                          </span>
                          <p className="text-gray-700 text-sm">
                            We maintain high standards in all aspects of
                            education, challenging students to achieve their
                            personal best.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold mr-3 mt-1 flex-shrink-0">
                          I
                        </div>
                        <div>
                          <span className="font-medium text-blue-900">
                            Innovation
                          </span>
                          <p className="text-gray-700 text-sm">
                            We embrace creative approaches to teaching and
                            learning, incorporating the latest research and
                            technology.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold mr-3 mt-1 flex-shrink-0">
                          I
                        </div>
                        <div>
                          <span className="font-medium text-blue-900">
                            Inclusivity
                          </span>
                          <p className="text-gray-700 text-sm">
                            We celebrate diversity and create an environment
                            where every student feels valued and supported.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold mr-3 mt-1 flex-shrink-0">
                          I
                        </div>
                        <div>
                          <span className="font-medium text-blue-900">
                            Integrity
                          </span>
                          <p className="text-gray-700 text-sm">
                            We operate with transparency, honesty, and ethical
                            responsibility in all our practices.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold mr-3 mt-1 flex-shrink-0">
                          C
                        </div>
                        <div>
                          <span className="font-medium text-blue-900">
                            Community
                          </span>
                          <p className="text-gray-700 text-sm">
                            We foster meaningful connections among students,
                            faculty, families, and the broader community.
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Approach Section */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                  onClick={() => toggleSection("approach")}
                >
                  <span className="font-bold text-lg text-blue-900">
                    Our Approach
                  </span>
                  {expandedSection === "approach" ? (
                    <ChevronUp className="h-5 w-5 text-blue-700" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-700" />
                  )}
                </button>
                {expandedSection === "approach" && (
                  <div className="p-4 bg-white">
                    <p className="text-gray-700 mb-4">
                      Horizon Academy's educational philosophy blends
                      traditional academic rigor with progressive teaching
                      methods. Our approach features:
                    </p>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 mr-2"></div>
                        <span>
                          <strong>Personalized Learning Pathways:</strong>{" "}
                          Tailored educational experiences that address
                          individual strengths and growth areas
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 mr-2"></div>
                        <span>
                          <strong>Project-Based Learning:</strong> Hands-on
                          experiences that connect classroom concepts to
                          real-world applications
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 mr-2"></div>
                        <span>
                          <strong>Collaborative Environment:</strong> Teamwork
                          and communication skills development through group
                          activities
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 mr-2"></div>
                        <span>
                          <strong>Technology Integration:</strong> Digital
                          literacy and responsible use of cutting-edge
                          educational tools
                        </span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 mr-2"></div>
                        <span>
                          <strong>Holistic Development:</strong> Attention to
                          social, emotional, and physical wellbeing alongside
                          academic growth
                        </span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Faculty Section */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                  onClick={() => toggleSection("faculty")}
                >
                  <span className="font-bold text-lg text-blue-900">
                    Our Faculty
                  </span>
                  {expandedSection === "faculty" ? (
                    <ChevronUp className="h-5 w-5 text-blue-700" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-700" />
                  )}
                </button>
                {expandedSection === "faculty" && (
                  <div className="p-4 bg-white">
                    <p className="text-gray-700">
                      Our dedicated educators bring a wealth of diverse
                      backgrounds, advanced academic training, and real-world
                      experience to the classroom. More than subject matter
                      experts, they are mentors and role models—committed to
                      fostering both intellectual curiosity and personal growth
                      in every student. Through continuous professional
                      development, our faculty stays ahead of the curve,
                      embracing the latest educational practices to deliver an
                      exceptional learning experience.
                    </p>
                  </div>
                )}
              </div>

              {/* Facilities Section */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
                  onClick={() => toggleSection("facilities")}
                >
                  <span className="font-bold text-lg text-blue-900">
                    Our Facilities
                  </span>
                  {expandedSection === "facilities" ? (
                    <ChevronUp className="h-5 w-5 text-blue-700" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-700" />
                  )}
                </button>
                {expandedSection === "facilities" && (
                  <div className="p-4 bg-white">
                    <p className="text-gray-700 mb-4">
                      Our campus provides the ideal environment for learning and
                      growth:
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      <div className="bg-gray-50 p-3 rounded text-center">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <div className="text-blue-800 font-medium">📚</div>
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Modern Classrooms
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-center">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <div className="text-blue-800 font-medium">🔬</div>
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Science Labs
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-center">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <div className="text-blue-800 font-medium">💻</div>
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Computer Labs
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-center">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <div className="text-blue-800 font-medium">🏀</div>
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Athletic Centers
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-center">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <div className="text-blue-800 font-medium">🎭</div>
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Arts Center
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-center">
                        <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <div className="text-blue-800 font-medium">📖</div>
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                          Library
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-6 rounded-lg text-white mt-8">
              <h3 className="text-xl font-bold mb-2">
                Ready to Join Our Community?
              </h3>
              <p className="mb-4">
                We invite you to explore how Horizon Academy can support your
                educational journey. Apply now for the upcoming academic year.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="bg-white text-blue-800 font-medium px-4 py-2 rounded hover:bg-blue-50 transition-colors">
                  Apply Now
                </button>
                <button className="bg-transparent border border-white text-white font-medium px-4 py-2 rounded hover:bg-blue-800 transition-colors">
                  Request Information
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center md:text-left mb-6">
            <h2 className="text-2xl font-bold text-blue-900">
              Guidance Academy
            </h2>
            <p className="text-gray-600">Excellence in Education Since 2019</p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 mb-4 md:mb-0 text-center md:text-left">
              © {new Date().getFullYear()}Guidance Academy. All rights reserved.
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-700 hover:text-blue-900">
                Privacy Policy
              </a>
              <a href="#" className="text-blue-700 hover:text-blue-900">
                Terms of Service
              </a>
              <a href="#" className="text-blue-700 hover:text-blue-900">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
