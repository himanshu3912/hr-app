"use client";
import { useState } from "react";

export default function Slider() {
  const slides = [
    { id: 1, text: "Welcome to HR Portal", color: "bg-blue-500" },
    { id: 2, text: "Manage Employees Easily", color: "bg-purple-500" },
    { id: 3, text: "Track Leaves & Payroll", color: "bg-pink-500" },
  ];

  const [current, setCurrent] = useState(0);

  return (
    <div className="relative w-full h-56 overflow-hidden rounded-lg shadow-xl mb-8">
      <div className={`flex items-center justify-center h-full text-white text-3xl font-bold ${slides[current].color}`}>
        {slides[current].text}
      </div>
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-4 h-4 rounded-full ${current === index ? "bg-white" : "bg-gray-400"}`}
          ></button>
        ))}
      </div>
    </div>
  );
}
