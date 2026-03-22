import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Medical Dashboard</h1>
            <p className="text-xl text-gray-600 mb-8">Manage your medical tests, categories, and units</p>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Medical Tests Card */}
          <Link href="/dashboard/medicaltests">
            <div className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 p-8 cursor-pointer border border-gray-200 hover:border-blue-400">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Medical Tests</h3>
              <p className="text-gray-600">View and manage all medical tests in the system</p>
            </div>
          </Link>

          {/* Test Categories Card */}
          <Link href="/dashboard/testcategories">
            <div className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 p-8 cursor-pointer border border-gray-200 hover:border-blue-400">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Test Categories</h3>
              <p className="text-gray-600">Organize and manage test categories</p>
            </div>
          </Link>

          {/* UOM Card */}
          <Link href="/dashboard/uom">
            <div className="bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 p-8 cursor-pointer border border-gray-200 hover:border-blue-400">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h3m-3 0h-3v-2m0-4h12a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Units of Measurement</h3>
              <p className="text-gray-600">Define and manage measurement units</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
