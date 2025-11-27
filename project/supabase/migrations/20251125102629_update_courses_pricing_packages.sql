/*
  # Update Courses with Pricing Packages

  1. Changes
    - Remove the bonus course (Agency Scaling Secrets)
    - Add pricing packages for each course (Basic $500, Pro $1000, Premium $1500)
    - Update courses table structure to support multiple pricing tiers

  2. New Structure
    - Each course will have 3 pricing packages with different features
    - Packages: Basic, Pro, Premium
*/

-- Delete the bonus course
DELETE FROM courses WHERE title = 'Agency Scaling Secrets';

-- Update existing courses with package pricing
UPDATE courses SET price = 500 WHERE title = 'Complete SMMA Mastery';
UPDATE courses SET price = 500 WHERE title = 'Amazon FBA Blueprint';
UPDATE courses SET price = 500 WHERE title = 'Dropshipping Empire';

-- Add packages column to courses table if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'courses' AND column_name = 'packages'
  ) THEN
    ALTER TABLE courses ADD COLUMN packages jsonb DEFAULT '[]'::jsonb;
  END IF;
END $$;

-- Update SMMA course with packages
UPDATE courses 
SET packages = '[
  {
    "name": "Basic",
    "price": 500,
    "features": [
      "Full course access",
      "Client Acquisition Framework",
      "Facebook & Instagram Ads basics",
      "Email support",
      "Course completion certificate"
    ]
  },
  {
    "name": "Pro",
    "price": 1000,
    "features": [
      "Everything in Basic",
      "Advanced Ad Strategies",
      "Sales scripts & templates",
      "Agency Systems & Automation",
      "Private community access",
      "Monthly group Q&A calls"
    ]
  },
  {
    "name": "Premium",
    "price": 1500,
    "features": [
      "Everything in Pro",
      "1-on-1 strategy call",
      "Done-for-you templates",
      "Contract templates",
      "Priority support",
      "Lifetime updates & new modules"
    ]
  }
]'::jsonb
WHERE title = 'Complete SMMA Mastery';

-- Update Amazon FBA course with packages
UPDATE courses 
SET packages = '[
  {
    "name": "Basic",
    "price": 500,
    "features": [
      "Full course access",
      "Product Research methods",
      "Supplier sourcing basics",
      "Amazon listing setup",
      "Email support"
    ]
  },
  {
    "name": "Pro",
    "price": 1000,
    "features": [
      "Everything in Basic",
      "Advanced product research tools",
      "Amazon PPC strategies",
      "Inventory management system",
      "Private community access",
      "Weekly Q&A sessions"
    ]
  },
  {
    "name": "Premium",
    "price": 1500,
    "features": [
      "Everything in Pro",
      "Personal product analysis",
      "Supplier negotiation scripts",
      "Launch checklist & templates",
      "Priority support",
      "Direct mentor access"
    ]
  }
]'::jsonb
WHERE title = 'Amazon FBA Blueprint';

-- Update Dropshipping course with packages
UPDATE courses 
SET packages = '[
  {
    "name": "Basic",
    "price": 500,
    "features": [
      "Full course access",
      "Product research framework",
      "Shopify store setup",
      "Basic Facebook ads",
      "Email support"
    ]
  },
  {
    "name": "Pro",
    "price": 1000,
    "features": [
      "Everything in Basic",
      "Winning product database",
      "Advanced ad creatives",
      "Email marketing system",
      "Private community access",
      "Bi-weekly coaching calls"
    ]
  },
  {
    "name": "Premium",
    "price": 1500,
    "features": [
      "Everything in Pro",
      "Store review & optimization",
      "Custom ad strategy",
      "Supplier relationship guide",
      "Priority support",
      "Monthly 1-on-1 calls"
    ]
  }
]'::jsonb
WHERE title = 'Dropshipping Empire';
