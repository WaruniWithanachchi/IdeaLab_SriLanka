"""Guidance routes — FR5: Explainability & Guidance."""
from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.idea import BusinessIdea
from app.models.guidance import GuidanceRecord
from app.services.guidance_service import generate_guidance, SL_RESOURCES

guidance_bp = Blueprint('guidance', __name__)


@guidance_bp.post('/generate/<int:idea_id>')
@jwt_required()
def generate(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    if not idea.evaluation:
        return jsonify({'error': 'Run evaluation first.'}), 400

    guidance_data = generate_guidance(idea.evaluation.to_dict())

    record = GuidanceRecord(
        evaluation_id   = idea.evaluation.id,
        user_id         = user_id,
        explanations    = guidance_data['explanations'],
        recommendations = guidance_data['recommendations'],
        resources       = list(SL_RESOURCES.keys()),
    )
    db.session.add(record)
    db.session.commit()

    return jsonify({'guidance': guidance_data}), 201


@guidance_bp.get('/resources')
@jwt_required()
def get_resources():
    return jsonify({'resources': SL_RESOURCES})


@guidance_bp.get('/<int:idea_id>')
@jwt_required()
def get_guidance(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    if not idea.evaluation:
        return jsonify({'error': 'No evaluation found.'}), 404
    guidance_data = generate_guidance(idea.evaluation.to_dict())
    guidance_data['resources'] = SL_RESOURCES
    return jsonify({'guidance': guidance_data})
