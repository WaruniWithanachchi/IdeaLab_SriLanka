"""
BusinessIdea model — stores FR2 (Idea Structuring) data.
5 steps from the React stepper map to fields here.
NLP-extracted fields (industry_nlp, keywords) are ASSISTIVE only.
"""
from datetime import datetime
from app import db


class BusinessIdea(db.Model):
    __tablename__ = 'business_ideas'

    id              = db.Column(db.Integer, primary_key=True)
    user_id         = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)

    # ── Step 1: Value Proposition ──
    business_name   = db.Column(db.String(200), nullable=False)
    industry        = db.Column(db.String(100), nullable=False)     # user-selected
    problem         = db.Column(db.Text, nullable=False)
    solution        = db.Column(db.Text, nullable=False)
    uvp             = db.Column(db.Text)                            # unique value prop

    # ── Step 2: Customer Segments ──
    primary_market   = db.Column(db.Text)
    secondary_market = db.Column(db.Text)
    market_size      = db.Column(db.String(200))
    acquisition      = db.Column(db.Text)
    competition      = db.Column(db.Text)

    # ── Step 3: Revenue Model ──
    revenue_streams  = db.Column(db.JSON, default=list)             # ["Product Sales","Commission",...]
    pricing          = db.Column(db.Text)
    monthly_revenue  = db.Column(db.Numeric(15, 2))
    break_even       = db.Column(db.String(50))
    cost_structure   = db.Column(db.Text)

    # ── Step 4: Resource Needs ──
    capital_required = db.Column(db.Numeric(15, 2))
    team_requirements= db.Column(db.Text)
    technology       = db.Column(db.Text)
    partnerships     = db.Column(db.Text)
    location_req     = db.Column(db.Text)

    # ── NLP Assistive Fields (not used for scoring) ──
    # Academic justification: NLP is supportive, not authoritative.
    # These fields are for display/classification only.
    industry_nlp_suggested = db.Column(db.String(100))              # NLP suggestion (informational)
    keywords_extracted     = db.Column(db.JSON, default=list)       # extracted keywords

    # ── Status ──
    status          = db.Column(db.String(30), default='draft')     # draft|submitted|evaluating|evaluated
    submission_step = db.Column(db.Integer, default=1)              # last saved step

    # ── Timestamps ──
    created_at      = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at      = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    submitted_at    = db.Column(db.DateTime)

    # ── Relationships ──
    owner           = db.relationship('User', back_populates='ideas')
    evaluation      = db.relationship('FeasibilityEvaluation', back_populates='idea', uselist=False, cascade='all, delete-orphan')
    venture_plan    = db.relationship('VenturePlan', back_populates='idea', uselist=False, cascade='all, delete-orphan')

    def to_dict(self, include_eval=False):
        data = {
            'id':                 self.id,
            'user_id':            self.user_id,
            'business_name':      self.business_name,
            'industry':           self.industry,
            'problem':            self.problem,
            'solution':           self.solution,
            'uvp':                self.uvp,
            'primary_market':     self.primary_market,
            'secondary_market':   self.secondary_market,
            'market_size':        self.market_size,
            'acquisition':        self.acquisition,
            'competition':        self.competition,
            'revenue_streams':    self.revenue_streams or [],
            'pricing':            self.pricing,
            'monthly_revenue':    float(self.monthly_revenue or 0),
            'break_even':         self.break_even,
            'cost_structure':     self.cost_structure,
            'capital_required':   float(self.capital_required or 0),
            'team_requirements':  self.team_requirements,
            'technology':         self.technology,
            'partnerships':       self.partnerships,
            'location_req':       self.location_req,
            'industry_nlp_suggested': self.industry_nlp_suggested,
            'keywords_extracted': self.keywords_extracted or [],
            'status':             self.status,
            'submission_step':    self.submission_step,
            'created_at':         self.created_at.isoformat(),
            'updated_at':         self.updated_at.isoformat(),
        }
        if include_eval and self.evaluation:
            data['evaluation'] = self.evaluation.to_dict()
        return data

    def __repr__(self):
        return f'<Idea {self.business_name} [{self.status}]>'
