-- IdeaLab Sri Lanka — PostgreSQL Database Setup
-- Run this once to create the database and user

-- 1. Create database (run as postgres superuser)
CREATE DATABASE idealab_db
    WITH ENCODING 'UTF8'
    LC_COLLATE = 'en_US.UTF-8'
    LC_CTYPE   = 'en_US.UTF-8'
    TEMPLATE template0;

-- 2. Create application user
CREATE USER idealab_user WITH ENCRYPTED PASSWORD 'your_secure_password_here';
GRANT ALL PRIVILEGES ON DATABASE idealab_db TO idealab_user;

-- 3. Connect to idealab_db then run:
\c idealab_db

GRANT ALL ON SCHEMA public TO idealab_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
    GRANT ALL ON TABLES    TO idealab_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
    GRANT ALL ON SEQUENCES TO idealab_user;

-- Note: Tables are created by Flask-Migrate:
--   flask db init
--   flask db migrate -m "initial schema"
--   flask db upgrade
