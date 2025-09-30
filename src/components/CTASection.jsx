// src/components/CTASection.jsx
import React from "react";

export default function CTASection() {
  return (
    <section className="bg-indigo-600 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-semibold">
            Start sending unlimited WhatsApp messages today 🚀
          </h3>
          <p className="text-sm text-indigo-100 mt-1">
            Book a demo or try free — we’ll help you onboard quickly.
          </p>
        </div>
        <div className="flex gap-3">
          <a className="px-4 py-2 bg-white text-indigo-600 rounded-md">
            Start Free Trial
          </a>
          <a className="px-4 py-2 border border-white rounded-md">Book Demo</a>
        </div>
      </div>
    </section>
  );
}
