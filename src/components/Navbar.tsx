
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, UserCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useProfile } from '../hooks/useProfile';

const Navbar = () => {
  const navigate = useNavigate();

  const { profile } = useProfile();
  const { accessToken, clearAuth, role} = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   // Debug log to check auth state
  //   console.log('Auth state in Navbar:', {
  //     accessToken,
  //     role,
  //     partOf,
  //     profile,
  //     currentPath: location.pathname
  //   });
  // }, [accessToken, role, partOf, profile, location]);

  // Force a re-render when the route changes to ensure auth state is fresh
  // useEffect(() => {
  //   // This empty dependency array ensures this effect runs only once on mount
  // }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userPartOf');
    localStorage.removeItem('userId');

    // Clear Zustand store
    clearAuth();

    // Navigate to login
    navigate('/login');
  };
  useEffect(() => {
    // This empty dependency array ensures this effect runs only once on mount
  }, []);

  const getHomeRoute = () => {
    if (!accessToken) return '/';
    return profile?.partOf === 'educareintegratedacademy' ? '/academy' : '/guidance';
  };

  const getCoursesRoute = () => {
    if (!accessToken) return '/courses';
    return profile?.partOf === 'educareintegratedacademy' ? '/academy/courses' : '/guidance/courses';
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to={getHomeRoute()} className="flex items-center">
              <span className="text-xl font-bold">
                <span className="text-indigo-600">Edu</span>Care
                {profile?.partOf === 'educareintegratedacademy' && ' Academy'}
                {profile?.partOf === 'educareguidance' && ' Guidance'}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to={getHomeRoute()} className="text-gray-700 hover:text-indigo-600">
              Home
            </Link>
            <Link to={getCoursesRoute()} className="text-gray-700 hover:text-indigo-600">
              Courses
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-indigo-600">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-600">
              Contact
            </Link>
            {role === 'ADMIN' && (
              <Link
                to="/admin/courses"
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Manage Courses
              </Link>
            )}

            {/* Auth Button */}
            {accessToken ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={toggleProfileDropdown}
                  className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <UserCircle className="h-6 w-6 text-indigo-600 cursor-pointer" />
                  <span className="text-gray-700">{profile?.firstName || 'Profile'}</span>
                </button>
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 w-48 mt-2 py-2 bg-white rounded-md shadow-xl">
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 cursor-pointer"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        handleLogout();
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-indigo-50 cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to={getHomeRoute()}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
            >
              Home
            </Link>
            <Link
              to={getCoursesRoute()}
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
            >
              Courses
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
            >
              Contact
            </Link>
            {role === 'ADMIN' && (
              <Link
                to="/admin/courses"
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
              >
                Manage Courses
              </Link>
            )}
            {accessToken ? (
              <>
                <Link
                  to="/profile"
                  className="block px-3 py-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-indigo-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="block px-3 py-2 rounded-md text-indigo-600 hover:bg-indigo-50"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

