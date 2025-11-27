/*
  # Create Courses E-commerce Schema

  1. New Tables
    - `courses`
      - `id` (uuid, primary key)
      - `title` (text) - Course title
      - `description` (text) - Course description
      - `category` (text) - SMMA, Amazon FBA, or Dropshipping
      - `price` (numeric) - Course price
      - `image_url` (text) - Course thumbnail image
      - `features` (jsonb) - Array of course features
      - `instructor` (text) - Instructor name
      - `duration` (text) - Course duration
      - `level` (text) - Beginner, Intermediate, Advanced
      - `students_enrolled` (integer) - Number of students
      - `rating` (numeric) - Average rating
      - `is_featured` (boolean) - Featured course flag
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `purchases`
      - `id` (uuid, primary key)
      - `user_email` (text) - Buyer email
      - `course_id` (uuid, foreign key)
      - `amount` (numeric) - Purchase amount
      - `status` (text) - pending, completed, failed
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access for courses
    - Authenticated users can view their own purchases
    - Only admins can manage courses (for now, no admin check implemented)

  3. Important Notes
    - Courses are publicly viewable to showcase products
    - Purchases require authentication for security
    - Features stored as JSONB for flexibility
*/

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('SMMA', 'Amazon FBA', 'Dropshipping')),
  price numeric NOT NULL CHECK (price >= 0),
  image_url text DEFAULT '',
  features jsonb DEFAULT '[]'::jsonb,
  instructor text NOT NULL,
  duration text NOT NULL,
  level text NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  students_enrolled integer DEFAULT 0,
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email text NOT NULL,
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  amount numeric NOT NULL CHECK (amount >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Courses are viewable by everyone"
  ON courses FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Purchases are viewable by owner"
  ON purchases FOR SELECT
  TO authenticated
  USING (auth.jwt()->>'email' = user_email);

CREATE POLICY "Anyone can create a purchase"
  ON purchases FOR INSERT
  TO public
  WITH CHECK (true);

INSERT INTO courses (title, description, category, price, instructor, duration, level, students_enrolled, rating, is_featured, features, image_url) VALUES
('Complete SMMA Mastery', 'Master the art of Social Media Marketing Agency. Learn how to acquire clients, deliver results, and scale your agency to 6-figures and beyond.', 'SMMA', 497, 'Marcus Johnson', '8 weeks', 'Intermediate', 2847, 4.8, true, '["Client Acquisition Strategies", "Facebook & Instagram Ads", "Agency Operations & Scaling", "Sales Calls & Closing", "Niche Selection", "Lifetime Updates"]'::jsonb, 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'),
('Amazon FBA Blueprint', 'Complete guide to building a profitable Amazon FBA business. From product research to launching and scaling your first product to $10K/month.', 'Amazon FBA', 397, 'Sarah Chen', '6 weeks', 'Beginner', 3521, 4.9, true, '["Product Research Methods", "Supplier Negotiation", "Amazon SEO & PPC", "Launch Strategies", "Inventory Management", "Private Community Access"]'::jsonb, 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg'),
('Dropshipping Empire', 'Build a 7-figure dropshipping business from scratch. Learn winning product research, store optimization, and Facebook ads that convert.', 'Dropshipping', 297, 'Alex Rivera', '5 weeks', 'Beginner', 4192, 4.7, true, '["Winning Product Research", "Shopify Store Setup", "Facebook Ads Mastery", "TikTok Marketing", "Email Marketing", "Supplier Relations"]'::jsonb, 'https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg'),
('Advanced SMMA Scaling', 'Take your agency from $10K to $100K/month. Advanced strategies for hiring, systems, and exponential growth.', 'SMMA', 997, 'Marcus Johnson', '10 weeks', 'Advanced', 892, 4.9, false, '["Team Building & Hiring", "Advanced Automation", "Enterprise Client Acquisition", "Agency Systems", "White Label Services", "1-on-1 Coaching Calls"]'::jsonb, 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg'),
('Amazon PPC Masterclass', 'Advanced Amazon advertising strategies to maximize ROI and dominate your niche with PPC campaigns.', 'Amazon FBA', 247, 'David Park', '4 weeks', 'Advanced', 1456, 4.6, false, '["Campaign Structure", "Keyword Research", "Bid Optimization", "Sponsored Brands", "DSP Advertising", "Analytics & Tracking"]'::jsonb, 'https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg'),
('Dropshipping with TikTok Ads', 'Leverage TikTok algorithm to find viral products and scale them to $1M+ with organic and paid strategies.', 'Dropshipping', 347, 'Emma Thompson', '4 weeks', 'Intermediate', 2134, 4.8, false, '["TikTok Organic Growth", "TikTok Ads Manager", "Viral Content Creation", "Influencer Partnerships", "Product Testing Framework", "Case Studies"]'::jsonb, 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg');
