import { useState } from "react";
import { useNavigate } from "react-router";
import registerWallpaper from "../../assets/register-wallpaper.png";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(" http://localhost:8081/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      console.log(result);

      navigate("/login");
    } catch (error) {
      console.log("Error Register:", error.message);
    } finally {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      });
    }
  };

  return (
    <div>
      <div className="grid max-w-[1280px] w-[90%] px-6 mx-auto sm:grid-cols-2">
        <div className="hidden sm:block">
          <img src={registerWallpaper} alt="Login Wallpaper" />
        </div>
        <div className="flex items-center">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col w-full p-4 bg-gray-100 rounded-lg shadow-sm gap-y-3"
          >
            <h1 className="text-xl font-semibold">Register</h1>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 border border-gray-300 bg-gray-200- border-e-0 rounded-s-md">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                </svg>
              </span>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
                placeholder="First Name"
                required
              />
            </div>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 border border-gray-300 bg-gray-200- border-e-0 rounded-s-md">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                </svg>
              </span>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
                placeholder="Last Name"
                required
              />
            </div>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 border border-gray-300 bg-gray-200- border-e-0 rounded-s-md">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                  <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
                </svg>
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
                placeholder="Email"
                required
              />
            </div>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 border border-gray-300 bg-gray-200- border-e-0 rounded-s-md">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17 8V7a5 5 0 0 0-10 0v1H4v12h16V8h-3Zm-8-1a3 3 0 0 1 6 0v1h-6V7Zm10 3v10H5V10h14ZM12 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
                </svg>
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
                placeholder="Password"
                required
              />
            </div>

            <button className="rounded-lg bg-blue-700 hover:bg-blue-600 border border-gray-300 text-white block flex-1 min-w-0 w-full text-sm p-2.5 outline-none">
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
