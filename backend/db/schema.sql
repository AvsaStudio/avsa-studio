CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY, name VARCHAR(120) NOT NULL, description TEXT,
  duration_minutes INTEGER NOT NULL, price_cents INTEGER NOT NULL, active BOOLEAN DEFAULT true
);
CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY, name VARCHAR(160) NOT NULL, address TEXT, city VARCHAR(100),
  description TEXT, active BOOLEAN DEFAULT true
);
CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY, client_name VARCHAR(160) NOT NULL, client_email VARCHAR(255) NOT NULL,
  service VARCHAR(160) NOT NULL, booking_date DATE NOT NULL, booking_time TIME NOT NULL,
  location VARCHAR(255), notes TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'inquiry'
    CHECK (status IN ('inquiry','confirmed','completed','cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS confirmed_booking_slot
  ON bookings (booking_date, booking_time, location)
  WHERE status = 'confirmed';
CREATE TABLE IF NOT EXISTS availability (
  id SERIAL PRIMARY KEY, available_date DATE NOT NULL, start_time TIME NOT NULL,
  end_time TIME NOT NULL, is_available BOOLEAN DEFAULT true, UNIQUE(available_date,start_time)
);
CREATE TABLE IF NOT EXISTS gallery (
  id SERIAL PRIMARY KEY, title VARCHAR(160) NOT NULL, image_url TEXT NOT NULL,
  category VARCHAR(80), alt_text TEXT, sort_order INTEGER DEFAULT 0, published BOOLEAN DEFAULT true
);
CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY, client_name VARCHAR(160) NOT NULL, quote TEXT NOT NULL,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5), published BOOLEAN DEFAULT false, created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS contacts (
  id SERIAL PRIMARY KEY, name VARCHAR(160) NOT NULL, email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL, status VARCHAR(30) DEFAULT 'new', created_at TIMESTAMPTZ DEFAULT NOW()
);
