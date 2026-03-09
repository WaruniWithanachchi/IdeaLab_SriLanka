"""Ideas CRUD routes — FR2: Business Idea Structuring."""
from datetime import datetime
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.idea import BusinessIdea
from app.services.nlp_service import analyse_idea_text

ideas_bp = Blueprint('ideas', __name__)

ALLOWED_INDUSTRIES = [
    'Agriculture & Farming','Technology & Software','Food & Beverage',
    'Education & Training','Healthcare & Wellness','Tourism & Hospitality',
    'E-commerce & Retail','Manufacturing','Professional Services','Other',
]


@ideas_bp.get('/')
@jwt_required()
def list_ideas():
    user_id = int(get_jwt_identity())
    ideas   = BusinessIdea.query.filter_by(user_id=user_id).order_by(BusinessIdea.updated_at.desc()).all()
    return jsonify({'ideas': [i.to_dict() for i in ideas], 'count': len(ideas)})


@ideas_bp.post('/')
@jwt_required()
def create_idea():
    user_id = int(get_jwt_identity())
    data    = request.get_json(silent=True) or {}

    if not data.get('business_name'):
        return jsonify({'error': 'business_name is required'}), 422
    if not data.get('industry') or data['industry'] not in ALLOWED_INDUSTRIES:
        return jsonify({'error': 'Valid industry is required'}), 422
    if not data.get('problem'):
        return jsonify({'error': 'problem statement is required'}), 422
    if not data.get('solution'):
        return jsonify({'error': 'solution is required'}), 422

    # NLP: assistive analysis (not decision-making)
    nlp_result = analyse_idea_text(data)

    idea = BusinessIdea(
        user_id       = user_id,
        business_name = data['business_name'],
        industry      = data['industry'],
        problem       = data['problem'],
        solution      = data['solution'],
        uvp           = data.get('uvp'),
        primary_market   = data.get('primary_market'),
        secondary_market = data.get('secondary_market'),
        market_size      = data.get('market_size'),
        acquisition      = data.get('acquisition'),
        competition      = data.get('competition'),
        revenue_streams  = data.get('revenue_streams', []),
        pricing          = data.get('pricing'),
        monthly_revenue  = data.get('monthly_revenue') or None,
        break_even       = data.get('break_even'),
        cost_structure   = data.get('cost_structure'),
        capital_required = data.get('capital_required') or None,
        team_requirements= data.get('team_requirements'),
        technology       = data.get('technology'),
        partnerships     = data.get('partnerships'),
        location_req     = data.get('location_req'),
        industry_nlp_suggested = nlp_result.get('industry_nlp_suggested'),
        keywords_extracted     = nlp_result.get('keywords_extracted', []),
        status           = data.get('status', 'draft'),
        submission_step  = data.get('submission_step', 1),
    )
    db.session.add(idea)
    db.session.commit()
    return jsonify({'idea': idea.to_dict(), 'nlp': nlp_result}), 201


@ideas_bp.get('/<int:idea_id>')
@jwt_required()
def get_idea(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    return jsonify({'idea': idea.to_dict(include_eval=True)})


@ideas_bp.patch('/<int:idea_id>')
@jwt_required()
def update_idea(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    data    = request.get_json(silent=True) or {}

    UPDATABLE = [
        'business_name','industry','problem','solution','uvp',
        'primary_market','secondary_market','market_size','acquisition','competition',
        'revenue_streams','pricing','monthly_revenue','break_even','cost_structure',
        'capital_required','team_requirements','technology','partnerships','location_req',
        'status','submission_step',
    ]
    for field in UPDATABLE:
        if field in data:
            setattr(idea, field, data[field] or None if field in ('monthly_revenue','capital_required') and not data[field] else data[field])

    if data.get('status') == 'submitted' and not idea.submitted_at:
        idea.submitted_at = datetime.utcnow()
        # Re-run NLP on submit
        nlp_result = analyse_idea_text(data)
        idea.industry_nlp_suggested = nlp_result.get('industry_nlp_suggested')
        idea.keywords_extracted     = nlp_result.get('keywords_extracted', [])

    db.session.commit()
    return jsonify({'idea': idea.to_dict()})


@ideas_bp.delete('/<int:idea_id>')
@jwt_required()
def delete_idea(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    db.session.delete(idea)
    db.session.commit()
    return jsonify({'message': f'Idea {idea_id} deleted successfully'})


@ideas_bp.post('/nlp-hint')
def nlp_hint():
    """
    Real-time NLP hint endpoint — called by frontend as user types.
    Returns industry suggestion and keywords (assistive only, no auth required for hints).
    """
    data  = request.get_json(silent=True) or {}
    text  = data.get('text', '')
    industry = data.get('industry', '')

    if not text.strip():
        return jsonify({'industry_nlp_suggested': None, 'keywords_extracted': [], 'nlp_note': 'No text provided'})

    from app.services.nlp_service import analyse_idea_text
    result = analyse_idea_text({'problem': text, 'solution': '', 'uvp': '', 'primary_market': ''})
    return jsonify(result)
