import React, { useState } from 'react';
import { useLang } from '../context/LanguageContext';
import Footer from '../layouts/Footer';

function ContactPage({ onAlert }) {
  const { t } = useLang();
  const [form, setForm]     = useState({ name:'', email:'', subject:'', message:'' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = `${t('yourName')} ${t('required')}`;
    if (!form.email.trim())   e.email   = `${t('yourEmail')} ${t('required')}`;
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    if (!form.message.trim()) e.message = `${t('message')} ${t('required')}`;
    return e;
  };

  const handleSubmit = ev => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onAlert(t('messageSent'), 'success');
    setForm({ name:'', email:'', subject:'', message:'' });
    setErrors({});
  };

  const field = (key, value) => setForm(f => ({ ...f, [key]: value }));

  return (
    <div className="page-enter">
      <section style={{ background:'linear-gradient(160deg,var(--bg),var(--bg-card))', padding:'5rem 0 3rem' }}>
        <div className="container">
          <div className="section-label mb-2">{t('contactTitle')}</div>
          <h1 className="section-title mb-3">{t('contactSub')}</h1>
          <p style={{ color:'var(--text-muted)', fontSize:'1.05rem' }}>
            Questions, feedback, or partnership inquiries — we're here to help.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5 justify-content-center">
            <div className="col-lg-7">
              <div className="feature-card">
                <h4 style={{ fontWeight:700, marginBottom:'1.5rem', color:'var(--text)' }}>{t('sendMessage')}</h4>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-600">{t('yourName')}</label>
                      <input className={`form-control ${errors.name?'is-invalid':''}`}
                        placeholder={t('yourName')} value={form.name}
                        onChange={e=>field('name',e.target.value)} />
                      {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-600">{t('yourEmail')}</label>
                      <input type="email" className={`form-control ${errors.email?'is-invalid':''}`}
                        placeholder={t('yourEmail')} value={form.email}
                        onChange={e=>field('email',e.target.value)} />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-600">{t('subject')}</label>
                      <input className="form-control" placeholder={t('subject')} value={form.subject}
                        onChange={e=>field('subject',e.target.value)} />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-600">{t('message')}</label>
                      <textarea className={`form-control ${errors.message?'is-invalid':''}`}
                        rows={5} placeholder={t('message')} value={form.message}
                        onChange={e=>field('message',e.target.value)} />
                      {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-primary-grad w-100">
                        <i className="bi bi-send" /> {t('sendMessage')}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-lg-4">
              {[
                { icon:'bi-envelope',   title:'Email',        sub:'hello@idealab.lk' },
                { icon:'bi-telephone',  title:'Phone',        sub:'+94 11 234 5678' },
                { icon:'bi-geo-alt',    title:t('location'),  sub:'Colombo, Sri Lanka' },
              ].map(c=>(
                <div key={c.title} className="feature-card mb-3" style={{ padding:'1.25rem 1.5rem' }}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="feature-icon bg-primary-soft text-primary-c" style={{ width:44, height:44 }}>
                      <i className={`bi ${c.icon}`} />
                    </div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:'.9rem', color:'var(--text)' }}>{c.title}</div>
                      <div style={{ fontSize:'.85rem', color:'var(--text-muted)' }}>{c.sub}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ContactPage;
