const ApplicationProcess = () => {
  return (
    <div>
      <div className="mb-10">
          <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">Application Process</h2>
          <div className="relative">
            <div className="absolute z-0 hidden w-1 h-full transform -translate-x-1/2 bg-blue-200 md:block left-1/2"></div>
            <div className="relative z-10">
              <div className="items-center mb-6 md:mb-12 md:flex">
                <div className="flex mb-6 md:w-1/2 md:mb-0 md:pr-10 md:justify-end">
                  <div className="w-full p-6 bg-white border-2 border-gray-100 md:max-w-md rounded-xl">
                    <h3 className="mb-2 text-xl font-bold text-gray-900">1. Create an Account</h3>
                    <p className="text-gray-600">
                      Sign up with your email and create a secure password to get started.
                    </p>
                  </div>
                </div>
                <div className="flex justify-center md:w-1/2 md:justify-start">
                  <div className="items-center justify-center hidden w-12 h-12 bg-blue-500 border-4 border-white rounded-full shadow-lg md:flex">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="items-center mb-6 md:mb-12 md:flex">
                <div className="flex justify-center order-last md:w-1/2 md:justify-end md:order-first">
                  <div className="items-center justify-center hidden w-12 h-12 bg-blue-500 border-4 border-white rounded-full md:flex">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                      />
                    </svg>
                  </div>
                </div>
                <div className="mb-6 md:w-1/2 md:mb-0 md:pl-10">
                  <div className="w-full p-6 bg-white border-2 border-gray-100 md:max-w-md rounded-xl">
                    <h3 className="mb-2 text-xl font-bold text-gray-900">2. Login to Your Account</h3>
                    <p className="text-gray-600">Access your dashboard using your credentials.</p>
                  </div>
                </div>
              </div>

              <div className="items-center mb-6 md:mb-12 md:flex">
                <div className="hidden mb-6 md:flex md:w-1/2 md:mb-0 md:pr-10 md:justify-end">
                  <div className="max-w-md p-6 bg-white border-2 border-gray-100 rounded-xl hover:shadow-xl">
                    <h3 className="mb-2 text-xl font-bold text-gray-900">3. Check the Criteria</h3>
                    <p className="text-gray-600">Review the application requirements to ensure you qualify.</p>
                  </div>
                </div>
                <div className="flex justify-center md:w-1/2 md:justify-start">
                  <div className="items-center justify-center hidden w-12 h-12 bg-blue-500 border-4 border-white rounded-full shadow-lg md:flex">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="items-center mb-6 md:mb-12 md:flex">
                <div className="flex justify-center order-last md:w-1/2 md:justify-end md:order-first">
                  <div className="items-center justify-center hidden w-12 h-12 bg-blue-500 border-4 border-white rounded-full md:flex">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="mb-6 md:w-1/2 md:mb-0 md:pl-10">
                  <div className="w-full p-6 bg-white border-2 border-gray-100 md:max-w-md rounded-xl">
                    <h3 className="mb-2 text-xl font-bold text-gray-900">4. Apply</h3>
                    <p className="text-gray-600">Fill out and submit the application form with your information.</p>
                  </div>
                </div>
              </div>

              <div className="items-center md:flex">
                <div className="flex mb-6 md:w-1/2 md:mb-0 md:pr-10 md:justify-end">
                  <div className="w-full p-6 bg-white border-2 border-gray-100 md:max-w-md rounded-xl">
                    <h3 className="mb-2 text-xl font-bold text-gray-900">5. Wait for the Decision</h3>
                    <p className="text-gray-600">
                      Our team will review your application and get back to you within 2 weeks.
                    </p>
                  </div>
                </div>
                <div className="justify-center hidden md:flex md:w-1/2 md:justify-start">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-500 border-2 border-gray-100 rounded-full">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default ApplicationProcess
