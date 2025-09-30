import React from "react";
import { motion } from "framer-motion";
export default function PricingCard({
  title,
  sub,
  features = [],
  highlight = false,
  whatsappNumber = "9667987233",
  price,
  duration,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-lg p-6 shadow-lg transition ${
        highlight
          ? "bg-gradient-to-tr from-gray-800 to-gray-700 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold">{title}</h3>
        {sub && <p className="text-sm opacity-80 mt-1">{sub}</p>}
      </div>

      {/* Price */}
      {price && (
        <p className="text-3xl font-bold mb-4">
          {price} <span className="text-sm font-medium">/ {duration}</span>
        </p>
      )}

      {/* Features */}
      <ul className="space-y-2 text-sm mb-6">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2">
            <span
              className={`w-5 h-5 flex items-center justify-center rounded text-xs ${
                highlight ? "bg-white/20" : "bg-gray-200"
              }`}
            >
              ✓
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {/* WhatsApp Contact Button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`block text-center w-full py-2 rounded font-semibold ${
          highlight
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-green-600 text-white hover:bg-green-700"
        }`}
      >
        Contact
      </a>
    </motion.div>
  );
}
