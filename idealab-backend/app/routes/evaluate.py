from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from app.models.idea import BusinessIdea
from app.services.evaluation_engine import save_evaluation_for_idea

evaluate_bp = Blueprint('evaluate', __name__)


@evaluate_bp.post('/run/<int:idea_id>')
@jwt_required()
def run_feasibility(idea_id):
    user_id = int(get_jwt_identity())
    idea = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()

    if idea.status not in ('submitted', 'evaluated'):
        return jsonify({'error': 'Idea must be submitted before evaluation.'}), 400

    evaluation = save_evaluation_for_idea(idea)

    return jsonify({
        'evaluation': evaluation.to_dict(),
        'idea': idea.to_dict()
    }), 201


@evaluate_bp.get('/result/<int:idea_id>')
@jwt_required()
def get_result(idea_id):
    user_id = int(get_jwt_identity())
    idea = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()

    if not idea.evaluation:
        return jsonify({'error': 'No evaluation found. Run evaluation first.'}), 404

    return jsonify({
        'evaluation': idea.evaluation.to_dict(),
        'idea': idea.to_dict()
    }), 200