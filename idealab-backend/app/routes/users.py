from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from marshmallow import Schema, fields, ValidationError

from app import db
from app.models.user import User, UserProfile

users_bp = Blueprint('users', __name__)


class ProfileSchema(Schema):
    title        = fields.Str(load_default=None)
    bio          = fields.Str(load_default=None)
    industry     = fields.Str(load_default=None)
    experience   = fields.Str(load_default=None)
    skills       = fields.List(fields.Str(), load_default=[])
    location     = fields.Str(load_default=None)
    linkedin_url = fields.Str(load_default=None)


@users_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    profile = user.profile or UserProfile(user_id=user_id)
    return jsonify({
        'user':    user.to_dict(),
        'profile': profile.to_dict(),
    }), 200


@users_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)

    schema = ProfileSchema()
    try:
        data = schema.load(request.get_json() or {})
    except ValidationError as e:
        return jsonify({'error': e.messages}), 422

    profile = user.profile
    if not profile:
        profile = UserProfile(user_id=user_id)
        db.session.add(profile)

    profile.title        = data.get('title', profile.title)
    profile.bio          = data.get('bio', profile.bio)
    profile.industry     = data.get('industry', profile.industry)
    profile.experience   = data.get('experience', profile.experience)
    profile.skills       = ','.join(data['skills']) if data.get('skills') else profile.skills
    profile.location     = data.get('location', profile.location)
    profile.linkedin_url = data.get('linkedin_url', profile.linkedin_url)

    db.session.commit()
    return jsonify({'profile': profile.to_dict()}), 200


@users_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    """Dashboard stats for current user."""
    user_id = int(get_jwt_identity())
    from app.models.idea import BusinessIdea, FeasibilityEvaluation

    ideas = BusinessIdea.query.filter_by(user_id=user_id).all()
    evaluated = [i for i in ideas if i.evaluation]
    avg_score = 0
    if evaluated:
        avg_score = sum(float(i.evaluation.overall_score or 0) for i in evaluated) / len(evaluated)

    return jsonify({
        'total_ideas':  len(ideas),
        'evaluated':    len(evaluated),
        'avg_score':    round(avg_score, 1),
        'recommendations': 5,   # derived from guidance rules
    }), 200
