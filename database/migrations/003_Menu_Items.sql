CREATE TABLE menu_items(
    id SERIAL PRIMARY KEY,
    restaurant_id INTEGER NOT NULL REFERENCES restaurants(id),
    name VARCHAR(100) NOT NULL,
    price BIGINT NOT NULL CHECK(price >= 0),
    availability BOOLEAN NOT NULL DEFAULT true
)