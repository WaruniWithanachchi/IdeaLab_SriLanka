import os
from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from dotenv import load_dotenv
from flask_migrate import Migrate

load_dotenv()

db = SQLAlchemy()
jwt = JWTManager()
bcrypt = Bcrypt()

def create_app():
    app = Flask(__name__)

    # Config
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")

    # Enable CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)

    migrate = Migrate(app, db)

    # Register Auth routes
    from app.routes.auth import auth_bp
    app.register_blueprint(auth_bp, url_prefix="/api/auth")

    # Register Profile routes
    from app.routes.profile import profile_bp
    app.register_blueprint(profile_bp, url_prefix="/api/profile")

    # Register Ideas routes
    from app.routes.ideas import ideas_bp
    app.register_blueprint(ideas_bp, url_prefix="/api/ideas")

    # Register Evaluation routes
    from app.routes.evaluate import evaluate_bp
    app.register_blueprint(evaluate_bp, url_prefix="/api/evaluate")

    # Register Planning routes
    from app.routes.planning import planning_bp
    app.register_blueprint(planning_bp, url_prefix="/api/planning")

    # Register Guidance routes
    from app.routes.guidance import guidance_bp
    app.register_blueprint(guidance_bp, url_prefix="/api/guidance")

    return app