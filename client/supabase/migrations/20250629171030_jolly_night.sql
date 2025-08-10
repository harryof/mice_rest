-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ru text NOT NULL,
  icon text DEFAULT '🍽️',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Categories are viewable by everyone"
  ON categories FOR SELECT
  USING (true);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ru text NOT NULL,
  description text NOT NULL DEFAULT '',
  description_ru text NOT NULL DEFAULT '',
  price integer NOT NULL CHECK (price > 0),
  image_url text NOT NULL DEFAULT '',
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  is_popular boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (true);

-- User profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  avatar_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  telegram_id bigint
);


ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  total_amount integer NOT NULL CHECK (total_amount > 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'preparing', 'delivering', 'delivered', 'cancelled')),
  delivery_address text NOT NULL,
  phone text NOT NULL,
  notes text DEFAULT '',
  email text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  price integer NOT NULL CHECK (price > 0)
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created'
  ) THEN
    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE FUNCTION handle_new_user();
  END IF;
END $$;

-- Insert sample categories
INSERT INTO categories (id, name, name_ru, icon) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'salads', 'Салаты', '🥗'),
  ('550e8400-e29b-41d4-a716-446655440002', 'sushi', 'Суши', '🍣'),
  ('550e8400-e29b-41d4-a716-446655440003', 'rolls', 'Роллы', '🍱'),
  ('550e8400-e29b-41d4-a716-446655440004', 'soups', 'Супы', '🍲'),
  ('550e8400-e29b-41d4-a716-446655440005', 'hot-dishes', 'Горячие блюда', '🍛'),
  ('550e8400-e29b-41d4-a716-446655440006', 'desserts', 'Десерты', '🍰')
ON CONFLICT (id) DO NOTHING;

-- Insert sample products
INSERT INTO products (id, name, name_ru, description, description_ru, price, image_url, category_id, is_popular) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Caesar Salad', 'Цезарь с курицей', 'Fresh salad with chicken, parmesan, and caesar dressing', 'Свежая хрустящая грудка цыпленка, салат романо, соус «Цезарь», сыр пармезан, хрустящие гренки из белого хлеба', 46700, 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440001', true),
  ('660e8400-e29b-41d4-a716-446655440002', 'Salmon Salad', 'Салат со слабосоленым лососем', 'Fresh salad with salmon and vegetables', 'Авокадо, руккола, салат корн, огурец, томаты черри, яйцо-пашот', 48700, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440001', false),
  ('660e8400-e29b-41d4-a716-446655440003', 'Philadelphia Roll', 'Филадельфия с лососем', 'Classic Philadelphia roll with salmon', 'Лосось, авокадо, огурец, сливочный сыр, икра тобико', 68000, 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440003', true),
  ('660e8400-e29b-41d4-a716-446655440004', 'California Roll', 'Калифорния', 'California roll with crab and avocado', 'Краб, авокадо, огурец, икра тобико', 59000, 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440003', true)
ON CONFLICT (id) DO NOTHING;