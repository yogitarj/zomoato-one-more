INSERT INTO restaurants (name, city, rating, cuisine, image_url) VALUES
('Spice Route', 'Pune', 4.6, 'Indian', 'https://images.unsplash.com/photo-1550547660-d9450f859349'),
('Sushi Zen', 'Pune', 4.5, 'Japanese', 'https://images.unsplash.com/photo-1544025162-d76694265947'),
('La Pasta Bella', 'Pune', 4.3, 'Italian', 'https://images.unsplash.com/photo-1521389508051-d7ffb5dc8bbf');

INSERT INTO menu_items (restaurant_id, name, description, price, veg, image_url) VALUES
(1, 'Paneer Tikka', 'Smoky cottage cheese, mint chutney', 249.00, true, 'https://images.unsplash.com/photo-1625944521448-8a0f8e1f3a7e'),
(1, 'Butter Chicken', 'Creamy tomato gravy', 329.00, false, 'https://images.unsplash.com/photo-1604908554027-88674656a7a7'),
(1, 'Veg Biryani', 'Fragrant basmati rice', 279.00, true, 'https://images.unsplash.com/photo-1562967916-eb82221dfb36'),
(2, 'California Roll', 'Crab, avocado, cucumber', 299.00, false, 'https://images.unsplash.com/photo-1544025162-d76694265947'),
(2, 'Veg Tempura', 'Crispy vegetables', 249.00, true, 'https://images.unsplash.com/photo-1540132328-585cf1a8d2ad'),
(2, 'Salmon Nigiri', 'Fresh salmon over rice', 349.00, false, 'https://images.unsplash.com/photo-1553621042-f6e147245754'),
(3, 'Margherita Pizza', 'Tomato, basil, mozzarella', 299.00, true, 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366'),
(3, 'Penne Alfredo', 'Creamy parmesan sauce', 319.00, true, 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642'),
(3, 'Garlic Bread', 'Toasted with herbs', 149.00, true, 'https://images.unsplash.com/photo-1512058564366-18510be2db19');
