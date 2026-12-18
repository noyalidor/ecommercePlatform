create table if not exists users (
  id serial primary key,
  first_name text not null,
  last_name text not null,
  email text unique not null,
  password text not null,
  role text not null default 'user'
);

create table if not exists categories (
  id serial primary key,
  name text not null
);

create table if not exists genres (
  id serial primary key,
  name text not null
);

create table if not exists books (
  id serial primary key,
  title text not null,
  author text not null,
  description text,
  price numeric(10, 2) not null,
  image_url text,
  category_id integer references categories(id)
);

create table if not exists book_genres (
  book_id integer references books(id) on delete cascade,
  genre_id integer references genres(id) on delete cascade,
  primary key (book_id, genre_id)
);

create table if not exists addresses (
  id serial primary key,
  street text not null,
  city text not null,
  zip_code integer not null,
  country text not null
);

create table if not exists orders (
  id serial primary key,
  costumer_id integer not null references users(id) on delete cascade,
  address_id integer references addresses(id),
  phone_number text not null,
  created_at timestamptz not null default now(),
  status text not null default 'Pending',
  total numeric not null,
  delivery_method text not null,
  payment_method text not null
);

create table if not exists order_items (
  order_id integer references orders(id) on delete cascade,
  book_id integer references books(id),
  quantity integer not null,
  price numeric not null,
  primary key (book_id, order_id)
);

create table if not exists cart_items (
  user_id integer references users(id) on delete cascade,
  book_id integer references books(id) on delete cascade,
  quantity integer not null,
  primary key (book_id, user_id)
);

create table if not exists app_settings (
  name text primary key,
  value text not null
);

insert into categories (id, name)
select v.id, v.name
from (values (1, 'Adult'), (2, 'New Adult'), (3, 'Young Adult'), (4, 'Children''s')) as v(id, name)
where not exists (select 1 from categories);

insert into genres (id, name)
select v.id, v.name
from (values
  (1, 'Fiction'),
  (2, 'Fantasy'),
  (3, 'Mystery'),
  (4, 'Romance'),
  (5, 'Science Fiction'),
  (6, 'Thriller'),
  (7, 'Classic Literature'),
  (8, 'Adventure')
) as v(id, name)
where not exists (select 1 from genres);

insert into books (id, title, author, description, price, image_url, category_id)
select v.id, v.title, v.author, v.description, v.price, v.image_url, v.category_id
from (values
  (1, 'The Alchemist', 'Paulo Coelho', 'A shepherd travels from Spain to Egypt in search of a treasure and discovers what the journey asks of him.', 12.99, '/images/alchemist.jpg', 1),
  (2, '1984', 'George Orwell', 'A dystopian novel about surveillance, language, and the pressure to surrender independent thought.', 13.99, '/images/alchemist.jpg', 1),
  (3, 'Pride and Prejudice', 'Jane Austen', 'Elizabeth Bennet navigates marriage, money, and social expectation in Georgian England.', 11.99, '/images/alchemist.jpg', 1),
  (4, 'The Hobbit', 'J.R.R. Tolkien', 'Bilbo Baggins leaves home and joins a company of dwarves on a quest to reclaim their mountain.', 14.99, '/images/alchemist.jpg', 3),
  (5, 'Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', 'A boy discovers he is a wizard and begins his first year at Hogwarts.', 12.99, '/images/alchemist.jpg', 4),
  (6, 'Dune', 'Frank Herbert', 'On the desert planet Arrakis, politics, ecology, and prophecy decide who controls the spice.', 17.99, '/images/alchemist.jpg', 1),
  (7, 'Gone Girl', 'Gillian Flynn', 'A marriage comes apart when a wife disappears and the evidence points toward her husband.', 14.99, '/images/alchemist.jpg', 1),
  (8, 'The Hunger Games', 'Suzanne Collins', 'In a divided country, teenagers are forced to fight in a televised contest.', 12.99, '/images/alchemist.jpg', 3)
) as v(id, title, author, description, price, image_url, category_id)
where not exists (select 1 from books);

insert into book_genres (book_id, genre_id)
select v.book_id, v.genre_id
from (values
  (1, 1), (1, 8),
  (2, 5), (2, 7),
  (3, 4), (3, 7),
  (4, 2), (4, 8),
  (5, 2), (5, 8),
  (6, 5),
  (7, 3), (7, 6),
  (8, 5), (8, 8)
) as v(book_id, genre_id)
where not exists (select 1 from book_genres);

select setval(pg_get_serial_sequence('categories', 'id'), (select max(id) from categories));
select setval(pg_get_serial_sequence('genres', 'id'), (select max(id) from genres));
select setval(pg_get_serial_sequence('books', 'id'), (select max(id) from books));
