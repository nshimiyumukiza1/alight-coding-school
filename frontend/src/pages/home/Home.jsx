import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import ApplicationProcess from "../../components/ApplicationProcess";
const Home = () => {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    education: "",
    reason: "",
  });
  const navigate = useNavigate();
  useEffect(() => {
    const getUser = () => {
      const token = localStorage.getItem("token");
      const loggedInUser = localStorage.getItem("loggedInUser");
      if (!token) {
        navigate("/login");
        return;
      }
      setUser(JSON.parse(loggedInUser));
    };
    getUser();
  }, [navigate]);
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
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:8081/applications/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to submit application");
      }
      alert("Application submitted successfully!");
      setShowModal(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        education: "",
        reason: "",
      });
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Failed to submit application. Please try again.");
    }
  };
  return (
    <div className="min-h-screen">
      <main className="py-8 sm:px-6 lg:px-8 max-w-[1280px] w-[90%] px-6 mx-auto">
        <div className="mb-10">
          <div className="overflow-hidden transition-all transform bg-white border-2 border-gray-100 rounded-2xl">
            <div className="md:flex">
              <div className="md:flex-shrink-0"></div>
              <div className="p-8">
                <div className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
                  Your Coding Journey Starts Here
                </div>
                <h2 className="mt-2 !text-2xl font-semibold leading-8 tracking-tight text-gray-900 sm:text-4xl">
                  Welcome,{" "}
                  {user?.firstName && user?.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : "Student"}
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  We're excited to have you here. Our coding school offers a
                  comprehensive curriculum designed to transform beginners into
                  professional developers. Ready to start your coding journey?
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center px-6 py-2 py-3 text-white bg-blue-800 border border-blue-800 rounded-sm hover:bg-white hover:text-blue-800"
                  >
                    Apply Now
                    <svg
                      className="w-5 h-5 ml-2 -mr-1"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-10">
          <h2 className="mb-6 text-base font-semibold text-center text-blue-700 sm:text-lg md:text-2xl">
            Application Criteria
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 overflow-hidden bg-white border-2 border-gray-100 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="p-3 mr-4 bg-blue-100 rounded-full">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Education Requirements
                </h3>
              </div>
              <ul className="space-y-2 text-gray-600 ml-14">
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  High school graduate
                </li>
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  High school diploma
                </li>
              </ul>
            </div>
            <div className="p-6 overflow-hidden bg-white border-2 border-gray-100 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="p-3 mr-4 bg-indigo-100 rounded-full">
                  <svg
                    className="w-6 h-6 text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Personal Qualities
                </h3>
              </div>
              <ul className="space-y-2 text-gray-600 ml-14">
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Passionate about learning and coding
                </li>
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-green-500 mr-2 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Ready to commit 8-10 months full-time
                </li>
              </ul>
            </div>
          </div>
        </div>
        <ApplicationProcess />
        <div className="flex justify-center py-6 md:py-10">
          <div className="p-1 rounded-xl">
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-2 text-blue-800 border border-blue-800 rounded-sm hover:bg-blue-800 hover:text-white"
            >
              Apply Now
            </button>
          </div>
        </div>
      </main>
      {/* Application Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-y-auto bg-gray-900 bg-opacity-75">
          <div className="relative w-full max-w-2xl p-8 mx-auto bg-white border shadow-2xl rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Application Form
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 transition hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="mb-6">
              <p className="text-gray-600">
                Please fill out all fields to apply to our coding school
                program.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="(123) 456-7890"
                />
              </div>
              <div>
                <label
                  htmlFor="education"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Education Background
                </label>
                <select
                  id="education"
                  name="education"
                  value={formData.education}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select your education level</option>
                  <option value="high_school">High School</option>
                  <option value="associate">Associate Degree</option>
                  <option value="bachelor">Bachelor's Degree</option>
                  <option value="master">Master's Degree</option>
                  <option value="phd">PhD</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="reason"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Why do you want to join our coding school?
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Tell us about your motivation and goals..."
                ></textarea>
              </div>
              <div className="flex justify-end pt-4 space-x-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 text-gray-800 transition bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 text-white transition bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Home;
