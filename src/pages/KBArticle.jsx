// src/pages/KBArticle.jsx
import React from "react";

export default function KBArticle() {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold mb-6">Knowledge Base</h1>
      <p className="text-gray-600 mb-12">
        Helpful articles and setup guides for APIs, integrations, and features.
      </p>

      <article className="prose max-w-none">
        <h2>Getting Started with API</h2>
        <p>
          Our API allows you to send, receive, and manage WhatsApp messages
          programmatically.
        </p>
        <h3>Authentication</h3>
        <p>Use your API key from the dashboard. Example request:</p>
        <pre>{`curl -X POST https://api.waasender.example/send \\
  -H 'Authorization: Bearer <your_api_key>' \\
  -d '{ "to": "9199999999", "message": "Hello!" }'`}</pre>
      </article>
    </div>
  );
}
