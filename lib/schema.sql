-- Sui or Dhaga Database Schema

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  image_data BYTEA,
  image_mime VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  sizes JSONB DEFAULT '[]',
  material TEXT,
  care_instructions TEXT,
  delivery_days INTEGER DEFAULT 7,
  is_featured BOOLEAN DEFAULT FALSE,
  stock INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Product images stored as binary in DB
CREATE TABLE IF NOT EXISTS product_images (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  image_data BYTEA NOT NULL,
  image_mime VARCHAR(50) NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  customer_photo BYTEA,
  customer_photo_mime VARCHAR(50),
  review_text TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
  product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Custom orders table
CREATE TABLE IF NOT EXISTS custom_orders (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(20),
  design_type VARCHAR(100),
  reference_image BYTEA,
  reference_image_mime VARCHAR(50),
  size_requirements TEXT,
  budget_min DECIMAL(10,2),
  budget_max DECIMAL(10,2),
  deadline DATE,
  special_instructions TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(20),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(200) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Custom order gallery (process/before-after shots)
CREATE TABLE IF NOT EXISTS custom_gallery (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200),
  description TEXT,
  image_data BYTEA NOT NULL,
  image_mime VARCHAR(50) NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Product orders table (Direct Buy)
CREATE TABLE IF NOT EXISTS product_orders (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(200) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  shipping_address TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, shipped, delivered, cancelled
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
  ('Traditional Embroidery', 'traditional-embroidery', 'Kashmiri, Chikankari, Phulkari, and Kantha embroidery pieces crafted with centuries-old techniques.'),
  ('Contemporary Designs', 'contemporary-designs', 'Modern home decor, fashion accessories, and wall art with a contemporary twist.'),
  ('Custom Orders', 'custom-orders', 'Personalized embroidery pieces crafted to your specifications.')
ON CONFLICT (slug) DO NOTHING;

-- Insert default admin user (password: suiordhaga123)
INSERT INTO admin_users (username, password_hash) VALUES
  ('admin', '$2b$10$rQZ8K1mN2pL3oM4nP5qR6uVwXyZ7aB8cD9eF0gH1iJ2kL3mN4oP5q')
ON CONFLICT (username) DO NOTHING;
