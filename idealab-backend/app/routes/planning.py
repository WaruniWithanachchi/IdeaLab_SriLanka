"""Planning routes — FR4: Venture Planning & Documentation."""
import os
from flask import Blueprint, request, jsonify, send_file, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.idea import BusinessIdea
from app.models.planning import VenturePlan
from app.services.planning_service import generate_plan, generate_pdf_bytes, generate_docx_bytes
import io

planning_bp = Blueprint('planning', __name__)


@planning_bp.post('/generate/<int:idea_id>')
@jwt_required()
def generate(idea_id):
    """Generate venture plan from evaluation results."""
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()

    if not idea.evaluation:
        return jsonify({'error': 'Run feasibility evaluation before generating plan.'}), 400

    eval_dict = idea.evaluation.to_dict()
    idea_dict = idea.to_dict()
    plan_data = generate_plan(idea_dict, eval_dict)

    # Create or update plan
    if idea.venture_plan:
        plan = idea.venture_plan
    else:
        plan = VenturePlan(idea_id=idea.id)
        db.session.add(plan)

    for key, val in plan_data.items():
        if hasattr(plan, key):
            setattr(plan, key, val)

    db.session.commit()
    return jsonify({'plan': plan.to_dict()}), 201


@planning_bp.get('/<int:idea_id>')
@jwt_required()
def get_plan(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    if not idea.venture_plan:
        return jsonify({'error': 'No venture plan found. Generate one first.'}), 404
    return jsonify({'plan': idea.venture_plan.to_dict()})


@planning_bp.get('/export/pdf/<int:idea_id>')
@jwt_required()
def export_pdf(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    if not idea.venture_plan or not idea.evaluation:
        return jsonify({'error': 'Generate evaluation and plan first.'}), 400

    pdf_bytes = generate_pdf_bytes(idea.to_dict(), idea.venture_plan.to_dict(), idea.evaluation.to_dict())
    filename  = f"IdeaLab_Report_{idea.business_name.replace(' ', '_')}.pdf"
    return send_file(io.BytesIO(pdf_bytes), mimetype='application/pdf',
                     as_attachment=True, download_name=filename)


@planning_bp.get('/export/docx/<int:idea_id>')
@jwt_required()
def export_docx(idea_id):
    user_id = int(get_jwt_identity())
    idea    = BusinessIdea.query.filter_by(id=idea_id, user_id=user_id).first_or_404()
    if not idea.venture_plan or not idea.evaluation:
        return jsonify({'error': 'Generate evaluation and plan first.'}), 400

    docx_bytes = generate_docx_bytes(idea.to_dict(), idea.venture_plan.to_dict(), idea.evaluation.to_dict())
    filename   = f"IdeaLab_VenturePlan_{idea.business_name.replace(' ', '_')}.docx"
    return send_file(io.BytesIO(docx_bytes),
                     mimetype='application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                     as_attachment=True, download_name=filename)
