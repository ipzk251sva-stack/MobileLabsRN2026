insert into public.products (title, description, price, category, image_url, in_stock, created_at)
values
  ('Навушники', 'Навушники з м’якими амбушурами.', 1499, 'Техніка', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700', true, now() - interval '1 day'),
  ('Клавіатура', 'Клавіатура для роботи й навчання.', 899, 'Техніка', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700', true, now() - interval '2 days'),
  ('Ноутбук', 'Ноутбук для навчання та роботи.', 28999, 'Техніка', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700', true, now() - interval '3 days'),
  ('Комп’ютерна миша', 'Миша для щоденної роботи.', 549, 'Техніка', 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=700', true, now() - interval '4 days'),
  ('Фотоапарат', 'Цифрова камера для фотографій.', 18999, 'Техніка', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700', false, now() - interval '5 days'),
  ('Колонка', 'Портативна акустична колонка.', 1299, 'Техніка', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700', true, now() - interval '6 days'),
  ('Настільна лампа', 'Лампа для робочого столу.', 780, 'Дім', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700', true, now() - interval '7 days'),
  ('Полиця', 'Полиця для зберігання речей.', 1890, 'Дім', 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700', true, now() - interval '8 days'),
  ('Диван', 'Диван для вітальні.', 15900, 'Дім', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700', false, now() - interval '9 days'),
  ('Кімнатна рослина', 'Зелена рослина в горщику.', 390, 'Дім', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700', true, now() - interval '10 days'),
  ('Стілець', 'Стілець для дому.', 2490, 'Дім', 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700', true, now() - interval '11 days'),
  ('Чашка', 'Керамічна чашка для напоїв.', 220, 'Дім', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700', true, now() - interval '12 days'),
  ('Матильда', 'Роальд Дал, художня книга.', 350, 'Книги', 'https://covers.openlibrary.org/b/isbn/9780140328721-L.jpg?default=false', true, now() - interval '13 days'),
  ('Гордість і упередження', 'Джейн Остін, роман.', 420, 'Книги', 'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg?default=false', true, now() - interval '14 days'),
  ('Буремний перевал', 'Емілі Бронте, роман.', 410, 'Книги', 'https://covers.openlibrary.org/b/isbn/9780141439556-L.jpg?default=false', true, now() - interval '15 days'),
  ('Одіссея', 'Гомер, епічна поема.', 490, 'Книги', 'https://covers.openlibrary.org/b/isbn/9780140449136-L.jpg?default=false', true, now() - interval '16 days'),
  ('Франкенштейн', 'Мері Шеллі, роман.', 380, 'Книги', 'https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg?default=false', true, now() - interval '17 days'),
  ('Дракула', 'Брем Стокер, роман.', 395, 'Книги', 'https://covers.openlibrary.org/b/isbn/9780141439600-L.jpg?default=false', false, now() - interval '18 days'),
  ('Годинник', 'Наручний годинник.', 2190, 'Аксесуари', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700', true, now() - interval '19 days'),
  ('Кросівки', 'Кросівки для щоденного носіння.', 2590, 'Аксесуари', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700', true, now() - interval '20 days'),
  ('Рюкзак', 'Рюкзак для міста й навчання.', 1390, 'Аксесуари', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700', true, now() - interval '21 days'),
  ('Сонцезахисні окуляри', 'Окуляри для сонячної погоди.', 690, 'Аксесуари', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700', true, now() - interval '22 days'),
  ('Кепка', 'Кепка з козирком.', 490, 'Аксесуари', 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=700', true, now() - interval '23 days'),
  ('Сумка', 'Сумка для повсякденного використання.', 1790, 'Аксесуари', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700', false, now() - interval '24 days')
on conflict (title) do update set
  description = excluded.description, price = excluded.price, category = excluded.category,
  image_url = excluded.image_url, in_stock = excluded.in_stock;
