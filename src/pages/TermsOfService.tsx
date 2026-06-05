import React from 'react';

export const TermsOfService = () => {
  return (
    <div className="pt-32 pb-20 px-4 md:px-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-invert max-w-none text-gray-300 space-y-6">
        <p className="text-lg text-accent font-semibold">Demo Platform Disclaimer: This is a fictional project for demonstration purposes.</p>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
          <p>By using LUMINA, you agree to these fictional terms of service. This platform is for demonstration only and does not provide real commercial content.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">2. Usage Rules</h2>
          <p>Users are prohibited from attempting to download or redistribute the test media provided on this platform. Access is limited to personal, non-commercial use.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. Subscriptions</h2>
          <p>Subscription plans shown are part of the UI/UX demonstration. No real payments are processed, and no commercial licenses are granted.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">4. Limitation of Liability</h2>
          <p>LUMINA is provided "as is" without any warranties. We are not responsible for any issues arising from the use of this demo application.</p>
        </section>
      </div>
    </div>
  );
};
