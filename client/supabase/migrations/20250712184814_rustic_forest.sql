

-- Add type column to categories table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'categories' AND column_name = 'type'
  ) THEN
    ALTER TABLE categories ADD COLUMN type text DEFAULT 'food' CHECK (type IN ('food', 'entertainment'));
  END IF;
END $$;

-- Add type and duration columns to products table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'type'
  ) THEN
    ALTER TABLE products ADD COLUMN type text DEFAULT 'food' CHECK (type IN ('food', 'entertainment'));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'duration'
  ) THEN
    ALTER TABLE products ADD COLUMN duration text;
  END IF;
END $$;

-- Update existing categories to have food type
UPDATE categories SET type = 'food' WHERE type IS NULL;

-- Update existing products to have food type
UPDATE products SET type = 'food' WHERE type IS NULL;

-- Insert drinks category if it doesn't exist
INSERT INTO categories (name, name_ru, icon, type) 
SELECT 'drinks', 'Напитки', '🥤', 'food'
WHERE NOT EXISTS (
  SELECT 1 FROM categories WHERE name = 'drinks'
);

-- Insert entertainment categories
INSERT INTO categories (name, name_ru, icon, type) 
SELECT * FROM (VALUES
  ('games', 'Игры', '🎮', 'entertainment'),
  ('events', 'Мероприятия', '🎉', 'entertainment'),
  ('shows', 'Шоу', '🎭', 'entertainment'),
  ('sports', 'Спорт', '⚽', 'entertainment')
) AS new_categories(name, name_ru, icon, type)
WHERE NOT EXISTS (
  SELECT 1 FROM categories WHERE categories.name = new_categories.name
);

-- Get category IDs for inserting products
DO $$
DECLARE
  drinks_id uuid;
  games_id uuid;
  events_id uuid;
  shows_id uuid;
  sports_id uuid;
BEGIN
  -- Get category IDs
  SELECT id INTO drinks_id FROM categories WHERE name = 'drinks';
  SELECT id INTO games_id FROM categories WHERE name = 'games';
  SELECT id INTO events_id FROM categories WHERE name = 'events';
  SELECT id INTO shows_id FROM categories WHERE name = 'shows';
  SELECT id INTO sports_id FROM categories WHERE name = 'sports';

  -- Insert drinks if they don't exist
  INSERT INTO products (name, name_ru, description, description_ru, price, image_url, category_id, is_popular, type)
  SELECT * FROM (VALUES
    ('Green Tea', 'Зеленый чай', 'Fresh green tea with jasmine', 'Свежий зеленый чай с жасмином', 150, 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400', drinks_id, false, 'food'),
    ('Fresh Orange Juice', 'Свежевыжатый апельсиновый сок', 'Fresh orange juice', 'Свежевыжатый сок из спелых апельсинов', 250, 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400', drinks_id, true, 'food'),
    ('Coffee Americano', 'Кофе Американо', 'Classic black coffee', 'Классический черный кофе', 180, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400', drinks_id, false, 'food'),
    ('Latte', 'Латте', 'Coffee with steamed milk', 'Кофе с взбитым молоком', 220, 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400', drinks_id, true, 'food')
  ) AS new_drinks(name, name_ru, description, description_ru, price, image_url, category_id, is_popular, type)
  WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE products.name = new_drinks.name
  );

  -- Insert entertainment products if they don't exist
  INSERT INTO products (name, name_ru, description, description_ru, price, image_url, category_id, is_popular, type, duration)
  SELECT * FROM (VALUES
    ('Karaoke Room', 'Караоке-комната', 'Private karaoke room for 2 hours', 'Приватная караоке-комната на 2 часа с современным оборудованием', 2000, 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=400', events_id, true, 'entertainment', '2 часа'),
    ('VIP Karaoke Room', 'VIP Караоке-комната', 'Luxury karaoke room with premium sound', 'Роскошная караоке-комната с премиум звуком', 3500, 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400', events_id, true, 'entertainment', '2 часа'),
    ('Board Games', 'Настольные игры', 'Board games collection for 1 hour', 'Коллекция настольных игр на 1 час', 500, 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=400', games_id, false, 'entertainment', '1 час'),
    ('Video Games', 'Видеоигры', 'Gaming console session', 'Сеанс игры на игровой консоли', 800, 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400', games_id, true, 'entertainment', '1 час'),
    ('Live Music Show', 'Живая музыка', 'Live music performance', 'Выступление живой музыки в уютной атмосфере', 800, 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400', shows_id, true, 'entertainment', '1.5 часа'),
    ('Stand-up Comedy', 'Стенд-ап комедия', 'Comedy show performance', 'Комедийное шоу с профессиональными артистами', 600, 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=400', shows_id, false, 'entertainment', '1 час'),
    ('Pool Table', 'Бильярдный стол', 'Pool table rental per hour', 'Аренда бильярдного стола на час', 1200, 'https://images.pexels.com/photos/1040157/pexels-photo-1040157.jpeg?auto=compress&cs=tinysrgb&w=400', sports_id, true, 'entertainment', '1 час'),
    ('Table Tennis', 'Настольный теннис', 'Table tennis session', 'Сеанс игры в настольный теннис', 400, 'https://images.pexels.com/photos/976873/pexels-photo-976873.jpeg?auto=compress&cs=tinysrgb&w=400', sports_id, false, 'entertainment', '1 час')
  ) AS new_entertainment(name, name_ru, description, description_ru, price, image_url, category_id, is_popular, type, duration)
  WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE products.name = new_entertainment.name
  );
END $$;

-- Create index on type columns for better performance
CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type);
CREATE INDEX IF NOT EXISTS idx_products_type ON products(type);
CREATE INDEX IF NOT EXISTS idx_products_category_type ON products(category_id, type);