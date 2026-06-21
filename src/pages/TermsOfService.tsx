import React from 'react';

export const TermsOfService = () => {
  return (
    <div className="pt-32 pb-20 px-4 md:px-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-invert max-w-none text-gray-400 space-y-6">
        <p className="text-xl text-gray-200">Last updated: June 21, 2026</p>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">1. Agreement to Terms</h2>
          <p>By accessing our website at LUMINA, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
          <p>Permission is granted to temporarily download one copy of the materials (information or software) on LUMINA's website for personal, non-commercial transitory viewing only.</p>
          <p className="mt-4">This is the grant of a license, not a transfer of title, and under this license you may not:</p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li>modify or copy the materials;</li>
            <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
            <li>attempt to decompile or reverse engineer any software contained on LUMINA's website;</li>
            <li>remove any copyright or other proprietary notations from the materials; or</li>
            <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">3. Disclaimer</h2>
          <p>The materials on LUMINA's website are provided on an 'as is' basis. LUMINA makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
        </section>

        <div className="p-6 bg-accent/10 border border-accent/20 rounded-2xl mt-12 text-sm">
          <p className="font-bold text-white mb-2">DEMO DISCLAIMER</p>
          <p>This is a demo streaming platform. No real service contracts are being entered into. These terms are for architectural demonstration only.</p>
        </div>
      </div>
    </div>
  );
};
