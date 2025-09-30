// src/pages/Home.jsx
import React, { useState } from "react";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import IntegrationCard from "../components/IntegrationCard";
import PricingCard from "../components/PricingCard";
import CTASection from "../components/CTASection";
import { FEATURES } from "../data/features";
import { INTEGRATIONS } from "../data/integrations";
import { PRICING_TIERS } from "../data/pricing";

export default function Home() {
  const [billing, setBilling] = useState("monthly");

  return (
    <>
      <Hero />

      <section id="features" className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold mb-6">Features</h2>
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
      </section>

      <section
        id="integrations"
        className="max-w-7xl mx-auto px-6 lg:px-8 py-16"
      >
        <h2 className="text-2xl font-semibold mb-6">Integrations</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {INTEGRATIONS.map((i) => (
            <IntegrationCard key={i.id} name={i.name} />
          ))}
        </div>
      </section>

      {/* <section id="pricing" className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">Pricing</h2>
          <div className="bg-gray-100 p-2 rounded-full flex gap-2">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-3 py-1 rounded-full ${
                billing === "monthly" ? "bg-white shadow" : ""
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("yearly")}
              className={`px-3 py-1 rounded-full ${
                billing === "yearly" ? "bg-white shadow" : ""
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {PRICING_TIERS.map((t) => (
            <PricingCard key={t.id} tier={t} billing={billing} />
          ))}
        </div>
      </section> */}

      <CTASection />
    </>
  );
}
