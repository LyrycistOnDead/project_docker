-- Создание таблицы книг
CREATE TABLE IF NOT EXISTS books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price > 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Индекс для быстрого поиска по названию
CREATE INDEX IF NOT EXISTS idx_books_title ON books(title);

-- Триггер для обновления updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_books_updated_at ON books;
CREATE TRIGGER update_books_updated_at
    BEFORE UPDATE ON books
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Вставка тестовых данных (только если таблица пустая)
INSERT INTO books (title, price)
SELECT 'JavaScript для начинающих', 500
WHERE NOT EXISTS (SELECT 1 FROM books WHERE title = 'JavaScript для начинающих');

INSERT INTO books (title, price)
SELECT 'React с нуля', 800
WHERE NOT EXISTS (SELECT 1 FROM books WHERE title = 'React с нуля');

INSERT INTO books (title, price)
SELECT 'Node.js профессионал', 1200
WHERE NOT EXISTS (SELECT 1 FROM books WHERE title = 'Node.js профессионал');