import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      {/* Navigation Bar */}
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* Page Content */}
      <main>
        <Outlet /> {/* This renders the nested route content */}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 max-h-7xl">
        <p>© 2024 My Website</p>
      </footer>
    </div>
  );
};

export default Layout;
