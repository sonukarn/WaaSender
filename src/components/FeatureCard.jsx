// src/components/FeatureCard.jsx
import React from "react";
import * as Icons from "lucide-react";

export default function FeatureCard({ iconName, title, desc }) {
  const Icon = Icons[iconName] || Icons.Zap;
  return (
    <div className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition">
      <div className="flex gap-3 items-start">
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
          <Icon size={20} />
        </div>
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-sm text-gray-600 mt-1">{desc}</p>
        </div>
      </div>
    </div>
  );
}
