import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-[#F3F1ED] py-3 px-6">
      <div className="flex justify-between">
        <Link to="/" className="text-2xl font-bold">
          Alight Coding School
        </Link>
        <div className="flex gap-x-5">
          <Link
            to="/login"
            className="px-6 py-2 text-blue-800 border border-blue-800 rounded-sm hover:bg-blue-800 hover:text-white"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-2 text-white bg-blue-800 border border-blue-800 rounded-sm hover:bg-white hover:text-blue-800"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
