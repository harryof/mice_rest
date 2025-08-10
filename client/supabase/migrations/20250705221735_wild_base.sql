
-- Fix the profile creation function to handle errors gracefully
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'name', NEW.email, 'Пользователь'))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the user creation
    RAISE LOG 'Error creating profile for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Ensure the trigger exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Add more products to make the catalog richer
INSERT INTO products (id, name, name_ru, description, description_ru, price, image_url, category_id, is_popular) VALUES
  -- More Salads
  ('660e8400-e29b-41d4-a716-446655440010', 'Greek Salad', 'Греческий салат', 'Traditional Greek salad with feta cheese', 'Свежие овощи, сыр фета, оливки, оливковое масло', 42000, 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440001', false),
  ('660e8400-e29b-41d4-a716-446655440011', 'Caprese Salad', 'Капрезе', 'Fresh mozzarella with tomatoes and basil', 'Моцарелла, томаты, базилик, бальзамический соус', 38000, 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440001', true),
  ('660e8400-e29b-41d4-a716-446655440012', 'Quinoa Salad', 'Салат с киноа', 'Healthy quinoa salad with vegetables', 'Киноа, авокадо, помидоры черри, огурцы, зелень', 44000, 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440001', false),
  
  -- More Sushi
  ('660e8400-e29b-41d4-a716-446655440020', 'Salmon Nigiri', 'Нигири с лососем', 'Fresh salmon nigiri sushi', 'Свежий лосось на рисе с васаби', 15000, 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440002', true),
  ('660e8400-e29b-41d4-a716-446655440021', 'Tuna Nigiri', 'Нигири с тунцом', 'Fresh tuna nigiri sushi', 'Свежий тунец на рисе с васаби', 18000, 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440002', false),
  ('660e8400-e29b-41d4-a716-446655440022', 'Eel Nigiri', 'Нигири с угрем', 'Grilled eel nigiri with sauce', 'Копченый угорь с соусом унаги', 20000, 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440002', false),
  
  -- More Rolls
  ('660e8400-e29b-41d4-a716-446655440030', 'Dragon Roll', 'Дракон', 'Dragon roll with eel and avocado', 'Угорь, авокадо, огурец, соус унаги', 75000, 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440003', true),
  ('660e8400-e29b-41d4-a716-446655440031', 'Rainbow Roll', 'Радуга', 'Colorful roll with multiple fish', 'Лосось, тунец, авокадо, огурец, икра', 82000, 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440003', true),
  ('660e8400-e29b-41d4-a716-446655440032', 'Spicy Tuna Roll', 'Острый тунец', 'Spicy tuna roll with cucumber', 'Острый тунец, огурец, спайси соус', 65000, 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440003', false),
  
  -- More Soups
  ('660e8400-e29b-41d4-a716-446655440040', 'Tom Yum', 'Том Ям', 'Spicy Thai soup with shrimp', 'Острый тайский суп с креветками и грибами', 52000, 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440004', true),
  ('660e8400-e29b-41d4-a716-446655440041', 'Ramen', 'Рамен', 'Japanese noodle soup', 'Японский суп с лапшой, яйцом и свининой', 48000, 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440004', true),
  ('660e8400-e29b-41d4-a716-446655440042', 'Pho Bo', 'Фо Бо', 'Vietnamese beef noodle soup', 'Вьетнамский суп с говядиной и рисовой лапшой', 45000, 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440004', false),
  
  -- Hot Dishes
  ('660e8400-e29b-41d4-a716-446655440050', 'Teriyaki Chicken', 'Курица терияки', 'Grilled chicken with teriyaki sauce', 'Курица гриль с соусом терияки и рисом', 58000, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440005', true),
  ('660e8400-e29b-41d4-a716-446655440051', 'Beef Stir Fry', 'Говядина вок', 'Stir-fried beef with vegetables', 'Говядина с овощами в воке', 62000, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440005', false),
  ('660e8400-e29b-41d4-a716-446655440052', 'Pad Thai', 'Пад Тай', 'Thai stir-fried noodles', 'Тайская лапша с креветками и арахисом', 54000, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440005', true),
  
  -- Desserts
  ('660e8400-e29b-41d4-a716-446655440060', 'Mochi Ice Cream', 'Моти мороженое', 'Japanese ice cream dessert', 'Японское мороженое в рисовом тесте', 25000, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440006', true),
  ('660e8400-e29b-41d4-a716-446655440061', 'Tiramisu', 'Тирамису', 'Classic Italian dessert', 'Классический итальянский десерт с маскарпоне', 32000, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440006', false),
  ('660e8400-e29b-41d4-a716-446655440062', 'Cheesecake', 'Чизкейк', 'New York style cheesecake', 'Нью-йоркский чизкейк с ягодами', 28000, 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400', '550e8400-e29b-41d4-a716-446655440006', true)
ON CONFLICT (id) DO NOTHING;