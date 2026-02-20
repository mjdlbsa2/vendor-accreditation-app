'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation Header */}
      <header className="bg-white shadow">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">VA</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">
                Vendor Accreditation
              </h1>
            </div>
            <div className="flex gap-4">
              <Link href="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Vendor Accreditation & Compliance Management
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A comprehensive system for evaluating vendors, tracking certifications,
            managing assessments, and maintaining detailed compliance documentation.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register" className="btn btn-primary text-lg px-8 py-3">
              Get Started
            </Link>
            <Link href="#features" className="btn btn-secondary text-lg px-8 py-3">
              Learn More
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="text-3xl mb-4">👥</div>
            <h3 className="text-lg font-semibold mb-2">Vendor Management</h3>
            <p className="text-gray-600">
              Create and manage comprehensive vendor profiles with detailed information and history.
            </p>
          </div>

          <div className="card">
            <div className="text-3xl mb-4">📜</div>
            <h3 className="text-lg font-semibold mb-2">Certification Tracking</h3>
            <p className="text-gray-600">
              Track vendor certifications, credentials, and renewal dates with automatic reminders.
            </p>
          </div>

          <div className="card">
            <div className="text-3xl mb-4">⭐</div>
            <h3 className="text-lg font-semibold mb-2">Assessment Scoring</h3>
            <p className="text-gray-600">
              Comprehensive evaluation with weighted criteria and intelligent accreditation decisions.
            </p>
          </div>

          <div className="card">
            <div className="text-3xl mb-4">📁</div>
            <h3 className="text-lg font-semibold mb-2">Document Management</h3>
            <p className="text-gray-600">
              Upload and manage compliance documents with expiry tracking and version control.
            </p>
          </div>

          <div className="card">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-lg font-semibold mb-2">Reporting & Analytics</h3>
            <p className="text-gray-600">
              Generate insights and reports on vendor performance and accreditation status.
            </p>
          </div>

          <div className="card">
            <div className="text-3xl mb-4">🔐</div>
            <h3 className="text-lg font-semibold mb-2">Audit Trail</h3>
            <p className="text-gray-600">
              Complete history of all changes with role-based access control and accountability.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-blue-600 text-white rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg mb-8 opacity-90">
            Join us in streamlining your vendor accreditation process
          </p>
          <Link href="/register" className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100">
            Create Account Today
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center text-sm">
            © 2024 Vendor Accreditation System by Concepcion Industrial Corporation
          </p>
        </div>
      </footer>
    </div>
  );
}
