from datetime import datetime
from app import db


class EvaluationDimension(db.Model):
    __tablename__ = 'evaluation_dimensions'

    id = db.Column(db.Integer, primary_key=True)
    evaluation_id = db.Column(
        db.Integer,
        db.ForeignKey('feasibility_evaluations.id'),
        nullable=False,
        index=True
    )

    # market | financial | technical | operational
    dimension = db.Column(db.String(50), nullable=False)
    score = db.Column(db.Float, nullable=False)
    weight = db.Column(db.Float, nullable=False)

    summary = db.Column(db.Text)
    profile = db.Column(db.String(30))  # Strong | Moderate | Weak | Critical

    key_assumptions = db.Column(db.JSON, default=list)
    rule_triggers = db.Column(db.JSON, default=list)
    strengths = db.Column(db.JSON, default=list)
    weaknesses = db.Column(db.JSON, default=list)
    risks = db.Column(db.JSON, default=list)
    recommendations = db.Column(db.JSON, default=list)

    evaluation = db.relationship('FeasibilityEvaluation', back_populates='dimensions')

    def to_dict(self):
        return {
            'dimension': self.dimension,
            'score': round(self.score or 0, 2),
            'weight': self.weight,
            'weighted_score': round((self.score or 0) * (self.weight or 0), 2),
            'summary': self.summary,
            'profile': self.profile,
            'key_assumptions': self.key_assumptions or [],
            'rule_triggers': self.rule_triggers or [],
            'strengths': self.strengths or [],
            'weaknesses': self.weaknesses or [],
            'risks': self.risks or [],
            'recommendations': self.recommendations or [],
        }


class FeasibilityEvaluation(db.Model):
    __tablename__ = 'feasibility_evaluations'

    id = db.Column(db.Integer, primary_key=True)
    idea_id = db.Column(
        db.Integer,
        db.ForeignKey('business_ideas.id'),
        nullable=False,
        unique=True
    )

    overall_score = db.Column(db.Float, default=0)
    risk_adjusted_score = db.Column(db.Float, default=0)
    optimistic_score = db.Column(db.Float, default=0)
    confidence_score = db.Column(db.Float, default=0)

    verdict = db.Column(db.String(50))
    readiness_stage = db.Column(db.String(50))

    market_score = db.Column(db.Float, default=0)
    financial_score = db.Column(db.Float, default=0)
    technical_score = db.Column(db.Float, default=0)
    operational_score = db.Column(db.Float, default=0)

    market_profile = db.Column(db.String(30))
    financial_profile = db.Column(db.String(30))
    technical_profile = db.Column(db.String(30))
    operational_profile = db.Column(db.String(30))

    strengths = db.Column(db.JSON, default=list)
    weaknesses = db.Column(db.JSON, default=list)
    contradictions = db.Column(db.JSON, default=list)
    risks = db.Column(db.JSON, default=list)
    critical_assumptions = db.Column(db.JSON, default=list)
    missing_critical_fields = db.Column(db.JSON, default=list)
    recommendations = db.Column(db.JSON, default=list)

    localization_applied = db.Column(db.Boolean, default=True)
    localized_market_notes = db.Column(db.JSON, default=list)
    localized_financial_constraints = db.Column(db.JSON, default=list)
    localized_operational_risks = db.Column(db.JSON, default=list)
    localized_consumer_behavior_flags = db.Column(db.JSON, default=list)
    localized_industry_constraints = db.Column(db.JSON, default=list)
    localized_recommendations = db.Column(db.JSON, default=list)

    engine_version = db.Column(db.String(20), default='3.0')
    evaluated_at = db.Column(db.DateTime, default=datetime.utcnow)

    idea = db.relationship('BusinessIdea', back_populates='evaluation')
    dimensions = db.relationship(
        'EvaluationDimension',
        back_populates='evaluation',
        cascade='all, delete-orphan'
    )

    def to_dict(self):
        return {
            'id': self.id,
            'idea_id': self.idea_id,
            'overall_score': round(self.overall_score or 0, 2),
            'risk_adjusted_score': round(self.risk_adjusted_score or 0, 2),
            'optimistic_score': round(self.optimistic_score or 0, 2),
            'confidence_score': round(self.confidence_score or 0, 2),
            'verdict': self.verdict,
            'readiness_stage': self.readiness_stage,
            'dimension_scores': {
                'market': round(self.market_score or 0, 2),
                'financial': round(self.financial_score or 0, 2),
                'technical': round(self.technical_score or 0, 2),
                'operational': round(self.operational_score or 0, 2),
            },
            'dimension_profiles': {
                'market': self.market_profile,
                'financial': self.financial_profile,
                'technical': self.technical_profile,
                'operational': self.operational_profile,
            },
            'strengths': self.strengths or [],
            'weaknesses': self.weaknesses or [],
            'contradictions': self.contradictions or [],
            'risks': self.risks or [],
            'critical_assumptions': self.critical_assumptions or [],
            'missing_critical_fields': self.missing_critical_fields or [],
            'recommendations': self.recommendations or [],
            'localization_applied': self.localization_applied,
            'localized_market_notes': self.localized_market_notes or [],
            'localized_financial_constraints': self.localized_financial_constraints or [],
            'localized_operational_risks': self.localized_operational_risks or [],
            'localized_consumer_behavior_flags': self.localized_consumer_behavior_flags or [],
            'localized_industry_constraints': self.localized_industry_constraints or [],
            'localized_recommendations': self.localized_recommendations or [],
            'dimensions': [d.to_dict() for d in self.dimensions],
            'engine_version': self.engine_version,
            'evaluated_at': self.evaluated_at.isoformat() if self.evaluated_at else None,
        }

    def __repr__(self):
        return f'<Evaluation idea={self.idea_id} score={self.overall_score}>'