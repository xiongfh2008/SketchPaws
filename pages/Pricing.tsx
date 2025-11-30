
import React from 'react';
import { Button } from '../components/ui/Button';
import { PRICING_PACKAGES } from '../constants';
import { Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export const Pricing = () => {
  const { addCredits, user } = useAuth();
  const { t } = useLanguage();

  const handlePurchase = (pkg: typeof PRICING_PACKAGES[0]) => {
    if (!user) {
      // login(); // In new flow we redirect to auth
      window.location.hash = '#/auth';
      return;
    }
    // Simulate Stripe checkout
    const confirmed = window.confirm(`Simulate payment of $${pkg.price} for ${pkg.credits} credits?`);
    if (confirmed) {
      addCredits(pkg.credits, `Purchased ${pkg.name} Package`, 'purchase');
      alert(`Successfully added ${pkg.credits} credits!`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('pricing.title')}</h1>
        <p className="text-xl text-gray-500">{t('pricing.subtitle')}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {PRICING_PACKAGES.map((pkg) => (
          <div key={pkg.id} className={`relative bg-white rounded-2xl shadow-lg border p-8 flex flex-col ${pkg.popular ? 'border-brand-500 ring-2 ring-brand-500 ring-opacity-50' : 'border-gray-200'}`}>
            {pkg.popular && (
              <div className="absolute top-0 right-0 left-0 -mt-4 flex justify-center">
                <span className="bg-brand-500 text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full shadow-sm">
                  {t('pricing.popular')}
                </span>
              </div>
            )}
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-extrabold text-gray-900">${pkg.price}</span>
              </div>
              <p className="mt-2 text-brand-600 font-semibold">{pkg.credits} {t('pricing.credits')}</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2 rtl:mr-0 rtl:ml-2" />
                {t('pricing.feature1')}
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2 rtl:mr-0 rtl:ml-2" />
                {t('pricing.feature2')}
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-500 mr-2 rtl:mr-0 rtl:ml-2" />
                {t('pricing.feature3')}
              </li>
            </ul>

            <Button onClick={() => handlePurchase(pkg)} variant={pkg.popular ? 'primary' : 'outline'} className="w-full">
              {t('pricing.buyNow')}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
