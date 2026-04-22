"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
        <h1 className="text-3xl font-extrabold tracking-wide">HR-APP</h1>
        <nav className="space-x-8 text-lg font-semibold">
          <Link href="/" className="hover:text-yellow-300">Home</Link>
          <Link href="/dashboard" className="hover:text-yellow-300">Dashboard</Link>
          <Link href="/employees" className="hover:text-yellow-300">Employees</Link>
          <Link href="/leaves" className="hover:text-yellow-300">Leaves</Link>
          <Link href="/payroll" className="hover:text-yellow-300">Payroll</Link>
        </nav>
      </div>
    </header>
  );
}
