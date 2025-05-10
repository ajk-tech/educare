import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  User,
  MessageSquare,
} from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "admission",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<{
    submitted: boolean;
    success: boolean;
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        success: true,
        message:
          "Thank you for your message. Our team will contact you shortly.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        inquiryType: "admission",
        message: "",
      });
    }, 1000);
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Header Banner */}
      <div className="bg-blue-900 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-800 opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl max-w-2xl font-light">
            We're here to help with any questions you may have
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Get in Touch
            </h2>
            <p className="text-gray-700 mb-8">
              Whether you have questions about admissions, are interested in
              visiting our campus, or need information about our programs, our
              team is ready to assist you.
            </p>

            {/* Contact Cards */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-3 text-blue-900 flex items-center">
                  <MapPin className="h-5 w-5 text-blue-700 mr-2" />
                  Main Campus
                </h3>
                <p className="text-gray-700 ml-7">
                  First and Second floor,Public health tiniali,Hengrabari Rd
                  <br />
                  Opposite Axis Bank and Maihang restaurant
                  <br />
                  Guwahati, Assam-781006
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-3 text-blue-900 flex items-center">
                  <Clock className="h-5 w-5 text-blue-700 mr-2" />
                  Office Hours
                </h3>
                <div className="ml-7 text-gray-700">
                  <p className="mb-1">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="mb-1">Saturday: 9:00 AM - 9:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-3 text-blue-900 flex items-center">
                  <Phone className="h-5 w-5 text-blue-700 mr-2" />
                  Contact Details
                </h3>
                <div className="ml-7 space-y-2 text-gray-700">
                  <p className="flex items-center">
                    <Phone className="h-4 w-4 text-blue-600 mr-2" />
                    <span>Main: +91 6001842706</span>
                  </p>
                  {/* <p className="flex items-center">
                    <Phone className="h-4 w-4 text-blue-600 mr-2" />
                    <span>Admissions: (555) 123-4568</span>
                  </p> */}
                  <p className="flex items-center">
                    <Mail className="h-4 w-4 text-blue-600 mr-2" />
                    <span>Guidance Educare: guidanceeducare1@gmail.com</span>
                  </p>
                  <p className="flex items-center">
                    <Mail className="h-4 w-4 text-blue-600 mr-2" />
                    <span>
                      Guidance Integrated Academy:
                      guidanceintegratedacademy@gmail.com
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                Campus Location
              </h3>
              <div className="w-full h-64 rounded-lg overflow-hidden">
                <iframe
                  title="Campus Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.3788540041655!2d91.78964127613109!3d26.151788392375053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a5953c258a583%3A0x3ba2d3b06fedfe0!2sGUIDANCE%20educare!5e0!3m2!1sen!2sin!4v1746858768941!5m2!1sen!2sin"
                  width="400"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  // width="100%"
                  // height="100%"
                  // allowFullScreen=""
                  // loading="lazy"
                  className="border-0"
                  // referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">
              Send Us a Message
            </h2>

            {formStatus && formStatus.submitted ? (
              <div
                className={`p-4 rounded-lg mb-6 ${
                  formStatus.success
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {formStatus.message}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number (Optional)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="admission">Admissions Information</option>
                    <option value="program">Program Inquiry</option>
                    <option value="visit">Campus Visit</option>
                    <option value="financial">Financial Aid</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Message
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-gray-400" />
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="How can we help you?"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    id="privacy-policy"
                    name="privacy-policy"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    required
                  />
                  <label
                    htmlFor="privacy-policy"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    I agree to the{" "}
                    <a href="#" className="text-blue-600 hover:underline">
                      privacy policy
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-blue-600 hover:underline">
                      terms of service
                    </a>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Department Directory */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">
            Department Directory
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                Admissions Office
              </h3>
              <p className="text-gray-700 mb-2">
                For prospective students and application inquiries
              </p>
              <p className="text-gray-700">
                Email: admissions@horizonacademy.edu
              </p>
              <p className="text-gray-700">Phone: (555) 123-4568</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                Financial Aid
              </h3>
              <p className="text-gray-700 mb-2">
                For scholarships and financial assistance
              </p>
              <p className="text-gray-700">
                Email: financialaid@horizonacademy.edu
              </p>
              <p className="text-gray-700">Phone: (555) 123-4569</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                Student Services
              </h3>
              <p className="text-gray-700 mb-2">
                For current student assistance and support
              </p>
              <p className="text-gray-700">
                Email: studentservices@horizonacademy.edu
              </p>
              <p className="text-gray-700">Phone: (555) 123-4570</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                Academic Affairs
              </h3>
              <p className="text-gray-700 mb-2">
                For curriculum and academic inquiries
              </p>
              <p className="text-gray-700">
                Email: academics@horizonacademy.edu
              </p>
              <p className="text-gray-700">Phone: (555) 123-4571</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                Career Services
              </h3>
              <p className="text-gray-700 mb-2">
                For internships, career guidance and alumni
              </p>
              <p className="text-gray-700">Email: careers@horizonacademy.edu</p>
              <p className="text-gray-700">Phone: (555) 123-4572</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-3 text-blue-900">
                IT Support
              </h3>
              <p className="text-gray-700 mb-2">
                For technical assistance and login issues
              </p>
              <p className="text-gray-700">
                Email: itsupport@horizonacademy.edu
              </p>
              <p className="text-gray-700">Phone: (555) 123-4573</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2 text-blue-900">
                What are the admission requirements?
              </h3>
              <p className="text-gray-700">
                Please visit our Admissions page for detailed information about
                application requirements, deadlines, and the admissions process
                for your specific program of interest.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2 text-blue-900">
                How can I schedule a campus tour?
              </h3>
              <p className="text-gray-700">
                Campus tours are available Monday through Friday. You can
                schedule a tour through our online booking system or by
                contacting the Admissions Office directly.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2 text-blue-900">
                Are scholarships available?
              </h3>
              <p className="text-gray-700">
                Yes, Horizon Academy offers various merit and need-based
                scholarships. Please contact our Financial Aid office or visit
                the Financial Aid section of our website for more information.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2 text-blue-900">
                How can I request my transcripts?
              </h3>
              <p className="text-gray-700">
                Current students and alumni can request official transcripts
                through our Student Portal or by submitting a request form to
                the Registrar's Office.
              </p>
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
            <p className="text-gray-600">Excellence in Education Since 1985</p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 mb-4 md:mb-0 text-center md:text-left">
              © {new Date().getFullYear()} Horizon Academy. All rights reserved.
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-700 hover:text-blue-900">
                Privacy Policy
              </a>
              <a href="#" className="text-blue-700 hover:text-blue-900">
                Terms of Service
              </a>
              <a href="#" className="text-blue-700 hover:text-blue-900">
                About
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;
