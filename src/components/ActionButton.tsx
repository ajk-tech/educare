import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const ActionButton = () => {
  const { accessToken } = useAuthStore();

  if (accessToken) {
    return (
      <Link
        to="/profile"
        className="bg-blue-400 hover:bg-blue-200 text-white hover:text-blue-700 px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg hover:shadow-orange-500/30 flex items-center gap-2 group"
      >
        Learning{" "}
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    );
  }

  return (
    <Link
      to="/login"
      className="bg-blue-400 hover:bg-blue-200 text-white hover:text-blue-700 px-8 py-3 rounded-full text-md font-semibold transition-all shadow-lg hover:shadow-orange-500/30 flex items-center gap-2 group"
    >
      Get Started{" "}
      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
};