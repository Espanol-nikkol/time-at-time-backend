-- init.sql
-- Дополнительные настройки базы данных

-- Устанавливаем кодировку UTF-8
ALTER DATABASE time_converter CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Создаем дополнительные привилегии (если нужно)
GRANT ALL PRIVILEGES ON time_converter.* TO 'time-converter'@'%';
FLUSH PRIVILEGES;
