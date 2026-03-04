import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
      : "text-gray-700 hover:text-blue-500";

  return (

    <nav className="  flex justify-between bg-gray-100 shadow-md p-4  text-lg ">
      <div className="container mx-auto flex gap-6 items-center my-4  ">
        <div className="font-bold text-xl">My App</div>
      <div className="flex gap-6 justify-content ml-auto ">
        <NavLink to="/" className={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/about" className={linkStyle}>
          About
        </NavLink>

        <NavLink to="/users" className={linkStyle}>
          Users
        </NavLink>
      </div>
      </div>
    </nav>
  );
}

export default Navbar;