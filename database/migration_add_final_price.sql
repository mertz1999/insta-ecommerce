-- Migration script to add final_price column to existing orders table
-- Run this if you already have an existing orders table without the final_price column

-- Add final_price column to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS final_price DECIMAL(10,2) NOT NULL DEFAULT 0;

-- Update existing orders with a default price (optional)
-- Uncomment the line below if you want to set a default price for existing orders
-- UPDATE orders SET final_price = 100000 WHERE final_price = 0;

-- Create an index on final_price for better performance
CREATE INDEX IF NOT EXISTS idx_orders_final_price ON orders(final_price);

-- Verify the column was added
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'orders' AND column_name = 'final_price';
