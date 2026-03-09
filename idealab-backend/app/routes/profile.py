"""Profile routes — FR1 Entrepreneur Profile."""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.user import User

profile_bp = Blueprint('profile', __name__)

UPDATABLE = [
    'name','domain_experience','education_level','years_experience',
    'skills','location','linkedin_url','bio','avatar_url',
    'preferred_lang','theme',
]

@profile_bp.get('/')
@jwt_required()
def get_profile():
    user = User.query.get(int(get_jwt_identity()))
    return jsonify({'user': user.to_dict()})


@profile_bp.patch('/')
@jwt_required()
def update_profile():
    user = User.query.get_or_404(int(get_jwt_identity()))
    data = request.get_json(silent=True) or {}
    for field in UPDATABLE:
        if field in data:
            if field == 'name' and data['name']:
                user.name     = data['name'].strip()
                user.initials = User._make_initials(user.name)
            else:
                setattr(user, field, data[field])
    db.session.commit()
    return jsonify({'user': user.to_dict()})


@profile_bp.get('/dashboard-stats')
@jwt_required()
def dashboard_stats():
    """Aggregate stats for dashboard home."""
    from app.models.idea import BusinessIdea
    from app.models.evaluation import FeasibilityEvaluation
    import sqlalchemy as sa

    user_id = int(get_jwt_identity())
    ideas   = BusinessIdea.query.filter_by(user_id=user_id).all()
    evals   = [i.evaluation for i in ideas if i.evaluation]

    scores  = [e.overall_score for e in evals if e.overall_score is not None]
    avg     = round(sum(scores) / len(scores), 1) if scores else 0

    recent  = sorted(ideas, key=lambda i: i.updated_at, reverse=True)[:5]

    return jsonify({
        'total_ideas':   len(ideas),
        'evaluated':     len(evals),
        'avg_score':     avg,
        'draft_count':   sum(1 for i in ideas if i.status == 'draft'),
        'recent_ideas':  [i.to_dict() for i in recent],
    })
