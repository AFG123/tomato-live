
-- 002_update_user_profiles.sql

BEGIN;

-- 1. Add phone number to users table
ALTER TABLE users
ADD COLUMN phone VARCHAR(15);

-- 2. Ensure phone numbers are unique
CREATE UNIQUE INDEX users_phone_unique
ON users(phone);

-- 3. Remove phone number from customers
ALTER TABLE customers
DROP COLUMN phone;

-- 4. Add address to customers
ALTER TABLE customers
ADD COLUMN address TEXT NOT NULL DEFAULT '';

COMMIT;
