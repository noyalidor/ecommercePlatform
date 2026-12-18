DROP TABLE IF EXISTS bookstore.cart_items;
DROP TABLE IF EXISTS bookstore.order_items;
DROP TABLE IF EXISTS bookstore.users;
DROP TABLE IF EXISTS bookstore.book_genres;
DROP TABLE IF EXISTS bookstore.books;
DROP TABLE IF EXISTS bookstore.genres;
DROP TABLE IF EXISTS bookstore.age_categories;


CREATE TABLE bookstore.users ( id serial PRIMARY KEY,
first_name TEXT NOT NULL,
last_name TEXT NOT NULL,
email TEXT UNIQUE NOT NULL,
password TEXT NOT NULL,
is_admin BOOLEAN DEFAULT false);

CREATE TABLE bookstore.genres (id serial PRIMARY KEY,
name TEXT NOT NULL);

CREATE TABLE bookstore.age_categories (id serial PRIMARY KEY,
name TEXT NOT NULL);

CREATE TABLE bookstore.books (id serial PRIMARY KEY,
title TEXT NOT NULL,
author TEXT NOT NULL,
description TEXT,
price NUMERIC(10, 2) NOT NULL,
image_url TEXT,
age_category_id INTEGER REFERENCES bookstore.age_categories(id) ON DELETE CASCADE
);

CREATE TABLE bookstore.book_genres (book_id INTEGER REFERENCES bookstore.books(id)  ON DELETE CASCADE, 
genre_id INTEGER REFERENCES bookstore.genres(id)  ON DELETE CASCADE,
PRIMARY KEY (book_id, genre_id));

CREATE TABLE bookstore.addresses (id serial PRIMARY KEY,
street TEXT NOT NULL,city TEXT NOT NULL, zip_code TEXT NOT NULL,country TEXT NOT NULL);

CREATE TABLE bookstore.orders( id serial PRIMARY KEY,
costumer_id INTEGER NOT NULL REFERENCES bookstore.users(id) ON DELETE CASCADE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ,
total NUMERIC NOT NULL,
status TEXT DEFAULT 'pending',
delivery_method TEXT NOT NULL,
address_id INTEGER REFERENCES bookstore.addresses(id) ON DELETE CASCADE,
payment_method TEXT NOT NULL
 );

CREATE TABLE bookstore.order_items (order_id INTEGER REFERENCES bookstore.orders(id) ON DELETE CASCADE,
book_id INTEGER REFERENCES bookstore.books(id) ON DELETE CASCADE,
quantity INTEGER NOT NULL, price NUMERIC NOT NULL, PRIMARY KEY (book_id, order_id) );

CREATE TABLE bookstore.cart_items (user_id INTEGER REFERENCES bookstore.users(id) ON DELETE CASCADE,
book_id INTEGER REFERENCES bookstore.books(id) ON DELETE CASCADE,
quantity INTEGER NOT NULL, PRIMARY KEY (book_id, user_id) );




-- First, let's assume you have categories set up
-- Sample categories (adjust IDs as needed)
INSERT INTO bookstore.categories (id, name) VALUES
(1, 'Adult'),
(2, 'New Adult'),
(3, 'Young Adult'),
(4, 'Children''s')
ON CONFLICT (id) DO NOTHING;

-- Sample genres (adjust IDs as needed)
INSERT INTO bookstore.genres (id, name) VALUES
(1, 'Fiction'),
(2, 'Fantasy'),
(3, 'Mystery'),
(4, 'Romance'),
(5, 'Science Fiction'),
(6, 'Thriller'),
(7, 'Classic Literature'),
(8, 'Adventure'),
(9, 'Horror'),
(10, 'Historical Fiction'),
(11, 'Biography'),
(12, 'Self-Help'),
(13, 'Philosophy'),
(14, 'Drama'),
(15, 'Comedy')
ON CONFLICT (id) DO NOTHING;

-- Insert famous books
INSERT INTO bookstore.books (title, author, description, price, image_url, category_id) VALUES
-- Classic Literature
('To Kill a Mockingbird', 'Harper Lee', 'A gripping tale of racial injustice and childhood innocence in the American South. This Pulitzer Prize-winning novel explores themes of morality, prejudice, and the loss of innocence through the eyes of Scout Finch.', 12.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/to-kill-mockingbird.jpg', 1),

('1984', 'George Orwell', 'A dystopian social science fiction novel that explores themes of totalitarianism, surveillance, and individual freedom. Set in a world of perpetual war and government surveillance, it remains chillingly relevant today.', 13.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/1984.jpg', 1),

('Pride and Prejudice', 'Jane Austen', 'A romantic novel that critiques the British landed gentry at the end of the 18th century. Follow Elizabeth Bennet as she navigates issues of marriage, money, and social expectations.', 11.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/pride-prejudice.jpg', 1),

('The Great Gatsby', 'F. Scott Fitzgerald', 'A classic American novel set in the Jazz Age, exploring themes of wealth, love, idealism, and moral decay in the American Dream through the eyes of Nick Carraway.', 14.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/great-gatsby.jpg', 1),

('The Catcher in the Rye', 'J.D. Salinger', 'A controversial coming-of-age novel that follows Holden Caulfield, a teenager navigating the complexities of adolescence and society in New York City.', 13.50, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/catcher-rye.jpg', 3),

-- Fantasy
('The Lord of the Rings: The Fellowship of the Ring', 'J.R.R. Tolkien', 'The first volume of the epic fantasy trilogy that follows Frodo Baggins on his quest to destroy the One Ring. A masterpiece of world-building and storytelling.', 16.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/lotr-fellowship.jpg', 1),

('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', 'The magical story that started it all. Follow young Harry Potter as he discovers he''s a wizard and begins his education at Hogwarts School of Witchcraft and Wizardry.', 12.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/harry-potter-1.jpg', 4),

('A Song of Ice and Fire: A Game of Thrones', 'George R.R. Martin', 'The first book in the epic fantasy series that inspired Game of Thrones. Political intrigue, complex characters, and unexpected twists in the Seven Kingdoms of Westeros.', 15.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/game-thrones.jpg', 1),

('The Hobbit', 'J.R.R. Tolkien', 'A charming adventure story about Bilbo Baggins, a hobbit who joins a group of dwarves on a quest to reclaim their homeland from the dragon Smaug.', 14.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/hobbit.jpg', 3),

-- Science Fiction
('Dune', 'Frank Herbert', 'A complex science fiction epic set on the desert planet Arrakis, exploring themes of politics, religion, and ecology in a distant future where spice is the most valuable substance in the universe.', 17.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/dune.jpg', 1),

('The Hitchhiker''s Guide to the Galaxy', 'Douglas Adams', 'A hilarious science fiction comedy that follows Arthur Dent as he travels through space after Earth is destroyed to make way for a hyperspace bypass.', 13.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/hitchhikers-guide.jpg', 1),

('Foundation', 'Isaac Asimov', 'The first novel in the Foundation series, exploring the fall and rise of a galactic empire through the science of psychohistory.', 14.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/foundation.jpg', 1),

-- Mystery/Thriller
('The Girl with the Dragon Tattoo', 'Stieg Larsson', 'A gripping thriller combining murder mystery, family saga, and financial intrigue, featuring the unforgettable hacker Lisbeth Salander.', 15.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/dragon-tattoo.jpg', 1),

('Gone Girl', 'Gillian Flynn', 'A psychological thriller about a marriage gone terribly wrong when Amy Dunne disappears on her fifth wedding anniversary and all evidence points to her husband Nick.', 14.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/gone-girl.jpg', 1),

('The Da Vinci Code', 'Dan Brown', 'A mystery thriller that follows symbologist Robert Langdon as he investigates a murder in the Louvre Museum and uncovers a religious conspiracy.', 13.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/da-vinci-code.jpg', 1),

-- Young Adult
('The Hunger Games', 'Suzanne Collins', 'A dystopian novel set in a post-apocalyptic world where teenagers are forced to fight to the death in a televised competition.', 12.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/hunger-games.jpg', 3),

('The Fault in Our Stars', 'John Green', 'A heart-wrenching love story about two teenagers with cancer who meet in a support group and fall in love.', 11.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/fault-stars.jpg', 3),

('Divergent', 'Veronica Roth', 'In a dystopian Chicago, society is divided into five factions. Tris Prior discovers she''s Divergent and uncovers a conspiracy to destroy all Divergents.', 12.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/divergent.jpg', 3),

-- Children's Books
('Where the Wild Things Are', 'Maurice Sendak', 'A classic children''s picture book about Max, a boy who travels to an island inhabited by wild creatures.', 8.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/wild-things.jpg', 4),

('Charlotte''s Web', 'E.B. White', 'The beloved story of friendship between a pig named Wilbur and a spider named Charlotte who saves his life.', 9.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/charlottes-web.jpg', 4),

('The Lion, the Witch and the Wardrobe', 'C.S. Lewis', 'The first published book in The Chronicles of Narnia series, following four children who discover a magical world inside a wardrobe.', 10.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/narnia-lww.jpg', 4),

-- Romance
('Pride and Prejudice and Zombies', 'Seth Grahame-Smith', 'A parody novel that combines Jane Austen''s classic with zombie horror, creating a unique mashup of romance and action.', 13.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/pride-prejudice-zombies.jpg', 1),

('Me Before You', 'Jojo Moyes', 'A romantic drama about a young woman who becomes a caregiver for a wealthy quadriplegic man, and how their relationship transforms both of their lives.', 12.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/me-before-you.jpg', 2),

-- Historical Fiction
('The Book Thief', 'Markus Zusak', 'Set in Nazi Germany, this novel tells the story of Liesel Meminger, a young girl living with foster parents who steals books and shares them with others.', 14.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/book-thief.jpg', 3),

('All Quiet on the Western Front', 'Erich Maria Remarque', 'A powerful anti-war novel depicting the experiences of German soldiers during World War I.', 13.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/all-quiet-western.jpg', 1),

-- Horror
('The Shining', 'Stephen King', 'A psychological horror novel about Jack Torrance, who becomes the winter caretaker of the isolated Overlook Hotel with his family.', 15.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/shining.jpg', 1),

('Dracula', 'Bram Stoker', 'The classic vampire novel that introduced Count Dracula and established many vampire tropes still used today.', 12.99, 'https://res.cloudinary.com/your-cloud/image/upload/v1/books/dracula.jpg', 1);

-- Insert book-genre relationships
INSERT INTO bookstore.book_genres (book_id, genre_id) VALUES
-- To Kill a Mockingbird - Classic Literature, Drama
(1, 7), (1, 14),
-- 1984 - Science Fiction, Classic Literature
(2, 5), (2, 7),
-- Pride and Prejudice - Romance, Classic Literature
(3, 4), (3, 7),
-- The Great Gatsby - Classic Literature, Drama
(4, 7), (4, 14),
-- The Catcher in the Rye - Classic Literature
(5, 7),
-- LOTR Fellowship - Fantasy, Adventure
(6, 2), (6, 8),
-- Harry Potter - Fantasy, Adventure
(7, 2), (7, 8),
-- Game of Thrones - Fantasy, Drama
(8, 2), (8, 14),
-- The Hobbit - Fantasy, Adventure
(9, 2), (9, 8),
-- Dune - Science Fiction
(10, 5),
-- Hitchhiker's Guide - Science Fiction, Comedy
(11, 5), (11, 15),
-- Foundation - Science Fiction
(12, 5),
-- Girl with Dragon Tattoo - Mystery, Thriller
(13, 3), (13, 6),
-- Gone Girl - Mystery, Thriller
(14, 3), (14, 6),
-- Da Vinci Code - Mystery, Thriller
(15, 3), (15, 6),
-- Hunger Games - Science Fiction, Adventure
(16, 5), (16, 8),
-- Fault in Our Stars - Romance, Drama
(17, 4), (17, 14),
-- Divergent - Science Fiction, Adventure
(18, 5), (18, 8),
-- Where the Wild Things Are - Adventure
(19, 8),
-- Charlotte's Web - Fiction
(20, 1),
-- Narnia - Fantasy, Adventure
(21, 2), (21, 8),
-- Pride and Prejudice and Zombies - Horror, Comedy, Romance
(22, 9), (22, 15), (22, 4),
-- Me Before You - Romance, Drama
(23, 4), (23, 14),
-- The Book Thief - Historical Fiction, Drama
(24, 10), (24, 14),
-- All Quiet on the Western Front - Historical Fiction, Drama
(25, 10), (25, 14),
-- The Shining - Horror, Thriller
(26, 9), (26, 6),
-- Dracula - Horror, Classic Literature
(27, 9), (27, 7);

-- Update sequence to ensure proper ID generation
