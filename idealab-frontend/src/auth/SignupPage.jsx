import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';

function SignupPage({ onAlert }) {
  const { register } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();

  const [form, setForm]       = useState({ name:'', email:'', password:'', confirm:'' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim())  errs.name    = `${t('fullName')} ${t('required')}`;
    if (!form.email.trim()) errs.email   = `${t('email')} ${t('required')}`;
    if (!form.password)     errs.password= `${t('password')} ${t('required')} (min 6)`;
    else if (form.password.length < 6) errs.password = `${t('password')} min 6 chars`;
    if (form.password !== form.confirm) errs.confirm = t('passwordsDoNotMatch');
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      onAlert(`${t('success')} ${t('createAccount')}`, 'success');
      navigate('/dashboard', { replace:true });
    } catch (err) {
      setErrors({ general: err.message });
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(160deg,var(--bg) 0%,var(--bg-card) 50%,var(--bg) 100%)', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem 1rem', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(20,184,166,.08),transparent 70%)', bottom:-150, left:-100, pointerEvents:'none' }} />

      <div style={{ background:'var(--bg-card)', borderRadius:20, padding:'3rem 2.5rem', width:'100%', maxWidth:460, boxShadow:'var(--shadow-lg)', border:'1px solid var(--border)', position:'relative', zIndex:1, animation:'pageIn .5s cubic-bezier(.22,1,.36,1) both' }}>
        <div className="text-center mb-4">
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:'1.5rem' }}>
            <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,var(--primary),var(--accent))', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
              <i className="bi bi-lightbulb-fill" />
            </div>
            <span style={{ fontWeight:800, fontSize:'1.2rem', color:'var(--primary)' }}>IdeaLab</span>
          </div>
          <h2 style={{ fontWeight:800, fontSize:'1.6rem', marginBottom:6, color:'var(--text)' }}>{t('createAccount')}</h2>
          <p style={{ color:'var(--text-muted)', fontSize:'.92rem' }}>{t('joinIdeaLab')}</p>
        </div>

        {errors.general && (
          <div className="alert alert-danger py-2 px-3" style={{ borderRadius:10, fontSize:'.875rem' }}>{errors.general}</div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">{t('fullName')}</label>
            <input type="text" className={`form-control ${errors.name?'is-invalid':''}`}
              placeholder="Jane Doe" value={form.name}
              onChange={e=>setForm({...form,name:e.target.value})} />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">{t('email')}</label>
            <input type="email" className={`form-control ${errors.email?'is-invalid':''}`}
              placeholder="you@example.com" value={form.email}
              onChange={e=>setForm({...form,email:e.target.value})} />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">{t('password')}</label>
            <input type="password" className={`form-control ${errors.password?'is-invalid':''}`}
              placeholder="Minimum 6 characters" value={form.password}
              onChange={e=>setForm({...form,password:e.target.value})} />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>
          <div className="mb-4">
            <label className="form-label">{t('confirmPassword')}</label>
            <input type="password" className={`form-control ${errors.confirm?'is-invalid':''}`}
              placeholder="Re-enter password" value={form.confirm}
              onChange={e=>setForm({...form,confirm:e.target.value})} />
            {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}
          </div>
          <button type="submit" disabled={loading} style={{ width:'100%', padding:'.75rem', borderRadius:10, background:'linear-gradient(135deg,var(--primary),var(--accent))', color:'#fff', border:'none', fontWeight:700, fontSize:'.95rem', cursor:'pointer', boxShadow:'0 4px 12px rgba(30,58,138,.25)', marginBottom:'1rem' }}>
            {loading && <span className="spinner-border spinner-border-sm me-2" />}
            {t('signUp')}
          </button>
        </form>

        <div className="d-flex align-items-center gap-3 my-4" style={{ color:'var(--text-muted)', fontSize:'.82rem' }}>
          <div style={{ flex:1, height:1, background:'var(--border)' }} />
          {t('orContinueWith')}
          <div style={{ flex:1, height:1, background:'var(--border)' }} />
        </div>

        <div className="row g-2 mb-4">
          {['Google','Facebook'].map(provider=>(
            <div className="col-6" key={provider}>
              <button style={{ width:'100%', padding:'.65rem', borderRadius:10, background:'var(--bg)', border:'1.5px solid var(--border)', color:'var(--text)', fontWeight:600, fontSize:'.875rem', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                {provider}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center mb-0" style={{ fontSize:'.875rem', color:'var(--text-muted)' }}>
          {t('alreadyHaveAccount')}{' '}
          <Link to="/login" style={{ color:'var(--primary)', fontWeight:600, textDecoration:'none' }}>{t('signIn')}</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
