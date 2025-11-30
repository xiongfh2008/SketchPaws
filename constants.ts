
import { PricingPackage } from './types';

export const APP_NAME = "SketchPaws";

export const PRICING_PACKAGES: PricingPackage[] = [
  { id: 'starter', name: 'Starter', price: 9.9, credits: 30 },
  { id: 'pro', name: 'Pro', price: 19.9, credits: 80, popular: true },
  { id: 'ultimate', name: 'Ultimate', price: 39.9, credits: 180 },
];

export const MOCK_GALLERY = [
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80", // Dog
  "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=400&q=80", // Cat
  "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80", // Dog 2
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80", // Cat 2
  "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=400&q=80", // Dog 3
  "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80", // Cat 3
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=400&q=80", // Dog 4
  "https://images.unsplash.com/photo-1495360019602-e00d51952ad7?auto=format&fit=crop&w=400&q=80", // Cat 4
];

export const COST_TABLE = {
  NORMAL_GEN: 1,
  HD_GEN: 2,
  HAND_DRAWN: 15
};
