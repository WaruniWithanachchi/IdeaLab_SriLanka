"""
User model — stores entrepreneur profile.
Authentication done via JWT (no Firebase needed — keeps stack simple).
"""
from datetime import datetime
from app import db, bcrypt


class User(db.Model):
    __tablename__ = 'users'

    id            = db.Column(db.Integer, primary_key=True)
    email         = db.Column(db.String(254), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    name          = db.Column(db.String(120), nullable=False)
    initials      = db.Column(db.String(4),   nullable=False)

    # Entrepreneur profile (FR1)
    domain_experience = db.Column(db.Text)
    education_level   = db.Column(db.String(80))
    years_experience  = db.Column(db.Integer, default=0)
    skills            = db.Column(db.JSON, default=list)        # ["Python","Marketing",...]
    location          = db.Column(db.String(120))
    linkedin_url      = db.Column(db.String(256))
    bio               = db.Column(db.Text)
    avatar_url        = db.Column(db.String(512))

    # App preferences
    preferred_lang    = db.Column(db.String(5), default='en')   # 'en'|'si'|'ta'
    theme             = db.Column(db.String(10), default='light')

    # Timestamps
    created_at        = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at        = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login        = db.Column(db.DateTime)

    # Relationships
    ideas             = db.relationship('BusinessIdea', back_populates='owner', lazy='dynamic', cascade='all, delete-orphan')

    def set_password(self, password):
        self.password_hash = bcrypt.generate_password_hash(password).decode('utf-8')

    def check_password(self, password):
        return bcrypt.check_password_hash(self.password_hash, password)

    @staticmethod
    def _make_initials(name: str) -> str:
        parts = name.strip().split()
        return (''.join(p[0].upper() for p in parts[:2]) or 'U')[:4]

    def to_dict(self):
        return {
            'id':               self.id,
            'email':            self.email,
            'name':             self.name,
            'initials':         self.initials,
            'domain_experience':self.domain_experience,
            'education_level':  self.education_level,
            'years_experience': self.years_experience,
            'skills':           self.skills or [],
            'location':         self.location,
            'linkedin_url':     self.linkedin_url,
            'bio':              self.bio,
            'avatar_url':       self.avatar_url,
            'preferred_lang':   self.preferred_lang,
            'theme':            self.theme,
            'created_at':       self.created_at.isoformat(),
        }

    def __repr__(self):
        return f'<User {self.email}>'
