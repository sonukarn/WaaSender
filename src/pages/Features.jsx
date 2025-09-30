// src/pages/Features.jsx
import React from "react";
import FeatureCard from "../components/FeatureCard";
import { FEATURES } from "../data/features";

export default function Features() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold mb-8">Features</h1>
      <p className="text-gray-600 mb-12 max-w-2xl">
        Everything you need to grow your business on WhatsApp — from bulk
        messaging to advanced chatbots.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((f) => (
          <FeatureCard
            key={f.id}
            iconName={f.iconName}
            title={f.title}
            desc={f.desc}
          />
        ))}
      </div>
    </div>
  );
}
