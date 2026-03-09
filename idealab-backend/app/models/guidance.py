"""GuidanceRecord — FR5: stores guidance shown to user per evaluation."""
from datetime import datetime
from app import db


class GuidanceRecord(db.Model):
    __tablename__ = 'guidance_records'

    id              = db.Column(db.Integer, primary_key=True)
    evaluation_id   = db.Column(db.Integer, db.ForeignKey('feasibility_evaluations.id'), nullable=False)
    user_id         = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)

    # Explainability text (rule-to-text mapping, not AI-generated)
    explanations    = db.Column(db.JSON, default=dict)             # {dimension: [explanation strings]}
    recommendations = db.Column(db.JSON, default=list)             # [{priority, title, impact, effort, desc}]
    resources       = db.Column(db.JSON, default=list)             # training/funding/incubator refs

    created_at      = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id':              self.id,
            'evaluation_id':   self.evaluation_id,
            'explanations':    self.explanations or {},
            'recommendations': self.recommendations or [],
            'resources':       self.resources or [],
            'created_at':      self.created_at.isoformat(),
        }
