"""VenturePlan model — FR4: Venture Planning & Documentation."""
from datetime import datetime
from app import db


class VenturePlan(db.Model):
    __tablename__ = 'venture_plans'

    id              = db.Column(db.Integer, primary_key=True)
    idea_id         = db.Column(db.Integer, db.ForeignKey('business_ideas.id'), nullable=False, unique=True)

    # Executive summary (Jinja2-generated from evaluation)
    exec_summary    = db.Column(db.Text)
    mission         = db.Column(db.Text)
    vision          = db.Column(db.Text)

    # Business model canvas elements
    value_props     = db.Column(db.JSON, default=list)
    customer_segs   = db.Column(db.JSON, default=list)
    channels        = db.Column(db.JSON, default=list)
    revenue_sources = db.Column(db.JSON, default=list)
    cost_items      = db.Column(db.JSON, default=list)
    key_partners    = db.Column(db.JSON, default=list)
    key_activities  = db.Column(db.JSON, default=list)
    key_resources   = db.Column(db.JSON, default=list)

    # Roadmap
    milestones      = db.Column(db.JSON, default=list)             # [{phase, title, timeline, actions}]
    kpis            = db.Column(db.JSON, default=list)

    # Financial projections (derived from evaluation data)
    projections     = db.Column(db.JSON, default=dict)             # {month1:{revenue,cost,profit},...}

    # Document URLs (generated files stored in /static/documents/)
    pdf_url         = db.Column(db.String(512))
    docx_url        = db.Column(db.String(512))

    created_at      = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at      = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    idea            = db.relationship('BusinessIdea', back_populates='venture_plan')

    def to_dict(self):
        return {
            'id':              self.id,
            'idea_id':         self.idea_id,
            'exec_summary':    self.exec_summary,
            'mission':         self.mission,
            'vision':          self.vision,
            'value_props':     self.value_props or [],
            'customer_segs':   self.customer_segs or [],
            'channels':        self.channels or [],
            'revenue_sources': self.revenue_sources or [],
            'cost_items':      self.cost_items or [],
            'key_partners':    self.key_partners or [],
            'key_activities':  self.key_activities or [],
            'key_resources':   self.key_resources or [],
            'milestones':      self.milestones or [],
            'kpis':            self.kpis or [],
            'projections':     self.projections or {},
            'pdf_url':         self.pdf_url,
            'docx_url':        self.docx_url,
            'created_at':      self.created_at.isoformat(),
        }
