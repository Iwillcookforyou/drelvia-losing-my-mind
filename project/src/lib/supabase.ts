import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface PricingPackage {
  name: 'Basic' | 'Pro' | 'Premium';
  price: number;
  features: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'SMMA' | 'Amazon FBA' | 'Dropshipping';
  price: number;
  image_url: string;
  features: string[];
  packages: PricingPackage[];
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  students_enrolled: number;
  rating: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  course: Course;
  selectedPackage: PricingPackage;
}

export interface Purchase {
  id: string;
  user_email: string;
  course_id: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}
