import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
	const [user, setUser] = useState(null);
	const token = localStorage.getItem("token");
	const navigate = useNavigate();

	useEffect(() => {
		const checkUser = () => {
			const storedUser = localStorage.getItem("loggedInUser");
			if (storedUser) {
				setUser(JSON.parse(storedUser));
			} else {
				setUser(null);
			}
		};

		checkUser();

		window.addEventListener("storage", checkUser);

		return () => {
			window.removeEventListener("storage", checkUser);
		};
	}, []);

	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("loggedInUser");
		setUser(null);
		navigate("/login");
	};

	return (
		<nav className="bg-[#F3F1ED]">
			<div className="max-w-[1280px] w-[90%] px-6 mx-auto">
				<div className="flex items-center justify-between">
					<Link to="/" className="text-2xl font-bold">
						<img className="h-16" src={logo} alt="logo" />
					</Link>
					{/* {token ? (
            <div className="flex gap-x-5">
              <button
                to="/logout"
                className="px-6 py-2 text-blue-800 border border-blue-800 rounded-sm hover:bg-blue-800 hover:text-white"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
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
          )} */}

					{user ? (
						<div className="flex items-center gap-x-5">
              {user.role === "admin" && (
                <>
                  <Link to="/dashboard" className="text-blue-700 hover:underline">
                    Dashboard
                  </Link>
                </>
              )}
              
              {(user.role === "applicant") && (
                <Link to="/home" className="text-blue-700 hover:underline">
                  Home
                </Link>
              )}
              
							<button
								to="/logout"
								className="px-6 py-2 text-blue-800 border border-blue-800 rounded-sm hover:bg-blue-800 hover:text-white"
								onClick={handleLogout}
							>
								Logout
							</button>
						</div>
					) : (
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
					)}
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
