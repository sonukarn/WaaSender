import React from "react";
import { motion } from "framer-motion";

export default function PlanCard({
  title,
  monthly,
  months,
  features = [],
  recommended = false,
  onSubscribe,
}) {
  const discountMultiplier = months === 12 ? 0.85 : months === 6 ? 0.92 : 1; // example discounts
  const effectiveMonthly = (monthly * discountMultiplier).toFixed(2);
  const total = (effectiveMonthly * months).toFixed(2);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`rounded-lg p-6 border ${
        recommended
          ? "bg-gradient-to-tr from-neutral-800 to-neutral-700 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold">{title}</h4>
        {recommended && (
          <span className="text-xs px-2 py-1 rounded bg-yellow-400 text-black">
            Popular
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-3xl font-bold">{`$${effectiveMonthly} / mo`}</div>
        <div className="text-sm opacity-80 mt-1">{`${months} months — Total: $${total}`}</div>
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f, i) => (
          <li key={i} className="flex gap-2 items-start">
            <span className="w-5 h-5 flex items-center justify-center text-xs rounded bg-black/10">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={() => onSubscribe?.(months)}
        className={`mt-5 w-full py-2 rounded ${
          recommended ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        Subscribe
      </button>
    </motion.div>
  );
}
