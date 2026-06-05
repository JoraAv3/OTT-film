import React from 'react';

export const PrivacyPolicy = () => {
  return (
    <div className="pt-32 pb-20 px-4 md:px-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
        <p className="text-lg text-accent font-semibold">Demo Platform Disclaimer: This is a fictional project for demonstration purposes.</p>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">1. Data We Collect</h2>
          <p>LUMINA collects minimal personal data necessary for the operation of the service, including email addresses and watch history for recommendations.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Data</h2>
          <p>Your data is used to provide access to the platform, personalize your experience, and process subscriptions (mocked in this demo).</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. Cookies</h2>
          <p>We use essential cookies for authentication and performance. You can manage your preferences through the cookie banner.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">4. Your Rights</h2>
          <p>Under GDPR and other regulations, you have the right to access, rectify, or delete your personal data. Contact our demo support for requests.</p>
        </section>
      </div>
    </div>
  );
};
