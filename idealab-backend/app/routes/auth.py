"""Auth routes — JWT-based, no Firebase needed."""
from datetime import datetime
from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token, create_refresh_token,
    jwt_required, get_jwt_identity
)
from app import db
from app.models.user import User

auth_bp = Blueprint('auth', __name__)

def _validate_register(data):
    errors = {}
    if not data.get('name') or len(data['name'].strip()) < 2:
        errors['name'] = 'Name must be at least 2 characters.'
    email = data.get('email', '').strip().lower()
    if not email or '@' not in email:
        errors['email'] = 'Valid email is required.'
    if not data.get('password') or len(data['password']) < 6:
        errors['password'] = 'Password must be at least 6 characters.'
    return errors, email


@auth_bp.post('/register')
def register():
    data = request.get_json(silent=True) or {}
    errors, email = _validate_register(data)
    if errors:
        return jsonify({'errors': errors}), 422

    if User.query.filter_by(email=email).first():
        return jsonify({'errors': {'email': 'Email already registered.'}}), 409

    name = data['name'].strip()
    user = User(
        email    = email,
        name     = name,
        initials = User._make_initials(name),
    )
    user.set_password(data['password'])
    db.session.add(user)
    db.session.commit()

    access_token  = create_access_token(identity=str(user.id))
    refresh_token = create_refresh_token(identity=str(user.id))

    return jsonify({
        'user':          user.to_dict(),
        'access_token':  access_token,
        'refresh_token': refresh_token,
    }), 201


@auth_bp.post('/login')
def login():
    data  = request.get_json(silent=True) or {}
    email = data.get('email', '').strip().lower()
    user  = User.query.filter_by(email=email).first()

    if not user or not user.check_password(data.get('password', '')):
        return jsonify({'error': 'Invalid email or password.'}), 401

    user.last_login = datetime.utcnow()
    db.session.commit()

    access_token  = create_access_token(identity=str(user.id))
    refresh_token = create_refresh_token(identity=str(user.id))

    return jsonify({
        'user':          user.to_dict(),
        'access_token':  access_token,
        'refresh_token': refresh_token,
    })


@auth_bp.post('/refresh')
@jwt_required(refresh=True)
def refresh():
    user_id = get_jwt_identity()
    access_token = create_access_token(identity=user_id)
    return jsonify({'access_token': access_token})


@auth_bp.get('/me')
@jwt_required()
def me():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'user': user.to_dict()})
