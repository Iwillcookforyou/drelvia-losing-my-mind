/*
  # Update Courses for CloudMart

  1. Changes
    - Delete existing courses
    - Add 3 main core courses (SMMA, Amazon FBA, Dropshipping)
    - Add 1 subtle bonus course for ads

  2. Courses
    - Complete SMMA Mastery (featured, core)
    - Amazon FBA Blueprint (featured, core)
    - Dropshipping Empire (featured, core)
    - Agency Scaling Secrets (subtle ad, not featured)
*/

DELETE FROM courses;

INSERT INTO courses (title, description, category, price, instructor, duration, level, students_enrolled, rating, is_featured, features, image_url) VALUES
('Complete SMMA Mastery', 'Master client acquisition, Facebook & Instagram ads, and scale your agency to 6-figures. Learn proven frameworks that work in 2024 and beyond.', 'SMMA', 497, 'Marcus Johnson', '8 weeks', 'Intermediate', 2847, 4.8, true, '["Client Acquisition Playbook", "Advanced Facebook & Instagram Ads", "Agency Operations", "Sales & Closing", "Systems & Automation", "Lifetime Support"]'::jsonb, 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop'),
('Amazon FBA Blueprint', 'Complete step-by-step guide to building a profitable Amazon business. Product research, sourcing, launch strategy, and scaling to $10K+ monthly revenue.', 'Amazon FBA', 397, 'Sarah Chen', '6 weeks', 'Beginner', 3521, 4.9, true, '["Product Research Framework", "Supplier Negotiation", "Amazon SEO & PPC", "Launch Strategy", "Inventory Management", "Private Mastermind Group"]'::jsonb, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'),
('Dropshipping Empire', 'Build a 7-figure dropshipping business from scratch. Learn product research, store optimization, and Facebook ads that actually convert.', 'Dropshipping', 297, 'Alex Rivera', '5 weeks', 'Beginner', 4192, 4.7, true, '["Winning Product Research", "Shopify Store Optimization", "Facebook & TikTok Ads", "Copywriting That Converts", "Supplier Relations", "Email Marketing"]'::jsonb, 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&h=600&fit=crop'),
('Agency Scaling Secrets', 'Advanced tactics to scale your agency from $10K to $100K monthly. Delegation, hiring, and enterprise client acquisition.', 'SMMA', 597, 'Marcus Johnson', '6 weeks', 'Advanced', 456, 4.6, false, '["Team Building & Hiring", "Client Management Systems", "Enterprise Sales", "Marketing Automation", "Advanced Pricing Strategies", "1-on-1 Strategy Calls"]'::jsonb, 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop');
