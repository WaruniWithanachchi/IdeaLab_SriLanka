import React, { useState } from 'react';
import { useLang, LANGUAGES } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

function Toggle({ label, desc, defaultVal }) {
  const [on, setOn] = useState(defaultVal);
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem', paddingBottom:'1rem', borderBottom:'1px solid var(--border)' }}>
      <div>
        <div style={{ fontSize:'0.875rem', fontWeight:600, color:'var(--text)' }}>{label}</div>
        <div style={{ fontSize:'0.78rem', color:'var(--text-muted)' }}>{desc}</div>
      </div>
      <div className="form-check form-switch mb-0">
        <input className="form-check-input" type="checkbox" checked={on}
          onChange={e => setOn(e.target.checked)}
          style={{ cursor:'pointer', width:'2.2em', height:'1.15em', accentColor:'var(--primary)' }} />
      </div>
    </div>
  );
}

export default function SettingsPage({ onAlert }) {
  const { t, lang, setLanguage } = useLang();
  const { isDark, toggleTheme } = useTheme();
  const [passwords, setPasswords] = useState({ current:'', next:'', confirm:'' });

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (!passwords.current) { onAlert('Current password is required.', 'error'); return; }
    if (passwords.next.length < 6) { onAlert('New password must be at least 6 characters.', 'error'); return; }
    if (passwords.next !== passwords.confirm) { onAlert('Passwords do not match.', 'error'); return; }
    onAlert('Password updated successfully!', 'success');
    setPasswords({ current:'', next:'', confirm:'' });
  };

  return (
    <div className="page-enter">
      <h1 className="page-title mb-1">{t('settings')}</h1>
      <p className="page-sub mb-4">Manage your account preferences, appearance, and notifications</p>

      <div className="row g-4">
        <div className="col-lg-6">
          {/* Appearance */}
          <div className="content-card mb-4">
            <div className="content-card-header"><h5>{t('appearance')}</h5></div>
            <div className="content-card-body">
              {/* Theme toggle */}
              <div style={{ marginBottom:'1.25rem', paddingBottom:'1.25rem', borderBottom:'1px solid var(--border)' }}>
                <div style={{ fontSize:'0.875rem', fontWeight:600, color:'var(--text)', marginBottom:10 }}>
                  {isDark ? t('darkMode') : t('lightMode')}
                </div>
                <div style={{ display:'flex', gap:10 }}>
                  {[
                    { mode:'light', icon:'bi-sun-fill',  label:'Light', c:'#F59E0B' },
                    { mode:'dark',  icon:'bi-moon-fill', label:'Dark',  c:'#6366F1' },
                  ].map(m => (
                    <button key={m.mode} onClick={() => { if ((m.mode==='dark')!==isDark) toggleTheme(); }}
                      style={{
                        flex:1, padding:'0.75rem', borderRadius:12,
                        border: (m.mode==='dark')===isDark ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                        background: (m.mode==='dark')===isDark ? 'rgba(27,79,155,0.08)' : 'transparent',
                        color: (m.mode==='dark')===isDark ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight:700, fontSize:'0.875rem', cursor:'pointer',
                        display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                      }}>
                      <i className={`bi ${m.icon}`} style={{ color:m.c }} />{m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <div style={{ fontSize:'0.875rem', fontWeight:600, color:'var(--text)', marginBottom:10 }}>{t('language')}</div>
                <div style={{ display:'flex', gap:8 }}>
                  {Object.values(LANGUAGES).map(l => (
                    <button key={l.code} onClick={() => setLanguage(l.code)}
                      style={{
                        flex:1, padding:'0.65rem 0.5rem', borderRadius:10,
                        border: lang===l.code ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                        background: lang===l.code ? 'rgba(27,79,155,0.08)' : 'transparent',
                        color: lang===l.code ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight:700, fontSize:'0.8rem', cursor:'pointer',
                        display:'flex', alignItems:'center', justifyContent:'center', gap:6,
                      }}>
                      <span style={{ fontSize:'1rem' }}>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="content-card">
            <div className="content-card-header"><h5>Notification Preferences</h5></div>
            <div className="content-card-body">
              <Toggle label="Email Notifications"  desc="Receive evaluation results via email"         defaultVal={true} />
              <Toggle label="In-App Alerts"        desc="Show notifications inside the platform"      defaultVal={true} />
              <Toggle label="Weekly Digest"        desc="Summary of your ideas every Monday"          defaultVal={false} />
              <Toggle label="Marketing Emails"     desc="Product updates from IdeaLab Sri Lanka"      defaultVal={false} />
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="content-card mb-4">
            <div className="content-card-header"><h5>Change Password</h5></div>
            <div className="content-card-body">
              <form onSubmit={handlePasswordSave}>
                <div className="mb-3">
                  <label className="form-label">Current Password</label>
                  <input type="password" className="form-control" placeholder="Enter current password"
                    value={passwords.current} onChange={e => setPasswords(p => ({ ...p, current:e.target.value }))} />
                </div>
                <div className="mb-3">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-control" placeholder="Minimum 6 characters"
                    value={passwords.next} onChange={e => setPasswords(p => ({ ...p, next:e.target.value }))} />
                </div>
                <div className="mb-4">
                  <label className="form-label">Confirm New Password</label>
                  <input type="password" className="form-control" placeholder="Re-enter new password"
                    value={passwords.confirm} onChange={e => setPasswords(p => ({ ...p, confirm:e.target.value }))} />
                </div>
                <button type="submit" style={{ background:'linear-gradient(135deg,#1B4F9B,#E85D26)', color:'#fff', border:'none', padding:'0.65rem 1.5rem', borderRadius:10, fontWeight:700, fontSize:'0.9rem', cursor:'pointer' }}>
                  Update Password
                </button>
              </form>
            </div>
          </div>

          <div className="content-card" style={{ borderColor:'#FECACA' }}>
            <div className="content-card-header"><h5 style={{ color:'#EF4444' }}>Danger Zone</h5></div>
            <div className="content-card-body">
              <p style={{ fontSize:'0.875rem', color:'var(--text-muted)', marginBottom:16 }}>
                Permanently delete your account and all associated data. This action cannot be undone.
              </p>
              <button style={{ background:'#FEF2F2', border:'1.5px solid #FECACA', color:'#EF4444', fontWeight:600, borderRadius:10, padding:'0.55rem 1.25rem', fontSize:'0.875rem', cursor:'pointer' }}>
                <i className="bi bi-trash me-2" />Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
