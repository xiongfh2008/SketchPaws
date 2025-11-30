import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
}

export const SEO: React.FC<SEOProps> = ({ title, description }) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | SketchPaws`;

    // Update Meta Description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || "Transform pet photos into artistic sketches using AI.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = description || "Transform pet photos into artistic sketches using AI.";
      document.head.appendChild(meta);
    }
  }, [title, description]);

  return null;
};