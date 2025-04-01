import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import toast, { Toaster } from "react-hot-toast";

const Application = () => {
	const navigate = useNavigate();
	const token = localStorage.getItem("token");
	const { id } = useParams();
	const [application, setApplication] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [activeTab, setActiveTab] = useState("info");
	// const [showApprove, setShowApprove] = useState(false);

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return date.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	useEffect(() => {
		const fetchApplication = async () => {
			setLoading(true);
			try {
				const response = await fetch(
					`https://alight-coding-school-website-backend.onrender.com/api/applications/${id}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);

				if (!response.ok) {
					throw new Error("Failed to fetch application data");
				}

				const result = await response.json();
				setApplication(result);
				setLoading(false);
			} catch (error) {
				console.log(error);
				setError("An error occurred while fetching the application data.");
				setLoading(false);
			}
		};

		if (token) {
			fetchApplication();
		} else {
			navigate("/login");
		}
	}, [token, navigate, id]);

	const processApplication = async (status) => {
		try {
			const response = await fetch(
				`https://alight-coding-school-website-backend.onrender.com/api/applications/${application._id}`,
				{
					method: "PUT",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
					body: JSON.stringify({ status }),
				}
			);
			if (!response.ok) {
				toast.error("Failed to update status!");
				throw new Error("Failed to update status");
			}
			toast.success('Success');
			const result = await response.json();
			setTimeout(() => {
				window.location.reload();
			}, 1000);
		} catch (error) {
			console.log("Error:", error.message);
		}
	};


	const renderInfoTab = () => {
		return (
			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<div className="p-6 rounded-lg bg-gray-50">
					<h3 className="mb-4 text-lg font-medium text-gray-800">
						Personal Information
					</h3>
					<div className="space-y-3">
						<div>
							<p className="text-sm text-gray-500">Full Name</p>
							<p className="font-medium">
								{application.user.firstName} {application.user.lastName}
							</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Email</p>
							<p className="font-medium">{application.user.email}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Age</p>
							<p className="font-medium">{application.age}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Nationality</p>
							<p className="font-medium">{application.nationality}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Phone Number</p>
							<p className="font-medium">{application.phoneNumber}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Address</p>
							<p className="font-medium">{application.address}</p>
						</div>
					</div>
				</div>

				<div className="p-6 rounded-lg bg-gray-50">
					<h3 className="mb-4 text-lg font-medium text-gray-800">
						Application Details
					</h3>
					<div className="space-y-3">
						<div>
							<p className="text-sm text-gray-500">Coding Camp</p>
							<p className="font-medium">{application.codingCamp}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Application Date</p>
							<p className="font-medium">{formatDate(application.createdAt)}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500">Documents</p>
							<div className="flex flex-col mt-2 space-y-2">
								<button
									onClick={() => setActiveTab("cv")}
									className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="w-4 h-4 mr-1"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
										/>
									</svg>
									View CV
								</button>
								<button
									onClick={() => setActiveTab("certificate")}
									className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="w-4 h-4 mr-1"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
										/>
									</svg>
									View Certificate
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	};

	const renderDocumentViewer = (fileType, filePath) => {
		if (fileType === "pdf") {
			return (
				<div className="p-6 rounded-lg bg-gray-50">
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-medium text-gray-800">
							{fileType === "cv" ? "Curriculum Vitae" : "Certificate"}
						</h3>
						<div className="flex space-x-2">
							<a
								href={filePath}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center px-3 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									className="w-4 h-4 mr-1"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
									/>
								</svg>
								Open in New Tab
							</a>
							<button
								onClick={() => setActiveTab("info")}
								className="px-3 py-1 text-sm text-gray-700 bg-gray-200 rounded hover:bg-gray-300"
							>
								Back to Info
							</button>
						</div>
					</div>
					<div className="w-full h-screen overflow-hidden border border-gray-300 rounded md:h-96">
						<iframe
							src={filePath}
							className="w-full h-full"
							title={fileType === "cv" ? "CV Document" : "Certificate Document"}
						/>
					</div>
				</div>
			);
		}

		return (
			<div className="p-6 rounded-lg bg-gray-50">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-lg font-medium text-gray-800">
						{fileType === "cv" ? "Curriculum Vitae" : "Certificate"}
					</h3>
					<div className="flex space-x-2">
						<a
							href={filePath}
							download
							className="inline-flex items-center px-3 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="w-4 h-4 mr-1"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
								/>
							</svg>
							Download
						</a>
						<button
							onClick={() => setActiveTab("info")}
							className="px-3 py-1 text-sm text-gray-700 bg-gray-200 rounded hover:bg-gray-300"
						>
							Back to Info
						</button>
					</div>
				</div>
				<div className="p-8 text-center bg-gray-100 border border-gray-300 rounded">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						className="w-12 h-12 mx-auto mb-2 text-gray-400"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
						/>
					</svg>
					<p className="text-gray-600">
						This file cannot be previewed directly in the browser.
					</p>
					<p className="text-gray-600">Please download to view it.</p>
				</div>
			</div>
		);
	};

	if (loading) {
		return (
			<div className="w-full bg-white rounded-lg shadow">
				<div className="max-w-[1280px] w-[90%] px-6 py-10 mx-auto">
					<div className="flex items-center justify-center h-64">
						<div className="w-12 h-12 border-t-2 border-b-2 border-blue-500 rounded-full animate-spin"></div>
					</div>
				</div>
			</div>
		);
	}

	if (error || !application) {
		return (
			<div className="w-full bg-white rounded-lg shadow">
				<div className="max-w-[1280px] w-[90%] px-6 py-10 mx-auto">
					<div className="p-4 rounded-md bg-red-50">
						<div className="flex">
							<div className="flex-shrink-0">
								<svg
									className="w-5 h-5 text-red-400"
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 20 20"
									fill="currentColor"
								>
									<path
										fillRule="evenodd"
										d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
										clipRule="evenodd"
									/>
								</svg>
							</div>
							<div className="ml-3">
								<h3 className="text-sm font-medium text-red-800">
									{error || "Application not found"}
								</h3>
								<div className="mt-2 text-sm text-red-700">
									<p>
										Please try again later or contact support if the problem
										persists.
									</p>
								</div>
								<div className="mt-4">
									<button
										type="button"
										onClick={() => navigate("/dashboard")}
										className="inline-flex items-center px-3 py-2 text-sm font-medium leading-4 text-red-700 bg-red-100 border border-transparent rounded-md hover:bg-red-200"
									>
										Go back to applications
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="w-full bg-white rounded-lg shadow">
			<Toaster position="top-right" />
			<div className="max-w-[1280px] w-[90%] px-6 py-10 mx-auto">
				<div className="flex flex-col items-start justify-between mb-8 md:flex-row md:items-center">
					<div>
						<button
							onClick={() => navigate("/dashboard")}
							className="inline-flex items-center mb-2 text-gray-500 hover:text-gray-700"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								className="w-5 h-5 mr-1"
								viewBox="0 0 20 20"
								fill="currentColor"
							>
								<path
									fillRule="evenodd"
									d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
									clipRule="evenodd"
								/>
							</svg>
							Back to Applications
						</button>
						<h1 className="text-2xl font-bold text-gray-900">
							Application Details
						</h1>
					</div>

					{application.status !== "pending" ? (
						<div className="flex mt-2 space-x-2 md:mt-0">
							{application.status === "approved" ? (
								<button
									className="px-4 py-2 text-white bg-red-600 rounded hover:bg-red-700"
									onClick={() => processApplication("rejected")}
								>
									Reject
								</button>
							) : (
								<button
									className="px-4 py-2 text-white bg-green-600 rounded hover:bg-green-700"
									onClick={() => processApplication("approved")}
								>
									Approve
								</button>
							)}
						</div>
					) : (
						<div className="flex mt-2 space-x-2 md:mt-0">
								<button
									className="px-4 py-2 text-white bg-red-600 rounded hover:bg-red-700"
									onClick={() => processApplication("rejected")}
								>
									Reject
								</button>
								<button
									className="px-4 py-2 text-white bg-green-600 rounded hover:bg-green-700"
									onClick={() => processApplication("approved")}
								>
									Approve
								</button>
						</div>
					)}
				</div>

				{activeTab === "info" && renderInfoTab()}
				{activeTab === "cv" &&
					renderDocumentViewer("pdf", "/applications/" + application.cv)}
				{activeTab === "certificate" &&
					renderDocumentViewer(
						"pdf",
						"/applications/" + application.certificate
					)}
			</div>
		</div>
	);
};

export default Application;
