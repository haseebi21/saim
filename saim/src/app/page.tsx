// src/app/page.tsx
"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center px-6">
      {/* Heading Section */}
      <h1 className="text-4xl font-bold text-green-700 mb-4 text-center">
        Fertilizers Information
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-8">
        Fertilizers are natural or synthetic substances that provide essential
        nutrients to plants. They help increase soil fertility and boost crop
        yields, playing a vital role in modern agriculture.
      </p>

      {/* Types Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">
            Organic Fertilizers
          </h2>
          <p className="text-gray-600">
            Made from natural materials like compost, manure, and bone meal.
            They improve soil health and provide long-term nutrition.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">
            Inorganic Fertilizers
          </h2>
          <p className="text-gray-600">
            These are chemical-based fertilizers like urea, ammonium nitrate,
            and superphosphate. They provide quick nutrients to plants.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">
            Bio-Fertilizers
          </h2>
          <p className="text-gray-600">
            Contain living microorganisms that help fix nitrogen, solubilize
            phosphorus, and promote plant growth naturally.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm">
        © 2025 Fertilizer Info | All Rights Reserved
      </footer>
    </main>
  );
};

export default Home;
