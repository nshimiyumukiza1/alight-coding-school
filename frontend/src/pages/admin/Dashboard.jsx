import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Eye } from 'lucide-react';

const Dashboard = () => {
	const navigate = useNavigate();
	const token = localStorage.getItem("token");
	const [applications, setApplications] = useState([]);
	
		const formatDate = (dateString) => {
			const date = new Date(dateString);
			return date.toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'short',
				day: 'numeric'
			});
		};

	useEffect(() => {
		const fetchApplications = async () => {
			try {
				const response = await fetch("https://alight-coding-school-website-backend.onrender.com/api/applications", {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
				const result = await response.json();
				setApplications(result);
			} catch (error) {
				console.log(error);
			}
		};
		if (token) {
			fetchApplications();
		} else {
			navigate("/login");
		}
	}, [token, navigate]);

	return (
		<div className="w-full bg-white rounded-lg shadow">
      <div className="max-w-[1280px] w-[90%] px-6 py-10 mx-auto">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">Applications</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Applicant</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Age</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Coding Camp</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Applied On</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applications.map((application) => (
                <tr key={application._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{application.user.firstName} {application.user.lastName}</div>
                    <div className="text-sm text-gray-500">{application.user.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                    {application.age}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                    {application.codingCamp}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                    {formatDate(application.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                    <button className={`${application.status === 'pending' ? 'bg-gray-100 text-gray-700' : application.status === 'rejected' ? 'bg-red-200 text-gray-700' : 'bg-green-300'} px-3 py-2 rounded-md`}>
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                    <button
                      onClick={() => navigate(`/applications/${application._id}`)}
                      className="flex items-center px-3 py-1 text-white bg-blue-700 rounded-md hover:bg-blue-800"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
              
              {applications.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-sm text-center text-gray-500">
                    No applications found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-700">
            <span className="font-medium">Showing </span>
            <span className="font-medium">{applications.length}</span> results
          </div>
        </div>
      </div>
    </div>
	);
};

export default Dashboard;
