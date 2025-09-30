// import React from "react";
// import PricingCard from "../components/PricingCard";

// const cards = [
//   {
//     title: "CRM Chrome Plugin",
//     sub: "All-in-one Chrome extension",
//     features: [
//       "API Integration",
//       "Webhook Integration",
//       "Follow-Up Funnels",
//       "Deleted Message Recovery",
//       "Automated Chatbots",
//       "Kanban Dashboard",
//       "Schedule WhatsApp Campaigns",
//       "ChatGPT Integration",
//       "Bulk Messaging",
//       "Quick Replies",
//       "Meeting scheduler",
//     ],
//     highlight: false,
//   },
//   {
//     title: "WHMCS",
//     sub: "Perfect for hosting & billing integration",
//     features: [
//       "Unlimited messages",
//       "WhatsApp Web Accounts",
//       "WhatsApp Cloud Accounts",
//       "Bulk Campaigns",
//       "Chatbot",
//       "Message History",
//       "Auto Responder",
//       "Call Responder",
//       "Send button message",
//       "Send list messages",
//       "Send poll message",
//       "Send location message",
//       "Send contact message",
//       "Full API access",
//       "Webhook",
//     ],
//     highlight: true,
//   },
//   {
//     title: "WordPress",
//     sub: "Easy WordPress plugin integration",
//     features: [
//       "Unlimited messages",
//       "WhatsApp Web Accounts",
//       "WhatsApp Cloud Accounts",
//       "Bulk Campaigns",
//       "Chatbot",
//       "Message History",
//       "Auto Responder",
//       "Call Responder",
//       "Send button message",
//       "Send list messages",
//       "Send poll message",
//       "Send location message",
//       "Send contact message",
//       "Full API access",
//       "Webhook",
//     ],
//     highlight: false,
//   },
// ];

// export default function Pricing() {
//   return (
//     <main className="bg-gray-900 text-gray-100 min-h-screen pb-20">
//       <div className="container mx-auto px-4 pt-12">
//         <div className="text-center max-w-2xl mx-auto">
//           <h1 className="text-3xl md:text-4xl font-bold">
//             Take your business to the next level with WhatsApp Business
//           </h1>
//           <p className="mt-3 text-gray-300">
//             Building stronger customer relationships with secure WhatsApp
//             Business tools
//           </p>
//         </div>

//         {/* Cards Section */}
//         <div className="-mt-8 md:-mt-16">
//           <div className="grid gap-6 grid-cols-1 md:grid-cols-3 items-start mt-24">
//             {cards.map((card, idx) => (
//               <PricingCard key={idx} {...card} whatsappNumber="919876543210" />
//             ))}
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

import React, { useState } from "react";
import PricingCard from "../components/PricingCard";

const cards = [
  {
    title: "CRM Chrome Plugin",
    sub: "All-in-one Chrome extension",
    features: [
      "API Integration",
      "Webhook Integration",
      "Follow-Up Funnels",
      "Deleted Message Recovery",
      "Automated Chatbots",
      "Kanban Dashboard",
      "Schedule WhatsApp Campaigns",
      "ChatGPT Integration",
      "Bulk Messaging",
      "Quick Replies",
      "Meeting scheduler",
    ],
    highlight: false,
  },
  {
    title: "WHMCS",
    sub: "Perfect for hosting & billing integration",
    features: [
      "Unlimited messages",
      "WhatsApp Web Accounts",
      "WhatsApp Cloud Accounts",
      "Bulk Campaigns",
      "Chatbot",
      "Message History",
      "Auto Responder",
      "Call Responder",
      "Send button message",
      "Send list messages",
      "Send poll message",
      "Send location message",
      "Send contact message",
      "Full API access",
      "Webhook",
    ],
    highlight: true,
  },
  {
    title: "WordPress",
    sub: "Easy WordPress plugin integration",
    features: [
      "Unlimited messages",
      "WhatsApp Web Accounts",
      "WhatsApp Cloud Accounts",
      "Bulk Campaigns",
      "Chatbot",
      "Message History",
      "Auto Responder",
      "Call Responder",
      "Send button message",
      "Send list messages",
      "Send poll message",
      "Send location message",
      "Send contact message",
      "Full API access",
      "Webhook",
    ],
    highlight: false,
  },
];

// Pricing for different durations
const planPrices = {
  3: "$12",
  6: "$25",
  12: "$50",
};

export default function Pricing() {
  const [activePlan, setActivePlan] = useState("3");

  return (
    <main className="bg-gray-900 text-gray-100 min-h-screen pb-20">
      <div className="container mx-auto px-4 pt-12">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold">
            Take your business to the next level with WhatsApp Business
          </h1>
          <p className="mt-3 text-gray-300">
            Building stronger customer relationships with secure WhatsApp
            Business tools
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-6 mt-10">
          {Object.keys(planPrices).map((key) => (
            <button
              key={key}
              onClick={() => setActivePlan(key)}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition ${
                activePlan === key
                  ? "bg-green-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {key} Months
            </button>
          ))}
        </div>

        {/* Cards Section */}
        <div className="-mt-8 md:-mt-16">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-3 items-start mt-24">
            {cards.map((card, idx) => (
              <PricingCard
                key={idx}
                {...card}
                whatsappNumber="919876543210"
                // Pass selected plan price
                price={planPrices[activePlan]}
                duration={`${activePlan} Months`}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
