import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import Footer from '../layouts/Footer';

function AboutPage() {
  const { t } = useLang();

  const CARDS = [
    { icon:'bi-mortarboard',  color:'bg-primary-soft text-primary-c', title: t('ourMission'),   desc:'Built on proven frameworks from top business schools and lean startup methodologies.' },
    { icon:'bi-cpu',          color:'bg-accent-soft text-accent',     title:'AI-Powered',        desc:'Models trained on thousands of startup outcomes for accurate, contextual scoring.' },
    { icon:'bi-shield-check', color:'bg-teal-soft text-teal',         title:'Unbiased Analysis', desc:'Objective criteria ensure fair, evidence-based assessments every time.' },
    { icon:'bi-people',       color:'bg-orange-soft text-orange',     title:'Built for Founders',desc:'Designed with real entrepreneurs through months of user research and iteration.' },
  ];

  const TIMELINE = [
    { year:'2022', icon:'bi-calendar3', title:'Research Phase',  desc:'Conducted interviews with 50+ early-stage entrepreneurs to identify pain points in idea validation.' },
    { year:'2023', icon:'bi-tools',     title:'Platform Built',  desc:'Developed the core evaluation engine, integrating feasibility models and AI guidance systems.' },
    { year:'2024', icon:'bi-rocket',    title:'Beta Launch',     desc:'Launched to 200 beta users across 12 countries, refining the scoring algorithms with real data.' },
    { year:'2025', icon:'bi-globe2',    title:'Public Release',  desc:'Opened IdeaLab Sri Lanka to all entrepreneurs, with trilingual support and new modules.' },
  ];

  return (
    <div className="page-enter">
      <section style={{ background:'linear-gradient(160deg,var(--bg),var(--bg-card))', padding:'5rem 0 3rem' }}>
        <div className="container">
          <div className="section-label mb-2">{t('aboutTitle')}</div>
          <h1 className="section-title mb-3">{t('aboutSub')}</h1>
          <p style={{ color:'var(--text-muted)', maxWidth:620, fontSize:'1.05rem', lineHeight:1.75 }}>
            {t('ourMissionText')}
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5 align-items-center mb-5">
            <div className="col-lg-6">
              <div className="section-label mb-2">{t('ourMission')}</div>
              <h2 style={{ fontWeight:800, fontSize:'2rem', marginBottom:'1.25rem', color:'var(--text)' }}>
                {t('aboutTitle')}
              </h2>
              <p style={{ color:'var(--text-muted)', lineHeight:1.8, marginBottom:'1rem' }}>
                {t('ourMissionText')}
              </p>
              <Link to="/signup" style={{ display:'inline-flex', alignItems:'center', gap:8, marginTop:'1.5rem', background:'linear-gradient(135deg,var(--primary),var(--accent))', color:'#fff', padding:'.75rem 1.75rem', borderRadius:10, fontWeight:700, fontSize:'.95rem', textDecoration:'none' }}>
                {t('getStarted')} <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                {CARDS.map(c=>(
                  <div className="col-6" key={c.title}>
                    <div style={{ background:'var(--bg-card)', borderRadius:'var(--radius)', border:'1px solid var(--border)', padding:'1.5rem', transition:'all .2s' }}>
                      <div className={`feature-icon mb-3 ${c.color}`} style={{ width:44, height:44 }}>
                        <i className={`bi ${c.icon}`} />
                      </div>
                      <h6 style={{ fontWeight:700, marginBottom:6, color:'var(--text)' }}>{c.title}</h6>
                      <p style={{ fontSize:'.82rem', color:'var(--text-muted)', margin:0, lineHeight:1.6 }}>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h3 style={{ fontWeight:800, marginBottom:'2rem', color:'var(--text)' }}>Our Journey</h3>
          <div className="row g-4">
            {TIMELINE.map(item=>(
              <div className="col-md-6 col-lg-3" key={item.year}>
                <div style={{ display:'flex', gap:14, alignItems:'center', marginBottom:12 }}>
                  <div style={{ width:40, height:40, borderRadius:'50%', background:'linear-gradient(135deg,var(--primary),var(--accent))', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'.9rem' }}>
                    <i className={`bi ${item.icon}`} />
                  </div>
                  <span style={{ fontWeight:800, fontSize:'1.2rem', color:'var(--primary)' }}>{item.year}</span>
                </div>
                <h6 style={{ fontWeight:700, marginBottom:6, color:'var(--text)' }}>{item.title}</h6>
                <p style={{ fontSize:'.85rem', color:'var(--text-muted)', lineHeight:1.6, margin:0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default AboutPage;
