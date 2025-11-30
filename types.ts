
export interface User {
  id: string;
  email: string;
  name: string;
  credits: number;
  isAdmin?: boolean;
  provider?: string;
  avatar_url?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number; // Positive for add, negative for deduct
  type: 'purchase' | 'usage' | 'refund' | 'bonus';
  description: string;
  timestamp: number;
}

export enum SketchStyle {
  PENCIL = 'Pencil Sketch',
  CHARCOAL = 'Charcoal Sketch',
  INK = 'Ink Illustration',
  WATERCOLOR = 'Watercolor Style',
  SCRATCHY_INK = 'Scratchy Ink',
  ROUGH_COLOR = 'Rough Color Sketch',
  CLASSIC_COMIC = 'Classic Comic Strip'
}

export enum Resolution {
  NORMAL = 'Normal (1 Credit)',
  HD = 'HD (2 Credits)'
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '9:16',
  LANDSCAPE = '16:9',
  TABLET = '3:4'
}

export interface AiTask {
  id: string;
  userId: string;
  imageUrl: string; // URL from Supabase Storage
  resultUrl?: string; // URL from Supabase Storage
  style: SketchStyle;
  resolution: Resolution;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: number;
  cost: number;
  customPrompt?: string;
}

export interface HandDrawnOrder {
  id: string;
  userId: string;
  imageUrl: string;
  style: string;
  requirements: string;
  status: 'pending' | 'assigned' | 'drawing' | 'shipped';
  resultUrl?: string;
  createdAt: number;
  cost: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  credits: number;
  popular?: boolean;
}

export type NotificationType = 'success' | 'error' | 'info';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
}

export interface Feedback {
  id: string;
  userId?: string;
  type: 'bug' | 'feature' | 'other';
  message: string;
  createdAt: number;
}
