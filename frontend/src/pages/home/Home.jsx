import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import ApplicationProcess from "../../components/ApplicationProcess";
const Home = () => {
	const [user, setUser] = useState(null);
	const [showModal, setShowModal] = useState(false);
	const [application, setApplication] = useState(null);

	const [age, setAge] = useState("");
	const [address, setAddress] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [nationality, setNationality] = useState("");
	const [codingCamp, setCodingCamp] = useState("");
	const [certificate, setCertificate] = useState(null);
	const [cv, setCv] = useState(null);
	const [loggedInUser, setLoggedInUser] = useState(
		localStorage.getItem("loggedInUser")
	);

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

	useEffect(() => {
		const token = localStorage.getItem("token");
		const fetchUserApplication = async () => {
			try {
				const response = await fetch(
					"https://alight-coding-school-website-backend.onrender.com/api/user/application/" +
						JSON.parse(loggedInUser)._id,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					}
				);
				if(response.status === 404) {
					setApplication(null);
				} else {
					const result = await response.json();
					setApplication(result);
				}
			} catch (error) {
				console.log(error);
			}
		};
		if (token) {
			fetchUserApplication();
		} else {
			navigate("/login");
		}
	}, [navigate, loggedInUser]);

	console.log(application);

	const handleSubmit = async (e) => {
		e.preventDefault();

		const formData = new FormData();
		formData.append("age", age);
		formData.append("address", address);
		formData.append("phoneNumber", phoneNumber);
		formData.append("nationality", nationality);
		formData.append("codingCamp", codingCamp);
		formData.append("certificate", certificate);
		formData.append("cv", cv);
		formData.append("user", loggedInUser);

		try {
			const response = await fetch("https://alight-coding-school-website-backend.onrender.com/api/applications", {
				method: "POST",
				body: formData,
			});

			if (!response.ok) {
				toast.error("Error submitting application. Please try again!");
				return;
			}

			const data = await response.json();
			toast.success(data.message);

			setAge("");
			setAddress("");
			setPhoneNumber("");
			setNationality("");
			setCodingCamp("");
			setCertificate(null);
			setCv(null);
		} catch (error) {
			console.log(error);
		} finally {
			setShowModal(false);
		}
	};
	return (
		<div>
			<div></div>
			{!application ? (
				<div className="min-h-screen">
					<Toaster position="top-right" />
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
											comprehensive curriculum designed to transform beginners
											into professional developers. Ready to start your coding
											journey?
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
											name="age"
											value={age}
											onChange={(e) => setAge(e.target.value)}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
											placeholder="Age in digits (E.g. 12)"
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
											name="address"
											value={address}
											onChange={(e) => setAddress(e.target.value)}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
											placeholder="Address"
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
											name="phoneNumber"
											value={phoneNumber}
											onChange={(e) => setPhoneNumber(e.target.value)}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
											placeholder="Telephone No. (078xxxxxxx)"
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
										<select
											type="text"
											name="nationality"
											value={nationality}
											onChange={(e) => setNationality(e.target.value)}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
										>
											<option selected>Choose a nationality</option>
											<option value="burundian">Burundian</option>
											<option value="rwandan">Rwandan</option>
											<option value="congolese">Congolese</option>
										</select>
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
										<select
											type="text"
											name="codingCamp"
											onChange={(e) => setCodingCamp(e.target.value)}
											value={codingCamp}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
										>
											<option selected>Choose a coding camp</option>
											<option value="Mahama">Mahama</option>
											<option value="Nyabiheke">Nyabiheke</option>
										</select>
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
											type="file"
											accept="application/pdf"
											name="certificate"
											onChange={(e) => setCertificate(e.target.files[0])}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
											placeholder="Upload your A level certificate"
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
											type="file"
											accept="application/pdf"
											name="cv"
											onChange={(e) => setCv(e.target.files[0])}
											className="rounded-none rounded-e-lg bg-gray-50 border border-gray-300 text-gray-900 block flex-1 min-w-0 w-full text-sm p-2.5 dark:placeholder-gray-400 outline-none"
											placeholder="Upload your CV"
										/>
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
			) : (
				<div className="min-h-screen bg-gray-50">
					<main className="py-12 sm:px-6 lg:px-8 max-w-[1280px] w-[90%] px-6 mx-auto">
						<div className="mb-10">
							<div
								className={`
        ${
					application.status === "approved"
						? "bg-green-100 border-green-300"
						: application.status === "rejected"
						? "bg-red-100 border-red-300"
						: "bg-white border-blue-200"
				} 
        overflow-hidden transition-all transform border-2 rounded-2xl shadow-md`}
							>
								<div className="items-center md:flex">
									<div className="p-6 md:flex-shrink-0">
										{application.status === "approved" && (
											<div className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-full">
												<svg
													xmlns="http://www.w3.org/2000/svg"
													className="w-8 h-8 text-white"
													fill="none"
													viewBox="0 0 24 24"
													stroke="currentColor"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M5 13l4 4L19 7"
													/>
												</svg>
											</div>
										)}
										{application.status === "rejected" && (
											<div className="flex items-center justify-center w-16 h-16 bg-red-500 rounded-full">
												<svg
													xmlns="http://www.w3.org/2000/svg"
													className="w-8 h-8 text-white"
													fill="none"
													viewBox="0 0 24 24"
													stroke="currentColor"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M6 18L18 6M6 6l12 12"
													/>
												</svg>
											</div>
										)}
										{application.status === "pending" && (
											<div className="flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full">
												<svg
													xmlns="http://www.w3.org/2000/svg"
													className="w-8 h-8 text-white"
													fill="none"
													viewBox="0 0 24 24"
													stroke="currentColor"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
													/>
												</svg>
											</div>
										)}
									</div>
									<div className="p-8">
										<div className="flex items-center">
											<h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
												Hi,{" "}
												{user?.firstName && user?.lastName
													? `${user.firstName} ${user.lastName}`
													: "Student"}
											</h2>
											{application.status === "approved" && (
												<span className="inline-flex items-center px-3 py-1 ml-3 text-sm font-medium text-green-800 bg-green-100 rounded-full">
													Approved
												</span>
											)}
											{application.status === "rejected" && (
												<span className="inline-flex items-center px-3 py-1 ml-3 text-sm font-medium text-red-800 bg-red-100 rounded-full">
													Not Selected
												</span>
											)}
											{application.status === "pending" && (
												<span className="inline-flex items-center px-3 py-1 ml-3 text-sm font-medium text-blue-800 bg-blue-100 rounded-full">
													Under Review
												</span>
											)}
										</div>
										<p className="mt-4 text-lg text-gray-600">
											{application.status === "pending" ? (
												<div>
													Thank you for applying to our coding school. We're
													currently reviewing your application and will get back
													to you soon.
													<div className="mt-4 text-sm text-gray-500">
														Please check back in the coming days for updates on
														your application status.
													</div>
												</div>
											) : application.status === "approved" ? (
												<div>
													<span className="font-semibold">
														Congratulations! 🎉
													</span>{" "}
													You have been admitted to our coding school!
													<div className="mt-4 text-base text-gray-700">
														We're excited to welcome you to our upcoming cohort.
														Additional details will be shared with you shortly.
													</div>
													<div className="flex items-center mt-6 text-sm text-gray-600">
														<svg
															xmlns="http://www.w3.org/2000/svg"
															className="w-5 h-5 mr-2 text-gray-500"
															fill="none"
															viewBox="0 0 24 24"
															stroke="currentColor"
														>
															<path
																strokeLinecap="round"
																strokeLinejoin="round"
																strokeWidth={2}
																d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
															/>
														</svg>
														If you need further information, contact us at:{" "}
														<a
															href="tel:078-888-8888"
															className="ml-1 font-medium text-blue-600 hover:underline"
														>
															078-888-8888
														</a>
													</div>
												</div>
											) : (
												<div>
													Thank you for applying to our coding school.
													Unfortunately, you have not been selected for the
													upcoming cohort.
													<div className="mt-4 text-base text-gray-700">
														We appreciate your interest and encourage you to
														apply again for future opportunities.
													</div>
													<div className="flex mt-6">
														<button
															onClick={() => navigate("/")}
															className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:border-gray-400"
														>
															Go Back
														</button>
													</div>
												</div>
											)}
										</p>
									</div>
								</div>
							</div>
						</div>
					</main>
				</div>
			)}
		</div>
	);
};
export default Home;
