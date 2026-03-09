import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import Footer from '../layouts/Footer';
import ScoreRing from '../components/ScoreRing';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80&auto=format&fit=crop';
const AVATAR_1   = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80&auto=format&fit=crop&crop=face';
const AVATAR_2   = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80&auto=format&fit=crop&crop=face';
const AVATAR_3   = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80&auto=format&fit=crop&crop=face';

export default function HomePage() {
  const { user } = useAuth();
  const { t }    = useLang();

  const HOW_STEPS = [
    { n:'01', icon:'bi-person-badge-fill', c:'#1E3A8A', title: t('buildProfile'),        desc: t('buildProfileDesc') },
    { n:'02', icon:'bi-lightbulb-fill',    c:'#14B8A6', title: t('submitIdea2'),         desc: t('submitIdea2Desc') },
    { n:'03', icon:'bi-graph-up-arrow',    c:'#6366F1', title: t('feasibilityAnalysis'), desc: t('feasibilityAnalysisDesc') },
    { n:'04', icon:'bi-map-fill',          c:'#F97316', title: t('venturePlanningStep'), desc: t('venturePlanningStepDesc') },
    { n:'05', icon:'bi-stars',             c:'#22C55E', title: t('getAIGuidance'),       desc: t('getAIGuidanceDesc') },
  ];

  const MODULES = [
    { icon: 'bi-person-badge',  label: t('buildProfile'),          c: 'bg-primary-soft text-primary-c' },
    { icon: 'bi-lightbulb',     label: t('submitIdea2'),           c: 'bg-teal-soft text-teal'         },
    { icon: 'bi-graph-up',      label: t('feasibilityAnalysis'),   c: 'bg-accent-soft text-accent'     },
    { icon: 'bi-map',           label: t('venturePlanningStep'),   c: 'bg-orange-soft text-orange'     },
    { icon: 'bi-chat-quote',    label: t('getAIGuidance'),         c: 'bg-green-soft text-green'       },
  ];

  return (
    <div className="page-enter">
      <style>{homeCSS}</style>

      {/* HERO */}
      <section className="hero-wrap">
        <div className="blob blob-1" /><div className="blob blob-2" /><div className="blob blob-3" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-badge"><span className="badge-pulse" />{t('brandTagline')}</div>
            <h1 className="hero-h1">
              {t('heroTitle').split(t('heroGradient'))[0]}
              <span className="hero-gradient">{t('heroGradient')}</span>
            </h1>
            <p className="hero-sub">{t('heroSub')}</p>
            <div className="hero-actions">
              <Link to={user ? '/dashboard' : '/signup'} className="btn-hero-primary">
                {t('heroGetStarted')} <i className="bi bi-arrow-right" />
              </Link>
              <Link to="/features" className="btn-hero-outline">
                <i className="bi bi-play-circle-fill" /> {t('heroSeeHow')}
              </Link>
            </div>
            <div className="social-proof">
              <div className="avatar-stack">
                {[AVATAR_1, AVATAR_2, AVATAR_3].map((src, i) => (
                  <img key={i} src={src} alt="user" className="proof-avatar"
                    style={{ zIndex:3-i, marginLeft:i===0?0:-10 }} />
                ))}
              </div>
              <div className="proof-text">
                <span className="proof-stars">★★★★★</span>
                <span>{t('heroTrusted')} <strong>180+ {t('heroEntrepreneurs')}</strong></span>
              </div>
            </div>
            <div className="hero-stats">
              {[
                { num:'2,400+', label:t('ideasEvaluated') },
                { num:'94%',    label:t('accuracyRate')   },
                { num:'4.9/5',  label:t('avgRating')      },
              ].map(s => (
                <div className="hstat" key={s.label}>
                  <div className="hstat-num">{s.num}</div>
                  <div className="hstat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual-wrap">
            <div className="hero-img-frame">
              <img src={HERO_IMAGE} alt="Entrepreneurs" className="hero-img" />
              <div className="img-overlay" />
            </div>
            <div className="float-card score-card">
              <div style={{fontSize:'.78rem',fontWeight:700,color:'var(--text-muted)',marginBottom:8,textTransform:'uppercase',letterSpacing:'.3px'}}>
                {t('overallScore')}
              </div>
              <ScoreRing score={91} size={90} gradientId="heroRing" />
              <div style={{marginTop:10}}>
                {[{l:t('marketFeasibility').split(' ')[0],v:88,c:'#14B8A6'},{l:t('financialFeasibility').split(' ')[0],v:92,c:'#6366F1'},{l:t('technicalFeasibility').split(' ')[0],v:85,c:'#1E3A8A'}].map(m=>(
                  <div key={m.l} style={{marginBottom:6}}>
                    <div style={{display:'flex',justifyContent:'space-between',fontSize:'.72rem',fontWeight:600,color:'var(--text-muted)',marginBottom:3}}>
                      <span>{m.l}</span><span style={{color:m.c}}>{m.v}%</span>
                    </div>
                    <div style={{height:4,borderRadius:99,background:'var(--border)'}}>
                      <div style={{height:'100%',width:m.v+'%',borderRadius:99,background:m.c}} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="float-card badge-viable">
              <div className="badge-icon-wrap" style={{background:'rgba(34,197,94,.12)'}}>
                <i className="bi bi-check-lg" style={{color:'#22C55E',fontWeight:900}} />
              </div>
              <div>
                <div style={{fontWeight:800,fontSize:'.85rem',color:'var(--text)'}}>{t('highlyViable')}</div>
                <div style={{fontSize:'.72rem',color:'var(--text-muted)'}}>CraftMarket Pro</div>
              </div>
            </div>
            <div className="float-card badge-ai">
              <div className="badge-icon-wrap" style={{background:'rgba(99,102,241,.12)'}}>
                <i className="bi bi-stars" style={{color:'#6366F1'}} />
              </div>
              <div>
                <div style={{fontWeight:800,fontSize:'.85rem',color:'var(--text)'}}>5 AI Insights</div>
                <div style={{fontSize:'.72rem',color:'var(--text-muted)'}}>Ready to review</div>
              </div>
            </div>
            <div className="deco-ring" />
          </div>
        </div>
      </section>

      {/* MODULE STRIP */}
      <section className="module-strip">
        <div className="container">
          <p className="strip-label">{t('poweredBy')}</p>
          <div className="strip-grid">
            {MODULES.map(f=>(
              <div className="strip-item" key={f.label}>
                <div className={`feature-icon strip-ico ${f.c}`}><i className={`bi ${f.icon}`} /></div>
                <span className="strip-item-label">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="hiw-section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-label mb-2">{t('howItWorks')}</div>
            <h2 className="section-title mb-3">{t('fromIdeaToInsight')}</h2>
            <p className="section-sub mx-auto">{t('howItWorksSub')}</p>
          </div>
          <div className="row g-4">
            {HOW_STEPS.map((s,i)=>(
              <div className="col-md-6 col-lg-4" key={i}>
                <div className="feature-card h-100">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="feature-icon" style={{background:`${s.c}18`}}>
                      <i className={`bi ${s.icon}`} style={{color:s.c}} />
                    </div>
                    <span style={{fontWeight:800,fontSize:'2rem',color:'var(--border)',lineHeight:1}}>{s.n}</span>
                  </div>
                  <h5 style={{fontWeight:700,marginBottom:8}}>{s.title}</h5>
                  <p style={{fontSize:'.875rem',color:'var(--text-muted)',lineHeight:1.7,margin:0}}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-blob cta-blob-1" /><div className="cta-blob cta-blob-2" />
            <div style={{position:'relative',zIndex:1,textAlign:'center'}}>
              <h2 className="cta-h2">{t('readyToValidate')}</h2>
              <p className="cta-sub">{t('joinEntrepreneurs')}</p>
              <Link to="/signup" className="btn-cta-white">
                {t('startFreeToday')} <i className="bi bi-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const homeCSS = `
  .hero-wrap{position:relative;overflow:hidden;background:linear-gradient(160deg,var(--bg) 0%,var(--bg-card) 55%,var(--bg) 100%);padding:5rem 0 4rem}
  .blob{position:absolute;border-radius:50%;pointer-events:none;filter:blur(60px);opacity:.55}
  .blob-1{width:550px;height:550px;background:radial-gradient(circle,rgba(99,102,241,.14),transparent 70%);top:-180px;right:-120px}
  .blob-2{width:400px;height:400px;background:radial-gradient(circle,rgba(20,184,166,.10),transparent 70%);bottom:-100px;left:-80px}
  .blob-3{width:300px;height:300px;background:radial-gradient(circle,rgba(30,58,138,.08),transparent 70%);top:40%;left:40%}
  .hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}
  .hero-badge{display:inline-flex;align-items:center;gap:8px;background:var(--bg-card);border:1px solid var(--border);border-radius:99px;padding:7px 18px;font-size:.82rem;font-weight:600;color:var(--primary);box-shadow:var(--shadow-sm);margin-bottom:1.5rem}
  .badge-pulse{width:7px;height:7px;border-radius:50%;background:var(--secondary);animation:pulse-h 2s infinite;flex-shrink:0}
  @keyframes pulse-h{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.4)}}
  .hero-h1{font-size:clamp(2.4rem,4.5vw,3.8rem);font-weight:800;line-height:1.13;letter-spacing:-.5px;color:var(--text);margin-bottom:1.25rem}
  .hero-gradient{background:linear-gradient(135deg,#1B4F9B 0%,#E85D26 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .hero-sub{font-size:1.05rem;color:var(--text-muted);line-height:1.75;max-width:500px;margin-bottom:2rem}
  .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:2rem}
  .btn-hero-primary{display:inline-flex;align-items:center;gap:8px;padding:.85rem 2rem;border-radius:12px;font-weight:700;font-size:1rem;background:linear-gradient(135deg,#1B4F9B,#E85D26);color:#fff;border:none;text-decoration:none;box-shadow:0 4px 18px rgba(99,102,241,.32);transition:all .2s}
  .btn-hero-primary:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(99,102,241,.40);color:#fff}
  .btn-hero-outline{display:inline-flex;align-items:center;gap:8px;padding:.85rem 1.75rem;border-radius:12px;font-weight:600;font-size:1rem;background:var(--bg-card);color:var(--text);border:1.5px solid var(--border);text-decoration:none;transition:all .2s}
  .btn-hero-outline:hover{border-color:var(--primary);color:var(--primary);transform:translateY(-2px)}
  .social-proof{display:flex;align-items:center;gap:14px;margin-bottom:2rem}
  .avatar-stack{display:flex}
  .proof-avatar{width:34px;height:34px;border-radius:50%;border:2.5px solid var(--bg-card);object-fit:cover;box-shadow:0 2px 8px rgba(0,0,0,.1)}
  .proof-text{display:flex;flex-direction:column;font-size:.82rem;color:var(--text-muted);line-height:1.4}
  .proof-stars{color:#FBBF24;font-size:.85rem;letter-spacing:1px}
  .hero-stats{display:flex;gap:2rem;flex-wrap:wrap}
  .hstat-num{font-weight:800;font-size:1.6rem;color:var(--primary);line-height:1}
  .hstat-label{font-size:.8rem;color:var(--text-muted);margin-top:2px}
  .hero-visual-wrap{position:relative}
  .hero-img-frame{border-radius:24px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.18);position:relative;aspect-ratio:4/3}
  .hero-img{width:100%;height:100%;object-fit:cover;display:block}
  .img-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 50%,rgba(15,23,42,.25) 100%)}
  .float-card{position:absolute;background:var(--bg-card);border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,.13);border:1px solid var(--border);padding:14px 16px;animation:floatY 4s ease-in-out infinite}
  @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  .score-card{bottom:-24px;left:-28px;width:190px;animation-duration:4.5s}
  .badge-viable{top:-18px;right:20px;display:flex;align-items:center;gap:10px;animation-duration:3.8s;animation-delay:.5s}
  .badge-ai{bottom:60px;right:-24px;display:flex;align-items:center;gap:10px;animation-duration:5s;animation-delay:1s}
  .badge-icon-wrap{width:34px;height:34px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1rem}
  .deco-ring{position:absolute;width:120px;height:120px;border-radius:50%;border:12px solid rgba(99,102,241,.08);top:-40px;left:-40px;z-index:-1}
  .module-strip{background:var(--bg-card);border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:2rem 0}
  .strip-label{text-align:center;font-size:.78rem;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--text-light);margin-bottom:1.5rem}
  .strip-grid{display:flex;justify-content:center;flex-wrap:wrap;gap:1rem 2.5rem}
  .strip-item{display:flex;align-items:center;gap:10px}
  .strip-ico{width:40px!important;height:40px!important;border-radius:11px!important;font-size:1.1rem!important}
  .strip-item-label{font-size:.85rem;font-weight:600;color:var(--text-muted)}
  .hiw-section{padding:5rem 0}
  .cta-section{padding:0 0 5rem}
  .cta-card{background:linear-gradient(135deg,#1B4F9B 0%,#E85D26 100%);border-radius:24px;padding:5rem 3rem;position:relative;overflow:hidden;color:#fff}
  .cta-blob{position:absolute;border-radius:50%;pointer-events:none}
  .cta-blob-1{width:350px;height:350px;background:rgba(255,255,255,.07);top:-120px;left:-80px}
  .cta-blob-2{width:250px;height:250px;background:rgba(255,255,255,.05);bottom:-80px;right:60px}
  .cta-h2{font-weight:800;font-size:clamp(1.8rem,4vw,2.6rem);margin-bottom:1rem}
  .cta-sub{opacity:.85;max-width:500px;margin:0 auto 2rem;font-size:1.05rem}
  .btn-cta-white{display:inline-flex;align-items:center;gap:8px;background:#fff;color:var(--primary);padding:.85rem 2rem;border-radius:12px;font-weight:700;font-size:1rem;text-decoration:none;transition:all .2s;box-shadow:0 4px 16px rgba(0,0,0,.15)}
  .btn-cta-white:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.2);color:var(--primary)}
  @media(max-width:991px){.hero-grid{grid-template-columns:1fr;gap:3rem}.hero-visual-wrap{display:none}}
  @media(max-width:575px){.hero-wrap{padding:3rem 0 2.5rem}.hero-h1{font-size:2.2rem}.cta-card{padding:3rem 1.5rem}}
`;
