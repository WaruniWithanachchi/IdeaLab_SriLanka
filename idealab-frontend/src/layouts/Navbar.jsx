import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLang, LANGUAGES } from '../context/LanguageContext';

export default function Navbar({ onAlert }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { lang, setLanguage, t } = useLang();
  const navigate   = useNavigate();
  const location   = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  useEffect(() => { setMenuOpen(false); setDropOpen(false); setLangOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); onAlert(t('logout') + ' ✓', 'info'); };

  const navLinks = [
    { to:'/',         label: t('home'),     end:true },
    { to:'/about',    label: t('about')              },
    { to:'/features', label: t('features')           },
    { to:'/contact',  label: t('contact')            },
  ];

  const langFlags = { en:'🇬🇧', si:'🇱🇰', ta:'🇱🇰' };
  const langLabels = { en:'EN', si:'සිං', ta:'தமி' };

  return (
    <>
      <style>{CSS(isDark)}</style>
      <nav className={`nv-root${scrolled ? ' scrolled' : ''}`}>
        <div className="nv-inner">

          {/* ── Brand ── */}
          <Link to="/" className="nv-brand">
            <div className="nv-gem">
              <i className="bi bi-lightbulb-fill nv-gem-ico" />
            </div>
            <div className="nv-brand-text">
              <span className="nv-brand-main">IdeaLab</span>
              <span className="nv-brand-sub">SRI LANKA</span>
            </div>
          </Link>

          {/* ── Desktop links ── */}
          <ul className="nv-links">
            {navLinks.map(l => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end}
                  className={({ isActive }) => `nv-pill${isActive ? ' active' : ''}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            {user && (
              <li>
                <NavLink to="/dashboard"
                  className={({ isActive }) => `nv-pill${isActive ? ' active' : ''}`}>
                  {t('dashboard')}
                </NavLink>
              </li>
            )}
          </ul>

          {/* ── Right controls ── */}
          <div className="nv-right">

            {/* Language picker */}
            <div style={{ position:'relative' }}>
              <button className="nv-ctrl-btn" onClick={() => setLangOpen(o=>!o)} title="Language">
                <span style={{ fontSize:'1rem' }}>{langFlags[lang]}</span>
                <span style={{ fontSize:'0.78rem', fontWeight:700 }}>{langLabels[lang]}</span>
                <i className={`bi bi-chevron-down nv-chev${langOpen?' open':''}`} />
              </button>
              {langOpen && (
                <>
                  <div className="nv-overlay" onClick={() => setLangOpen(false)} />
                  <div className="nv-dropdown lang-drop">
                    {Object.values(LANGUAGES).map(l => (
                      <button key={l.code}
                        className={`nv-drop-item${lang===l.code?' selected':''}`}
                        onClick={() => { setLanguage(l.code); setLangOpen(false); }}>
                        <span style={{ fontSize:'1.1rem' }}>{l.flag}</span>
                        <span>{l.label}</span>
                        {lang===l.code && <i className="bi bi-check2 ms-auto" style={{ color:'var(--primary)' }} />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Theme toggle */}
            <button className="nv-ctrl-btn nv-theme-btn" onClick={toggleTheme}
              title={isDark ? t('lightMode') : t('darkMode')}>
              <i className={`bi bi-${isDark ? 'sun-fill' : 'moon-fill'}`}
                style={{ color: isDark ? '#FBBF24' : '#64748B', fontSize:'0.95rem' }} />
            </button>

            {/* Auth */}
            {!user ? (
              <>
                <Link to="/login" className="nv-ghost">{t('login')}</Link>
                <Link to="/signup" className="nv-cta">
                  <span className="nv-cta-pulse" />{t('getStarted')}
                </Link>
              </>
            ) : (
              <div style={{ position:'relative' }}>
                <div className="nv-user-chip" onClick={() => setDropOpen(o=>!o)}>
                  <div className="nv-avatar">{user.initials}</div>
                  <span className="nv-uname">{user.name.split(' ')[0]}</span>
                  <i className={`bi bi-chevron-down nv-chev${dropOpen?' open':''}`} />
                </div>
                {dropOpen && (
                  <>
                    <div className="nv-overlay" onClick={() => setDropOpen(false)} />
                    <div className="nv-dropdown user-drop">
                      <div className="nv-drop-meta">
                        <div className="nv-avatar lg">{user.initials}</div>
                        <div>
                          <div className="nv-drop-name">{user.name}</div>
                          <div className="nv-drop-email">{user.email}</div>
                        </div>
                      </div>
                      <div className="nv-drop-divider" />
                      {[
                        { to:'/dashboard',         icon:'bi-speedometer2', label:t('dashboard'),  bg:'bg-primary-soft', ic:'text-primary-c' },
                        { to:'/dashboard/profile', icon:'bi-person',       label:t('myProfile'),  bg:'bg-teal-soft',    ic:'text-teal'      },
                        { to:'/dashboard/ideas',   icon:'bi-lightbulb',    label:t('myIdeas'),    bg:'bg-accent-soft',  ic:'text-accent'    },
                      ].map(d => (
                        <Link key={d.to} to={d.to} className="nv-drop-item" onClick={() => setDropOpen(false)}>
                          <div className={`nv-drop-ico ${d.bg} ${d.ic}`}><i className={`bi ${d.icon}`} /></div>
                          {d.label}
                        </Link>
                      ))}
                      <div className="nv-drop-divider" />
                      <button className="nv-drop-item danger" onClick={handleLogout}>
                        <div className="nv-drop-ico bg-red-soft text-red"><i className="bi bi-box-arrow-right" /></div>
                        {t('logout')}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button className={`nv-ham${menuOpen?' open':''}`} onClick={() => setMenuOpen(o=>!o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mob-menu">
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} end={l.end}
              className={({ isActive }) => `mob-link${isActive?' active':''}`}>
              <span className="mob-ico bg-primary-soft text-primary-c">
                <i className={`bi bi-${l.to==='/'?'house':l.to==='/about'?'info-circle':l.to==='/features'?'grid-3x3-gap':'envelope'}`} />
              </span>
              {l.label}
            </NavLink>
          ))}
          {user && (
            <NavLink to="/dashboard" className={({isActive})=>`mob-link${isActive?' active':''}`}>
              <span className="mob-ico bg-accent-soft text-accent"><i className="bi bi-speedometer2" /></span>
              {t('dashboard')}
            </NavLink>
          )}
          <div className="mob-divider" />

          {/* Language row */}
          <div style={{ display:'flex', gap:8, padding:'0.5rem 0' }}>
            {Object.values(LANGUAGES).map(l => (
              <button key={l.code}
                onClick={() => setLanguage(l.code)}
                style={{
                  flex:1, padding:'0.6rem', borderRadius:10, border:'1.5px solid',
                  borderColor: lang===l.code ? 'var(--primary)' : 'var(--border)',
                  background: lang===l.code ? 'rgba(59,130,246,0.08)' : 'var(--bg-card)',
                  color: lang===l.code ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight:700, fontSize:'0.8rem', cursor:'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center', gap:6,
                }}>
                {l.flag} {l.code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button className="mob-link" onClick={toggleTheme}
            style={{ color: isDark ? '#FBBF24' : 'var(--text-muted)' }}>
            <span className="mob-ico" style={{ background: isDark ? 'rgba(251,191,36,0.1)' : 'var(--bg-secondary)' }}>
              <i className={`bi bi-${isDark?'sun-fill':'moon-fill'}`} style={{ color: isDark?'#FBBF24':'#64748B' }} />
            </span>
            {isDark ? t('lightMode') : t('darkMode')}
          </button>

          <div className="mob-divider" />
          {!user ? (
            <>
              <Link to="/login" className="mob-link">
                <span className="mob-ico bg-teal-soft text-teal"><i className="bi bi-person" /></span>
                {t('login')}
              </Link>
              <Link to="/signup" className="mob-cta">
                <i className="bi bi-rocket-takeoff-fill" />{t('getStarted')}
              </Link>
            </>
          ) : (
            <>
              <div className="mob-user-card">
                <div className="nv-avatar lg">{user.initials}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.9rem', color:'var(--text)' }}>{user.name}</div>
                  <div style={{ fontSize:'0.75rem', color:'var(--text-muted)' }}>{user.email}</div>
                </div>
              </div>
              <button className="mob-link" onClick={handleLogout} style={{ color:'#EF4444' }}>
                <span className="mob-ico bg-red-soft text-red"><i className="bi bi-box-arrow-right" /></span>
                {t('logout')}
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

const CSS = (isDark) => `
  .nv-root {
    position:sticky; top:0; z-index:1040;
    background:${isDark ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.85)'};
    backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px);
    border-bottom:1px solid ${isDark ? 'rgba(51,65,85,0.8)' : 'rgba(226,232,240,0.8)'};
    transition:box-shadow .3s, background .3s;
  }
  .nv-root.scrolled {
    background:${isDark ? 'rgba(15,23,42,0.97)' : 'rgba(255,255,255,0.97)'};
    box-shadow:0 4px 32px rgba(0,0,0,${isDark?'0.3':'0.08'});
  }
  .nv-inner {
    display:flex; align-items:center;
    max-width:1280px; margin:0 auto;
    padding:0 2rem; height:68px; gap:1.5rem;
  }

  /* Brand */
  .nv-brand { display:flex; align-items:center; gap:10px; text-decoration:none; flex-shrink:0; }
  .nv-gem {
    width:38px; height:38px; border-radius:10px; flex-shrink:0;
    background:linear-gradient(135deg,#1B4F9B 0%,#E85D26 100%);
    display:flex; align-items:center; justify-content:center;
    position:relative; overflow:hidden;
    box-shadow:0 3px 14px rgba(232,93,38,.40);
    transition:transform .2s, box-shadow .2s;
  }
  .nv-gem::before {
    content:''; position:absolute; top:-40%; left:-25%;
    width:55%; height:80%; background:rgba(255,255,255,.22);
    transform:rotate(25deg); border-radius:4px;
  }
  .nv-brand:hover .nv-gem { transform:rotate(-6deg) scale(1.08); box-shadow:0 6px 22px rgba(232,93,38,.50); }
  .nv-gem-ico { color:#fff; font-size:1.1rem; position:relative; z-index:1; }
  .nv-brand-text { display:flex; flex-direction:column; line-height:1.1; }
  .nv-brand-main { font-weight:800; font-size:1.15rem; color:${isDark?'#F1F5F9':'#0F172A'}; letter-spacing:-.3px; }
  .nv-brand-sub {
    font-size:0.55rem; font-weight:800; letter-spacing:2px;
    background:linear-gradient(90deg,#1B4F9B,#E85D26);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  }

  /* Links */
  .nv-links { display:flex; align-items:center; gap:2px; margin:0; padding:0; list-style:none; flex:1; }
  .nv-pill {
    position:relative; padding:.45rem 1rem; border-radius:99px;
    font-size:.875rem; font-weight:600;
    color:${isDark?'#94A3B8':'#64748B'};
    text-decoration:none; transition:all .18s; white-space:nowrap;
  }
  .nv-pill:hover { color:var(--primary); background:rgba(59,130,246,.08); }
  .nv-pill.active { color:var(--primary); background:rgba(59,130,246,.10); }
  .nv-pill.active::after {
    content:''; position:absolute; bottom:3px; left:50%; transform:translateX(-50%);
    width:16px; height:2.5px; border-radius:99px;
    background:linear-gradient(90deg,#1B4F9B,#E85D26);
  }

  /* Right */
  .nv-right { display:flex; align-items:center; gap:8px; margin-left:auto; flex-shrink:0; }
  .nv-ctrl-btn {
    display:flex; align-items:center; gap:5px;
    padding:0.42rem 0.85rem; border-radius:99px;
    border:1.5px solid ${isDark?'#334155':'#E2E8F0'};
    background:${isDark?'#1E293B':'#fff'};
    color:${isDark?'#94A3B8':'#64748B'};
    font-size:0.82rem; font-weight:600; cursor:pointer;
    transition:all .18s; white-space:nowrap;
  }
  .nv-ctrl-btn:hover { border-color:var(--primary); color:var(--primary); }
  .nv-theme-btn { padding:0.42rem 0.7rem; }
  .nv-chev { color:${isDark?'#64748B':'#94A3B8'}; font-size:0.65rem; transition:transform .2s; }
  .nv-chev.open { transform:rotate(180deg); }
  .nv-ghost {
    padding:.48rem 1.1rem; border-radius:99px; font-size:.875rem; font-weight:600;
    color:${isDark?'#94A3B8':'#0F172A'}; background:transparent;
    border:1.5px solid ${isDark?'#334155':'#E2E8F0'};
    text-decoration:none; transition:all .18s; white-space:nowrap;
  }
  .nv-ghost:hover { border-color:var(--primary); color:var(--primary); }
  .nv-cta {
    display:inline-flex; align-items:center; gap:8px; position:relative;
    padding:.52rem 1.3rem; border-radius:99px;
    font-size:.875rem; font-weight:700; color:#fff;
    background:linear-gradient(135deg,#1B4F9B 0%,#E85D26 100%);
    border:none; text-decoration:none;
    box-shadow:0 2px 14px rgba(232,93,38,.35);
    transition:all .2s; white-space:nowrap;
  }
  .nv-cta:hover { transform:translateY(-1px); box-shadow:0 6px 22px rgba(232,93,38,.45); color:#fff; }
  .nv-cta-pulse {
    width:7px; height:7px; border-radius:50%;
    background:rgba(255,255,255,.75); animation:nv-pulse 2s infinite; flex-shrink:0;
  }
  @keyframes nv-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(1.3)} }

  /* User chip */
  .nv-user-chip {
    display:flex; align-items:center; gap:8px; padding:4px 12px 4px 4px;
    border-radius:99px; border:1.5px solid ${isDark?'#334155':'#E2E8F0'};
    cursor:pointer; background:${isDark?'#1E293B':'#fff'}; transition:all .18s;
  }
  .nv-user-chip:hover { border-color:var(--primary); box-shadow:0 0 0 3px rgba(59,130,246,.12); }
  .nv-avatar {
    width:30px; height:30px; border-radius:50%; flex-shrink:0;
    background:linear-gradient(135deg,#1B4F9B,#E85D26);
    display:flex; align-items:center; justify-content:center;
    color:#fff; font-weight:800; font-size:.78rem;
  }
  .nv-avatar.lg { width:38px; height:38px; font-size:.88rem; }
  .nv-uname { font-size:.82rem; font-weight:700; color:${isDark?'#F1F5F9':'#0F172A'}; max-width:90px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

  /* Overlay */
  .nv-overlay { position:fixed; inset:0; z-index:999; }

  /* Dropdown */
  .nv-dropdown {
    position:absolute; top:calc(100% + 10px); right:0;
    background:${isDark?'#1E293B':'#fff'};
    border:1px solid ${isDark?'#334155':'#E2E8F0'};
    border-radius:16px; padding:6px;
    box-shadow:0 16px 48px rgba(0,0,0,${isDark?'.4':'.13'});
    animation:nv-dropIn .2s cubic-bezier(.22,1,.36,1); z-index:1000;
  }
  @keyframes nv-dropIn { from{opacity:0;transform:translateY(-8px) scale(.97)} to{opacity:1;transform:none} }
  .lang-drop { min-width:160px; }
  .user-drop { min-width:220px; }
  .nv-drop-meta { display:flex; align-items:center; gap:10px; padding:10px 10px 8px; }
  .nv-drop-name { font-weight:800; font-size:.9rem; color:${isDark?'#F1F5F9':'#0F172A'}; }
  .nv-drop-email { font-size:.75rem; color:var(--text-muted); }
  .nv-drop-divider { height:1px; background:${isDark?'#334155':'#F1F5F9'}; margin:4px 2px; }
  .nv-drop-item {
    display:flex; align-items:center; gap:10px; padding:8px 10px; border-radius:10px;
    font-size:.875rem; font-weight:500; color:${isDark?'#94A3B8':'#475569'};
    cursor:pointer; border:none; background:none; width:100%; text-align:left;
    text-decoration:none; transition:all .15s;
  }
  .nv-drop-item:hover { background:${isDark?'#0F172A':'#F8FAFC'}; color:var(--primary); }
  .nv-drop-item.selected { color:var(--primary); background:rgba(59,130,246,.07); }
  .nv-drop-item.danger { color:#EF4444; }
  .nv-drop-item.danger:hover { background:${isDark?'rgba(239,68,68,.1)':'#FEF2F2'}; }
  .nv-drop-ico {
    width:28px; height:28px; border-radius:8px;
    display:flex; align-items:center; justify-content:center; font-size:.85rem; flex-shrink:0;
  }

  /* Hamburger */
  .nv-ham {
    display:none; flex-direction:column; gap:5px;
    padding:8px; border:none; background:none; cursor:pointer;
    border-radius:8px; margin-left:auto;
  }
  .nv-ham:hover { background:${isDark?'#1E293B':'#F1F5F9'}; }
  .nv-ham span {
    display:block; width:22px; height:2px; border-radius:99px;
    background:${isDark?'#F1F5F9':'#0F172A'}; transition:all .25s; transform-origin:center;
  }
  .nv-ham.open span:nth-child(1) { transform:translateY(7px) rotate(45deg); }
  .nv-ham.open span:nth-child(2) { opacity:0; transform:scaleX(0); }
  .nv-ham.open span:nth-child(3) { transform:translateY(-7px) rotate(-45deg); }

  /* Mobile menu */
  .mob-menu {
    position:fixed; inset:68px 0 0 0; z-index:1039;
    background:${isDark?'rgba(15,23,42,.97)':'rgba(255,255,255,.97)'};
    backdrop-filter:blur(20px);
    padding:1.25rem 1rem; display:flex; flex-direction:column; gap:4px;
    animation:nv-slide .28s cubic-bezier(.22,1,.36,1); overflow-y:auto;
  }
  @keyframes nv-slide { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:none} }
  .mob-link {
    display:flex; align-items:center; gap:12px; padding:.8rem 1rem; border-radius:12px;
    font-size:.95rem; font-weight:600; color:${isDark?'#94A3B8':'#475569'};
    text-decoration:none; border:none; background:none; width:100%; cursor:pointer; transition:all .18s;
  }
  .mob-link:hover,.mob-link.active { background:rgba(59,130,246,.08); color:var(--primary); }
  .mob-ico {
    width:34px; height:34px; border-radius:10px; flex-shrink:0;
    display:flex; align-items:center; justify-content:center; font-size:.9rem;
  }
  .mob-divider { height:1px; background:${isDark?'#334155':'#F1F5F9'}; margin:6px 0; }
  .mob-cta {
    display:flex; align-items:center; justify-content:center; gap:8px;
    padding:.9rem; border-radius:12px; margin-top:6px;
    background:linear-gradient(135deg,#1B4F9B,#E85D26);
    color:#fff; font-weight:700; font-size:.95rem;
    text-decoration:none; box-shadow:0 4px 16px rgba(232,93,38,.3);
  }
  .mob-user-card {
    display:flex; align-items:center; gap:12px; padding:.85rem 1rem;
    border-radius:12px; background:${isDark?'#1E293B':'#F8FAFC'};
  }

  @media (max-width:991px) {
    .nv-links,.nv-right { display:none !important; }
    .nv-ham { display:flex !important; }
  }
  @media (min-width:992px) {
    .nv-ham { display:none !important; }
    .mob-menu { display:none !important; }
  }
`;
