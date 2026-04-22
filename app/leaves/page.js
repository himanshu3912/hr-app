"use client";
import { useState } from "react";

export default function LeavesPage() {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ reason: "", description: "", from: "", to: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRequest = { id: Date.now(), ...form, status: "Pending" };
    setRequests([...requests, newRequest]);
    setForm({ reason: "", description: "", from: "", to: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-10">
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-lg p-8">
        <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-8">
          Leave Application Portal
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold text-lg text-gray-700">Reason</label>
            <input
              type="text"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              className="border-2 border-blue-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-lg text-gray-700">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border-2 border-purple-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-purple-500"
              rows="4"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold text-lg text-gray-700">From Date</label>
              <input
                type="date"
                value={form.from}
                onChange={(e) => setForm({ ...form, from: e.target.value })}
                className="border-2 border-pink-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-lg text-gray-700">To Date</label>
              <input
                type="date"
                value={form.to}
                onChange={(e) => setForm({ ...form, to: e.target.value })}
                className="border-2 border-pink-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-bold py-3 rounded-lg shadow-lg hover:scale-105 transition-transform"
          >
            Submit Leave Request
          </button>
        </form>

        {/* Requests List */}
        <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-4">My Leave Requests</h2>
        <ul className="space-y-4">
          {requests.map((req) => (
            <li
              key={req.id}
              className="border-2 border-gray-200 p-5 rounded-lg bg-gradient-to-r from-yellow-50 to-yellow-100 shadow-md flex justify-between items-center"
            >
              <div>
                <p className="font-bold text-lg text-blue-700">{req.reason}</p>
                <p className="text-gray-600">{req.description}</p>
                <p className="text-sm text-gray-500">From: {req.from} → To: {req.to}</p>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-white font-semibold ${
                  req.status === "Pending" ? "bg-yellow-500" : "bg-green-600"
                }`}
              >
                {req.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
