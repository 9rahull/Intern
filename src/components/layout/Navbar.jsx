import { NavLink } from "react-router-dom";
import logo from "../../assets/logos/RoomRentLogo.svg";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600";

  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2">
        <img
          src={logo}
          alt="RoomRent Logo"
          className="h-8"
        />
      </NavLink>

      {/* Links */}
      <div className="flex items-center gap-6">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/listings" className={linkClass}>
          Listings
        </NavLink>

        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/login" className={linkClass}>
          Login
        </NavLink>

        <NavLink
          to="/register"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Sign Up
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
