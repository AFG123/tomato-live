CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);
INSERT INTO roles (name)
VALUES
    ('customer'),
    ('restaurant'),
    ('rider'),
    ('admin');

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
	email VARCHAR(255) NOT NULL,
	password_hash TEXT NOT NULL,
	role_id INTEGER NOT NULL REFERENCES roles(id),
	created_at TIMESTAMPTZ NOT NULL default CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX users_email_lower_unique
ON users (LOWER(email));

CREATE TABLE riders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL REFERENCES users(id),
    capacity INTEGER NOT NULL DEFAULT 2 CHECK (capacity > 0),
    vehicle_number VARCHAR(20)
);

CREATE TABLE customers(
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(id),
    phone VARCHAR(15) UNIQUE,
    created_at TIMESTAMPTZ NOT NULL default CURRENT_TIMESTAMP
);


CREATE TABLE restaurants (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(id),
    restaurant_name VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);


CREATE TYPE order_status AS ENUM (
    'PENDING_PAYMENT',
    'PLACED',
    'ACCEPTED',
    'READY',
    'PICKED_UP',
    'DELIVERED',
    'CANCELLED',
    'PAYMENT_FAILED'
);
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id),
    restaurant_id INTEGER NOT NULL REFERENCES restaurants(id),
    total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
    status order_status NOT NULL DEFAULT 'PENDING_PAYMENT',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE order_items(
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
    item_name VARCHAR(150) NOT NULL,
    quantity INTEGER NOT NULL CHECK(quantity > 0),
    unit_price NUMERIC(10,2) NOT NULL CHECK(unit_price >= 0)
);


