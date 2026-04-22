"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-xl p-12 max-w-4xl text-center">
        {/* Company Branding */}
        <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">
          HR-APP Portal
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Manage employees, leaves, payroll and more — all in one place.
        </p>

        {/* Hero Image Placeholder */}
        <div className="mb-8">
          <div className="h-48 bg-gradient-to-r from-blue-300 to-purple-300 rounded-lg shadow-inner flex items-center justify-center">
            <span className="text-2xl font-semibold text-white">
              Welcome to HR Department
            </span>
          </div>
        </div>

        {/* Sign In Button */}
        <button
          onClick={() => router.push("/leaves")}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xl font-bold px-8 py-4 rounded-lg shadow-lg hover:scale-105 transition-transform"
        >
          Sign In to Continue
        </button>

        {/* Footer */}
        <div className="mt-10 text-gray-500 text-sm">
          © 2026 HR-APP | Powered by Next.js + Tailwind CSS
        </div>
      </div>
    </div>
  );
}
