import React from 'react';
import { useLang } from '../context/LanguageContext';
import Footer from '../layouts/Footer';

function FeaturesPage() {
  const { t } = useLang();

  const FEATURES = [
    { icon:'bi-person-badge-fill', tag:'FR1', color:'var(--primary)', bg:'bg-primary-soft',
      title:t('buildProfile'), desc:'Create a comprehensive profile — skills, experience, education, and goals — that powers personalized evaluations.',
      points:['Skill assessment matrix','Experience mapping','Domain expertise scoring','Goal alignment check'] },
    { icon:'bi-lightbulb-fill', tag:'FR2', color:'var(--secondary)', bg:'bg-teal-soft',
      title:t('submitIdea2'), desc:'Transform vague concepts into structured business models using guided templates and intelligent NLP prompting.',
      points:['Problem-solution canvas','Value proposition builder','NLP industry classification','Revenue model frameworks'] },
    { icon:'bi-graph-up-arrow', tag:'FR3', color:'var(--accent)', bg:'bg-accent-soft',
      title:t('feasibilityAnalysis'), desc:'Rule-based scoring across market, financial, technical, and operational viability dimensions.',
      points:['Market size & growth analysis','Competitive landscape mapping','Financial projection modeling','Transparent rule-based scoring'] },
    { icon:'bi-map-fill', tag:'FR4', color:'#F97316', bg:'bg-orange-soft',
      title:t('venturePlanningStep'), desc:'Auto-generate strategic roadmaps, milestones, and resource plans aligned with your evaluation scores.',
      points:['Dynamic milestone planner','Resource allocation guide','PDF / DOCX export','Investor readiness checklist'] },
    { icon:'bi-stars', tag:'FR5', color:'#22C55E', bg:'bg-green-soft',
      title:t('getAIGuidance'), desc:'Transparent, rule-derived recommendations you can understand and act on immediately.',
      points:['Plain-language insights','Rule-to-text explanations','Sri Lankan resource links','Priority action list'] },
  ];

  return (
    <div className="page-enter">
      <section style={{ background:'linear-gradient(160deg,var(--bg),var(--bg-card))', padding:'5rem 0 3rem' }}>
        <div className="container">
          <div className="section-label mb-2">{t('features')}</div>
          <h1 className="section-title mb-3">{t('featuresTitle')}</h1>
          <p style={{ color:'var(--text-muted)', maxWidth:600, fontSize:'1.05rem', lineHeight:1.75 }}>
            {t('featuresSub')}
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {FEATURES.map((f,i)=>(
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="feature-card h-100">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className={`feature-icon ${f.bg}`} style={{ color:f.color }}>
                      <i className={`bi ${f.icon}`} />
                    </div>
                    <span style={{ fontWeight:700, fontSize:'.78rem', padding:'4px 10px', borderRadius:8, background:'var(--bg)', color:f.color, border:'1.5px solid var(--border)' }}>
                      {f.tag}
                    </span>
                  </div>
                  <h5 style={{ fontWeight:700, marginBottom:10, color:'var(--text)' }}>{f.title}</h5>
                  <p style={{ fontSize:'.875rem', color:'var(--text-muted)', lineHeight:1.65, marginBottom:16 }}>{f.desc}</p>
                  <ul style={{ listStyle:'none', padding:0, margin:0 }}>
                    {f.points.map(p=>(
                      <li key={p} className="d-flex align-items-center gap-2 mb-1"
                        style={{ fontSize:'.82rem', color:'var(--text-muted)' }}>
                        <i className="bi bi-check2" style={{ color:f.color, fontWeight:700 }} />{p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default FeaturesPage;
