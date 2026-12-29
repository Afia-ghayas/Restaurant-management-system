CREATE TABLE food_items (
  name VARCHAR(100) PRIMARY KEY,
  price INTEGER NOT NULL
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  food VARCHAR(100) NOT NULL REFERENCES food_items(name),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  total INTEGER NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE reservations (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  guests VARCHAR(20) NOT NULL,
  special_request TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200),
  message TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO food_items (name, price) VALUES
  ('Zinger Burger', 650),
  ('Beef Burger', 850),
  ('Cheese Burger', 750),
  ('Fajita Pizza', 1400),
  ('Pepperoni Pizza', 1600),
  ('Cheese Pizza', 1200),
  ('Alfredo Pasta', 950),
  ('Macaroni', 750),
  ('Chicken Pasta', 900),
  ('French Fries', 350),
  ('Chicken Nuggets', 550),
  ('Club Sandwich', 600),
  ('Chocolate Cake', 450),
  ('Chocolate Brownie', 400),
  ('Ice Cream', 300),
  ('Fresh Juice', 300),
  ('Cold Coffee', 400),
  ('Lemonade', 250);
