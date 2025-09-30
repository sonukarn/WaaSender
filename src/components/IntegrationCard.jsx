// src/components/IntegrationCard.jsx
import React from "react";

export default function IntegrationCard({ name }) {
  return (
    <div className="p-4 border rounded-lg bg-white hover:shadow transition">
      <div className="font-medium">{name}</div>
      <div className="text-sm text-gray-500">Click to learn more</div>
    </div>
  );
}
