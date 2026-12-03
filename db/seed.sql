INSERT INTO fur_colors (name, color_code)
VALUES
  ('Brown', '#B8785C'),
  ('Cream', '#E7C8A8'),
  ('Gray', '#9BA1A5'),
  ('Lavender', '#A69BC8')
ON CONFLICT (name) DO NOTHING;

INSERT INTO outfits (name, description, price)
SELECT 'Cozy Sweater', 'A warm sweater for your bear.', 9.99
WHERE NOT EXISTS (
  SELECT 1 FROM outfits WHERE name = 'Cozy Sweater'
);

INSERT INTO outfits (name, description, price)
SELECT 'Blue Pajamas', 'Soft blue pajamas.', 12.99
WHERE NOT EXISTS (
  SELECT 1 FROM outfits WHERE name = 'Blue Pajamas'
);

INSERT INTO outfits (name, description, price)
SELECT 'Raincoat', 'A bright raincoat for rainy days.', 14.99
WHERE NOT EXISTS (
  SELECT 1 FROM outfits WHERE name = 'Raincoat'
);

INSERT INTO accessories (name, description, price)
SELECT 'Heart', 'A soft heart accessory.', 4.99
WHERE NOT EXISTS (
  SELECT 1 FROM accessories WHERE name = 'Heart'
);

INSERT INTO accessories (name, description, price)
SELECT 'Bow', 'A decorative bow.', 3.99
WHERE NOT EXISTS (
  SELECT 1 FROM accessories WHERE name = 'Bow'
);

INSERT INTO accessories (name, description, price)
SELECT 'Backpack', 'A small bear backpack.', 8.99
WHERE NOT EXISTS (
  SELECT 1 FROM accessories WHERE name = 'Backpack'
);