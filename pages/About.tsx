import React from 'react';
import { SEO } from '../components/SEO';
import { Heart, Users, Palette } from 'lucide-react';

export const About = () => {
  return (
    <>
      <SEO title="About Us" description="Learn about the team behind SketchPaws and our mission to bring pet art to everyone." />
      <div className="bg-white">
        {/* Header */}
        <div className="bg-brand-50 py-20 text-center">
            <div className="max-w-7xl mx-auto px-4">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">About SketchPaws</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">We blend cutting-edge AI technology with artistic soul to celebrate the bond between humans and their pets.</p>
            </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
            
            {/* Story */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
                <div className="prose prose-lg text-gray-600">
                    <p>
                        SketchPaws began with a simple observation: every pet owner has hundreds of photos on their phone, but very few have a piece of art that truly captures their pet's personality. Custom pet portraits have traditionally been expensive and time-consuming.
                    </p>
                    <p className="mt-4">
                        We asked ourselves: "What if we could use technology to make high-quality pet art accessible to everyone, instantly?"
                    </p>
                    <p className="mt-4">
                        Today, SketchPaws serves thousands of pet lovers around the world. We offer the best of both worlds: instant AI-generated sketches for fun and sharing, and a marketplace for professional human artists for those special, timeless masterpieces.
                    </p>
                </div>
            </section>

            {/* Values */}
            <section className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 rounded-2xl bg-gray-50">
                    <Heart className="w-10 h-10 text-brand-500 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2">Love for Pets</h3>
                    <p className="text-sm text-gray-500">We treat every uploaded photo with the respect a family member deserves.</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-gray-50">
                    <Palette className="w-10 h-10 text-brand-500 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2">Artistic Integrity</h3>
                    <p className="text-sm text-gray-500">Whether AI or Hand-Drawn, we strive for aesthetic excellence.</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-gray-50">
                    <Users className="w-10 h-10 text-brand-500 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2">Community First</h3>
                    <p className="text-sm text-gray-500">We support a network of talented artists and happy pet owners.</p>
                </div>
            </section>

        </div>
      </div>
    </>
  );
};