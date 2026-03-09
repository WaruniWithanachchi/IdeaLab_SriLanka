import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLang } from '../../context/LanguageContext';
import { ProfileAPI } from '../../services/api';

function ProfilePage({ onAlert }) {
  const { user, refreshUser } = useAuth();
  const { t } = useLang();

  const INDUSTRIES = useMemo(() => ([
    'Agriculture & Farming','Technology & Software','Food & Beverage','Education & Training',
    'Healthcare & Wellness','Tourism & Hospitality','E-commerce & Retail','Manufacturing',
    'Professional Services','Other'
  ]), []);

  const EXP_OPTIONS = useMemo(() => ([
  { value: 0, label: '< 1 year' },
  { value: 2, label: '1-3 years' },
  { value: 4, label: '3-5 years' },
  { value: 6, label: '5+ years' },
]), []);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  //  Keep UI-only "title" if you want, but it will NOT save to backend
  const [form, setForm] = useState({
    name: '',
    title: 'Aspiring Entrepreneur',   // UI-only
    bio: '',
    preferredIndustries: [],// maps to domain_experience
    experience: '1-3 years',          // maps to years_experience
    skills: '',
    location: '',
    linkedin: '',                     // maps to linkedin_url
  });

  const f = (key, val) => setForm(p => ({ ...p, [key]: val }));

  //  Load profile from backend
  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        const data = await ProfileAPI.get(); // { user: {...} }
        const u = data.user;

        if (!u) throw new Error('Profile response missing user');

        if (!mounted) return;

        setForm(prev => ({
          ...prev,
          name: u.name || user?.name || '',
          bio: u.bio || '',
          preferredIndustries: u.domain_experience
  ? u.domain_experience.split(',').map(item => item.trim())
  : [],
experience: (u.years_experience ?? prev.experience),
          skills: u.skills || '',
          location: u.location || '',
          linkedin: u.linkedin_url || '',
        }));
      } catch (err) {
        onAlert(err.message || (t('failedToLoadProfile') || 'Failed to load profile'), 'danger');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, [onAlert, t, user?.name]);

  //  Save profile to backend
  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
  name: form.name?.trim(),
  bio: form.bio,
  domain_experience: form.preferredIndustries.join(', '),
  years_experience: form.experience,
  skills: form.skills,
  location: form.location,
  linkedin_url: form.linkedin,
};

      const updated = await ProfileAPI.update(payload); // { user: {...} }

      // Update cached user object for navbar/initials
      if (updated?.user) {
        localStorage.setItem('idealab_user', JSON.stringify(updated.user));
      }
      try { await refreshUser?.(); } catch {}

      onAlert(t('profileUpdated') || 'Profile updated', 'success');
    } catch (err) {
      onAlert(err.message || (t('saveFailed') || 'Save failed'), 'danger');
    } finally {
      setSaving(false);
    }
  };

  const initials =
    user?.initials ||
    (form.name ? form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() : 'U');

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
        <div>
          <h1 className="page-title">{t('profileTitle')}</h1>
          <p className="page-sub">{t('profileSub')}</p>
        </div>
        <span className="tag bg-primary-soft text-primary-c">FR1 — {t('entrepreneurProfile')}</span>
      </div>

      {loading ? (
        <div className="content-card">
          <div className="content-card-body" style={{ padding: '1.25rem' }}>
            <span className="spinner-border spinner-border-sm me-2" />
            {t('loading') || 'Loading...'}
          </div>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="content-card mb-4">
              <div className="content-card-body text-center" style={{ padding:'2rem 1.5rem' }}>
                <div style={{ width:72, height:72, borderRadius:'50%', margin:'0 auto 1rem', background:'linear-gradient(135deg,var(--accent),var(--secondary))', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:'1.5rem' }}>
                  {initials}
                </div>
                <h5 style={{ fontWeight:800, marginBottom:4, color:'var(--text)' }}>{form.name}</h5>
                <p style={{ fontSize:'.875rem', color:'var(--text-muted)', marginBottom:12 }}>{form.title}</p>
                <span className="tag bg-teal-soft text-teal">
  {form.preferredIndustries?.length
    ? form.preferredIndustries.join(', ')
    : '—'}
</span>
              </div>
            </div>

            <div className="content-card">
              <div className="content-card-header"><h5>{t('personalInfo')}</h5></div>
              <div className="content-card-body">
                {[['Basic Info',100],['Skills',60],['Experience',80],['Goals',40]].map(([l,v])=>(
                  <div className="metric-bar" key={l}>
                    <div className="metric-label">
                      <span style={{ color:'var(--text)' }}>{l}</span>
                      <span style={{ fontWeight:600 }}>{v}%</span>
                    </div>
                    <div className="progress"><div className="progress-bar-custom" style={{ width:v+'%' }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="content-card">
              <div className="content-card-header"><h5>{t('entrepreneurProfile')}</h5></div>
              <div className="content-card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">{t('fullName')}</label>
                    <input className="form-control"
                      value={form.name}
                      onChange={e=>f('name', e.target.value)} />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">{t('location')}</label>
                    <input className="form-control" placeholder="Colombo, Sri Lanka"
                      value={form.location}
                      onChange={e=>f('location', e.target.value)} />
                  </div>

                  <div className="col-md-6">
  <label className="form-label">{t('preferredIndustries')}</label>

  <select
    className="form-select"
    value=""
    onChange={(e) => {
      const value = e.target.value;
      if (!value) return;

      if (!form.preferredIndustries.includes(value)) {
        f('preferredIndustries', [...form.preferredIndustries, value]);
      }
    }}
  >
    <option value="">Select preferred industry</option>
    {INDUSTRIES.filter(i => !form.preferredIndustries.includes(i)).map(i => (
      <option key={i} value={i}>
        {i}
      </option>
    ))}
  </select>

  {form.preferredIndustries?.length > 0 && (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
      {form.preferredIndustries.map((industry) => (
        <span
          key={industry}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(20,184,166,0.12)',
            color: 'var(--teal)',
            fontSize: '.82rem',
            fontWeight: 600,
            border: '1px solid rgba(20,184,166,0.18)',
          }}
        >
          {industry}
          <button
            type="button"
            onClick={() =>
              f(
                'preferredIndustries',
                form.preferredIndustries.filter((item) => item !== industry)
              )
            }
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--teal)',
              fontSize: '1rem',
              lineHeight: 1,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            ×
          </button>
        </span>
      ))}
    </div>
  )}
</div>

                  <div className="col-md-6">
                    <label className="form-label">{t('yearsExperience')}</label>
                    <select
                      className="form-select"
                      value={form.experience}
                      onChange={(e) => f('experience', Number(e.target.value))}
                    >
                      {EXP_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">{t('linkedinUrl')}</label>
                    <input className="form-control" placeholder="linkedin.com/in/yourname"
                      value={form.linkedin}
                      onChange={e=>f('linkedin', e.target.value)} />
                  </div>

                  <div className="col-12">
                    <label className="form-label">{t('bio')}</label>
                    <textarea className="form-control" rows={3}
                      placeholder={t('bioPlaceholder') || 'Tell us about yourself and your entrepreneurial journey...'}
                      value={form.bio}
                      onChange={e=>f('bio', e.target.value)} />
                  </div>

                  <div className="col-12">
                    <label className="form-label">{t('skills')}</label>
                    <input className="form-control"
                      placeholder={t('skillsPlaceholder') || 'e.g. Marketing, Python, Finance, Operations'}
                      value={form.skills}
                      onChange={e=>f('skills', e.target.value)} />
                  </div>

                  <div className="col-12">
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving}
                      style={{ background:'linear-gradient(135deg,var(--primary),var(--accent))', color:'#fff', border:'none', padding:'.7rem 1.75rem', borderRadius:10, fontWeight:700, fontSize:'.9rem', cursor:'pointer' }}
                    >
                      {saving ? <span className="spinner-border spinner-border-sm me-2" /> : <i className="bi bi-check2 me-2" />}
                      {t('saveChanges')}
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default ProfilePage;