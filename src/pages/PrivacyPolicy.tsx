import React from 'react';

export const PrivacyPolicy = () => {
  return (
    <div className="pt-32 pb-20 px-4 md:px-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-invert max-w-none text-gray-400 space-y-6">
        <p className="text-xl text-gray-200">Last updated: June 21, 2026</p>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
          <p>Welcome to LUMINA. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">2. Data We Collect</h2>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li><strong>Identity Data:</strong> first name, last name, username or similar identifier, and date of birth.</li>
            <li><strong>Contact Data:</strong> email address.</li>
            <li><strong>Technical Data:</strong> internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform.</li>
            <li><strong>Usage Data:</strong> information about how you use our website, products and services.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Data</h2>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
            <li>Where it is necessary for our legitimate interests and your interests and fundamental rights do not override those interests.</li>
            <li>Where we need to comply with a legal obligation.</li>
          </ul>
        </section>

        <div className="p-6 bg-accent/10 border border-accent/20 rounded-2xl mt-12 text-sm">
          <p className="font-bold text-white mb-2">DEMO DISCLAIMER</p>
          <p>This is a demo streaming platform. No real personal data is being processed for commercial purposes. This policy is for architectural demonstration only.</p>
        </div>
      </div>
    </div>
  );
};
