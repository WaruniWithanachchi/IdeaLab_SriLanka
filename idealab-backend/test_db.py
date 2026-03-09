#!/usr/bin/env python
"""Test database connection and migration status"""
from app import create_app, db
from sqlalchemy import text
import os

app = create_app()
with app.app_context():
    try:
        result = db.session.execute(text('SELECT 1'))
        print("✓ Database connection successful")
        
        # Check if any migration files exist
        migration_path = 'migrations/versions'
        if os.path.exists(migration_path):
            files = os.listdir(migration_path)
            print(f"Migration files: {files if files else 'NONE - No migrations created yet'}")
        else:
            print("Migration folder doesn't exist")
            
        # Try to get the current database version
        try:
            result = db.session.execute(text('SELECT version_num FROM alembic_version'))
            version = result.fetchone()
            print(f"Current database version: {version[0] if version else 'No version'}")
        except Exception as ve:
            print(f"Database version check: No migrations applied yet ({ve})")
            
    except Exception as e:
        print(f"✗ Database connection error: {e}")
        print(f"Error type: {type(e).__name__}")
