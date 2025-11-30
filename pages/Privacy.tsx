import React from 'react';
import { SEO } from '../components/SEO';

export const Privacy = () => {
  return (
    <>
      <SEO title="Privacy Policy" />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-blue max-w-none text-gray-600 space-y-8">
            <section>
                <h2 className="text-xl font-bold text-gray-900">1. Data Collection</h2>
                <p>We collect information you provide directly to us, including:</p>
                <ul className="list-disc pl-5">
                    <li>Account information (name, email)</li>
                    <li>Uploaded images (for processing purposes)</li>
                    <li>Transaction history</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900">2. How We Use Your Images</h2>
                <p>Images uploaded to SketchPaws are processed temporarily to generate your requested artwork. <strong>We do not use your personal photos to train our public AI models.</strong> Generated images are stored to allow you to view and download them from your dashboard.</p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900">3. Cookies and Local Storage</h2>
                <p>We use local storage and cookies to maintain your login session and save your preferences (such as language settings). This allows for a seamless user experience.</p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900">4. Third-Party Services</h2>
                <p>We may use third-party providers for specific services:</p>
                <ul className="list-disc pl-5">
                    <li>Payment processing (e.g., Stripe)</li>
                    <li>AI processing (e.g., Google Gemini API)</li>
                </ul>
                <p>These partners adhere to strict data protection standards.</p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900">5. Contact Us</h2>
                <p>If you have questions about this policy, please contact us at privacy@sketchpaws.demo.</p>
            </section>

             <p className="text-sm text-gray-400 mt-12">Last Updated: October 24, 2023</p>
        </div>
      </div>
    </>
  );
};