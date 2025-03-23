// import { useState, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   ChevronDownIcon,
//   ChevronRightIcon,
// } from "@heroicons/react/20/solid";
// import { HiSun, HiMoon } from "react-icons/hi";
// import { useTheme } from "../context/themeContext";
// // import AuthContext from "../context/authContext";


// const categories = [
//   { name: "Career Counseling", href: "/services/career-counseling" },
//   { name: "Education Planning", href: "/services/education-planning" },
//   { name: "Personal Development", href: "/services/personal-development" },
//   { name: "Mental Health Support", href: "/services/mental-health" },
//   { name: "Life Coaching", href: "/services/life-coaching" },
// ];

// export default function Navbar() {
//   const themeContext = useTheme();
//   const { theme, toggleTheme } = themeContext;

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   // const authContext = useContext(AuthContext);
//   // if (!authContext) {
//   //   throw new Error("useAuth must be used within an AuthProvider");
//   // }
//   // const { isAuthenticated, logout } = authContext;

//   const navigate = useNavigate();

//   const handleLoginClick = () => {
//     navigate("/signin");
//   };

//   const handleLogout = () => {
//     // logout();
//     navigate("/");
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//     document.body.style.overflow = mobileMenuOpen ? "auto" : "hidden";
//   };

//   return (
//     <header
//       className={`z-50 sticky top-0 shadow-lg ${
//         theme === "dark" ? "bg-gray-800" : "bg-white"
//       }`}
//     >
//       <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
//         <div className="flex items-center justify-between">
//           {/* Mobile menu button */}
//           <div className="flex items-center lg:hidden">
//             <button
//               onClick={toggleMobileMenu}
//               className={`p-2 rounded-md ${
//                 theme === "dark"
//                   ? "text-gray-400 hover:text-white hover:bg-gray-700"
//                   : "text-gray-500 hover:text-gray-600 hover:bg-gray-100"
//               }`}
//             >
//               {mobileMenuOpen ? (
//                 <XMarkIcon className="h-6 w-6" />
//               ) : (
//                 <Bars3Icon className="h-6 w-6" />
//               )}
//             </button>
//           </div>

//           {/* Logo */}
//           <div className="flex-shrink-0 flex items-center">
//             <Link to="/" className="flex items-center space-x-2">
//               <span
//                 className={`text-2xl font-bold ${
//                   theme === "dark" ? "text-white" : "text-blue-600"
//                 }`}
//               >
//                 Guidance
//               </span>
//             </Link>
//           </div>

//           {/* Desktop menu */}
//           <div className="hidden lg:flex lg:items-center lg:justify-between lg:flex-1 ml-8">
//             <div className="flex items-center space-x-8">
//               {/* Services dropdown */}
//               <Popover className="relative">
//                 <PopoverButton
//                   className={`flex items-center text-sm font-medium ${
//                     theme === "dark"
//                       ? "text-gray-300 hover:text-white"
//                       : "text-gray-700 hover:text-gray-800"
//                   }`}
//                 >
//                   Services
//                   <ChevronDownIcon className="ml-1 h-5 w-5" />
//                 </PopoverButton>
//                 <PopoverPanel
//                   className={`absolute z-10 mt-2 w-56 rounded-md shadow-lg ${
//                     theme === "dark" ? "bg-gray-800" : "bg-white"
//                   } ring-1 ring-black ring-opacity-5`}
//                 >
//                   <div className="py-1">
//                     {categories.map((category) => (
//                       <Link
//                         key={category.name}
//                         to={category.href}
//                         className={`block px-4 py-2 text-sm ${
//                           theme === "dark"
//                             ? "text-gray-300 hover:bg-gray-700"
//                             : "text-gray-700 hover:bg-gray-100"
//                         }`}
//                       >
//                         {category.name}
//                       </Link>
//                     ))}
//                   </div>
//                 </PopoverPanel>
//               </Popover>

//               {/* Gallery Link */}
//               <Link
//                 to="/gallery"
//                 className={`text-sm font-medium ${
//                   theme === "dark"
//                     ? "text-gray-300 hover:text-white"
//                     : "text-gray-700 hover:text-gray-800"
//                 }`}
//               >
//                 Gallery
//               </Link>

//               {/* Contact Us Link */}
//               <Link
//                 to="/contact"
//                 className={`text-sm font-medium ${
//                   theme === "dark"
//                     ? "text-gray-300 hover:text-white"
//                     : "text-gray-700 hover:text-gray-800"
//                 }`}
//               >
//                 Contact Us
//               </Link>
//             </div>

//             <div className="flex items-center space-x-4">
//               {/* User authentication */}
//               {isAuthenticated ? (
//                 <button
//                   onClick={handleLogout}
//                   className={`px-4 py-2 rounded-md text-sm font-medium ${
//                     theme === "dark"
//                       ? "bg-red-600 text-white hover:bg-red-700"
//                       : "bg-red-100 text-red-700 hover:bg-red-200"
//                   }`}
//                 >
//                   Logout
//                 </button>
//               ) : (
//                 <button
//                   onClick={handleLoginClick}
//                   className={`px-4 py-2 rounded-md text-sm font-medium ${
//                     theme === "dark"
//                       ? "bg-blue-600 text-white hover:bg-blue-700"
//                       : "bg-blue-100 text-blue-700 hover:bg-blue-200"
//                   }`}
//                 >
//                   Sign in
//                 </button>
//               )}

//               {/* Theme toggle */}
//               <button
//                 onClick={toggleTheme}
//                 className={`p-1 rounded-full ${
//                   theme === "dark"
//                     ? "text-gray-400 hover:text-white"
//                     : "text-gray-500 hover:text-gray-600"
//                 }`}
//               >
//                 {theme === "light" ? (
//                   <HiMoon className="h-6 w-6" />
//                 ) : (
//                   <HiSun className="h-6 w-6" />
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Mobile menu toggle for small screens */}
//           <div className="flex items-center lg:hidden">
//             <button
//               onClick={toggleTheme}
//               className={`p-1 rounded-full mr-2 ${
//                 theme === "dark"
//                   ? "text-gray-400 hover:text-white"
//                   : "text-gray-500 hover:text-gray-600"
//               }`}
//             >
//               {theme === "light" ? (
//                 <HiMoon className="h-6 w-6" />
//               ) : (
//                 <HiSun className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         {mobileMenuOpen && (
//           <div
//             className={`fixed inset-0 z-50 ${
//               theme === "dark" ? "bg-gray-800" : "bg-white"
//             } overflow-y-auto`}
//           >
//             <div className="p-4">
//               <div className="flex items-center justify-between mb-6">
//                 <Link to="/" className="flex items-center space-x-2">
//                   <span
//                     className={`text-2xl font-bold ${
//                       theme === "dark" ? "text-white" : "text-blue-600"
//                     }`}
//                   >
//                     Guidance
//                   </span>
//                 </Link>
//                 <button
//                   onClick={toggleMobileMenu}
//                   className={`p-2 rounded-md ${
//                     theme === "dark"
//                       ? "text-gray-400 hover:text-white hover:bg-gray-700"
//                       : "text-gray-500 hover:text-gray-600 hover:bg-gray-100"
//                   }`}
//                 >
//                   <XMarkIcon className="h-6 w-6" />
//                 </button>
//               </div>

//               <div className="space-y-4">
//                 {/* Services Dropdown for Mobile */}
//                 <Popover className="relative">
//                   {({ open }) => (
//                     <>
//                       <PopoverButton
//                         className={`flex items-center justify-between w-full rounded-lg px-3 py-2 text-base font-semibold leading-7 ${
//                           theme === "dark"
//                             ? "text-gray-300 hover:bg-gray-700"
//                             : "text-gray-900 hover:bg-gray-50"
//                         }`}
//                       >
//                         Services
//                         <ChevronRightIcon
//                           className={`h-5 w-5 flex-none ${
//                             open ? "rotate-90" : ""
//                           } transition`}
//                           aria-hidden="true"
//                         />
//                       </PopoverButton>
//                       <PopoverPanel className="mt-2 space-y-2">
//                         {categories.map((category) => (
//                           <Link
//                             key={category.name}
//                             to={category.href}
//                             className={`block rounded-lg pl-6 pr-3 py-2 text-sm font-semibold leading-7 ${
//                               theme === "dark"
//                                 ? "text-gray-300 hover:bg-gray-700"
//                                 : "text-gray-900 hover:bg-gray-50"
//                             }`}
//                           >
//                             {category.name}
//                           </Link>
//                         ))}
//                       </PopoverPanel>
//                     </>
//                   )}
//                 </Popover>

//                 {/* Gallery Link */}
//                 <Link
//                   to="/gallery"
//                   className={`block rounded-lg px-3 py-2 text-base font-semibold leading-7 ${
//                     theme === "dark"
//                       ? "text-gray-300 hover:bg-gray-700"
//                       : "text-gray-900 hover:bg-gray-50"
//                   }`}
//                 >
//                   Gallery
//                 </Link>

//                 {/* Contact Us Link */}
//                 <Link
//                   to="/contact"
//                   className={`block rounded-lg px-3 py-2 text-base font-semibold leading-7 ${
//                     theme === "dark"
//                       ? "text-gray-300 hover:bg-gray-700"
//                       : "text-gray-900 hover:bg-gray-50"
//                   }`}
//                 >
//                   Contact Us
//                 </Link>
//               </div>

//               <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
//                 {isAuthenticated ? (
//                   <button
//                     onClick={handleLogout}
//                     className={`block w-full text-left rounded-lg px-3 py-2.5 text-base font-semibold leading-7 ${
//                       theme === "dark"
//                         ? "bg-red-700 text-white hover:bg-red-600"
//                         : "bg-red-50 text-red-900 hover:bg-red-100"
//                     }`}
//                   >
//                     Logout
//                   </button>
//                 ) : (
//                   <button
//                     onClick={handleLoginClick}
//                     className={`block w-full text-left rounded-lg px-3 py-2.5 text-base font-semibold leading-7 ${
//                       theme === "dark"
//                         ? "bg-blue-700 text-white hover:bg-blue-600"
//                         : "bg-blue-50 text-blue-900 hover:bg-blue-100"
//                     }`}
//                   >
//                     Sign in
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   );
// }
