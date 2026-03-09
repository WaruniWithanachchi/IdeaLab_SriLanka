import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';

function Footer() {
  const { t } = useLang();

  return (
    <footer className="main-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
        <Link to="/" className="nv-brand footer-brand-logo text-decoration-none">
  <div className="nv-gem">
    <i className="bi bi-lightbulb-fill nv-gem-ico" />
  </div>

  <div className="nv-brand-text">
    <span className="nv-brand-main">IdeaLab</span>
    <span className="nv-brand-sub">SRI LANKA</span>
  </div>
</Link>
            <p style={{ marginBottom:'1.25rem', lineHeight:1.7, maxWidth:280 }}>
              {t('footerTagline')}
            </p>
            <div className="d-flex gap-2">
              {['bi-twitter-x','bi-linkedin','bi-github'].map(icon=>(
                <div key={icon} style={{ width:34, height:34, borderRadius:8, background:'rgba(255,255,255,.08)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,.7)' }}>
                  <i className={`bi ${icon}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-2 col-md-3 col-6">
            <div className="footer-heading">{t('platform')}</div>
            <Link to="/features" style={{ display:'block', color:'rgba(255,255,255,.6)', textDecoration:'none', marginBottom:8, fontSize:'.875rem' }}>{t('features')}</Link>
            <Link to="/about"    style={{ display:'block', color:'rgba(255,255,255,.6)', textDecoration:'none', marginBottom:8, fontSize:'.875rem' }}>{t('about')}</Link>
            <Link to="/contact"  style={{ display:'block', color:'rgba(255,255,255,.6)', textDecoration:'none', marginBottom:8, fontSize:'.875rem' }}>{t('contactUs')}</Link>
          </div>

          <div className="col-lg-2 col-md-3 col-6">
            <div className="footer-heading">{t('quickLinks')}</div>
            {[
              { label:t('buildProfile'),        path:'/dashboard/profile' },
              { label:t('submitIdea2'),          path:'/dashboard/ideas' },
              { label:t('feasibilityAnalysis'),  path:'/dashboard/results' },
              { label:t('venturePlanningStep'),  path:'/dashboard/planning' },
              { label:t('getAIGuidance'),        path:'/dashboard/guidance' },
            ].map(l=>(
              <Link key={l.label} to={l.path} style={{ display:'block', color:'rgba(255,255,255,.6)', textDecoration:'none', marginBottom:8, fontSize:'.875rem' }}>{l.label}</Link>
            ))}
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="footer-heading">{t('followUs')}</div>
            <p style={{ marginBottom:'1rem', fontSize:'.85rem' }}>
              Get the latest entrepreneurship insights and platform news.
            </p>
            <div className="d-flex gap-2">
              <input type="email" placeholder="your@email.com" className="form-control"
                style={{ background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.12)', color:'#fff', maxWidth:220, borderRadius:10, fontSize:'.875rem' }} />
              <button style={{ background:'var(--secondary)', color:'#fff', border:'none', borderRadius:10, padding:'0 1rem', fontWeight:600, fontSize:'.875rem', cursor:'pointer', whiteSpace:'nowrap' }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2" style={{ fontSize:'.8rem' }}>
          <span>© 2025 IdeaLab Sri Lanka. {t('footerRights')}</span>
          <div className="d-flex gap-3">
            <a href="#!" style={{ marginBottom:0, color:'rgba(255,255,255,.6)', textDecoration:'none' }}>{t('legalPrivacy')}</a>
            <a href="#!" style={{ marginBottom:0, color:'rgba(255,255,255,.6)', textDecoration:'none' }}>{t('legalTerms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
