import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../../context/LanguageContext';
import { IdeasAPI, NLPAPI, EvaluationAPI } from '../../services/api';

const INDUSTRIES = [
  'Agriculture & Farming',
  'Technology & Software',
  'Food & Beverage',
  'Education & Training',
  'Healthcare & Wellness',
  'Tourism & Hospitality',
  'E-commerce & Retail',
  'Manufacturing',
  'Professional Services',
  'Other'
];

const REVENUE_OPTS = [
  'Product Sales',
  'Service Fees',
  'Subscription Model',
  'Commission/Marketplace Fees',
  'Advertising Revenue'
];

const BREAK_EVEN = ['3 months', '6 months', '12 months', '18 months', '24+ months'];
const STEPS = ['valueProposition', 'customerSegments', 'revenueModel', 'resourceNeeds', 'reviewSubmit'];

function NLPBadge({ result, onApply, t }) {
  if (!result) return null;

  return (
    <div
      style={{
        background: 'linear-gradient(135deg,rgba(99,102,241,0.06),rgba(20,184,166,0.06))',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 10,
        padding: '0.85rem',
        marginTop: 8,
        animation: 'fadeInUp 0.3s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <i className="bi bi-cpu text-accent" style={{ fontSize: '0.85rem' }} />
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            color: 'var(--accent)',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          }}
        >
          NLP {t('nlpNote').split('—')[0]}
        </span>
      </div>

      {result.industry && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {t('nlpSuggestedIndustry')}:
          </span>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: 'var(--primary)',
              background: 'rgba(27,79,155,0.08)',
              padding: '2px 10px',
              borderRadius: 99,
            }}
          >
            {result.industry}
          </span>
          {onApply && (
            <button
              onClick={onApply}
              style={{
                background: 'var(--primary)',
                color: '#fff',
                border: 'none',
                padding: '2px 10px',
                borderRadius: 99,
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {t('nlpApply')}
            </button>
          )}
        </div>
      )}

      {result.keywords?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          <span
            style={{
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
              width: '100%',
              marginBottom: 2,
            }}
          >
            {t('nlpKeywords')}:
          </span>
          {result.keywords.slice(0, 8).map((kw) => (
            <span
              key={kw}
              style={{
                fontSize: '0.7rem',
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 99,
                background: 'rgba(20,184,166,0.1)',
                color: 'var(--teal)',
              }}
            >
              {kw}
            </span>
          ))}
        </div>
      )}

      <p
        style={{
          fontSize: '0.7rem',
          color: 'var(--text-light)',
          margin: '6px 0 0',
          fontStyle: 'italic',
        }}
      >
        {t('nlpNote')}
      </p>
    </div>
  );
}

function ProgressStepper({ step, t }) {
  const pct = Math.round((step / STEPS.length) * 100);

  return (
    <div
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '1.1rem 1.5rem',
        marginBottom: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10,
        }}
      >
        <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text)' }}>
          {t('step')} {step} {t('of')} {STEPS.length}
        </span>
        <span
          style={{
            fontSize: '0.82rem',
            fontWeight: 700,
            color: pct === 100 ? 'var(--teal)' : 'var(--primary)',
          }}
        >
          {pct}% {t('complete')}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 3, marginBottom: 8 }}>
        {STEPS.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 5,
              borderRadius: 99,
              background:
                i < step
                  ? i === step - 1
                    ? 'linear-gradient(90deg,#1B4F9B,#E85D26)'
                    : '#1B4F9B'
                  : 'var(--border)',
              transition: 'background 0.35s',
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex' }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ flex: 1, textAlign: 'center' }}>
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: i + 1 === step ? 700 : 500,
                color:
                  i + 1 < step
                    ? 'var(--teal)'
                    : i + 1 === step
                    ? 'var(--primary)'
                    : 'var(--text-light)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: 'block',
              }}
            >
              {i + 1 < step ? '✓ ' : ''}
              {t(s)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SidePanel({ t, form }) {
  const incomplete = [];
  if (!form.marketSize) incomplete.push(t('marketSizeEst'));
  if (!form.costStructure) incomplete.push(t('costStructure'));
  if (!form.capital) incomplete.push(t('initialCapital'));

  const actions = [
    { label: t('saveDraft'), icon: 'bi-floppy', color: 'var(--primary)' },
    { label: t('preview'), icon: 'bi-eye', color: 'var(--accent)' },
    { label: t('exportPDF'), icon: 'bi-filetype-pdf', color: '#EF4444' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {incomplete.length > 0 && (
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '0.8rem 1rem',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text)' }}>
              {t('formVersions')}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Show</span>
          </div>
          <div style={{ padding: '0.8rem 1rem' }}>
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#EF4444',
                marginBottom: 5,
              }}
            >
              {t('formIncomplete')}
            </div>
            {incomplete.map((m) => (
              <div
                key={m}
                style={{
                  display: 'flex',
                  gap: 5,
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginBottom: 3,
                }}
              >
                <span style={{ color: '#EF4444' }}>•</span> {m}
              </div>
            ))}
          </div>
        </div>
      )}

      <div
        style={{
          background: 'rgba(27,79,155,0.05)',
          border: '1px solid rgba(27,79,155,0.15)',
          borderRadius: 12,
          padding: '0.9rem',
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: '0.82rem',
            color: 'var(--primary)',
            marginBottom: 8,
          }}
        >
          💡 {t('formTips')}
        </div>
        {[t('tip1'), t('tip2'), t('tip3')].map((tip) => (
          <div
            key={tip}
            style={{
              display: 'flex',
              gap: 5,
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              marginBottom: 4,
            }}
          >
            <span>•</span>
            {tip}
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '0.9rem',
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: '0.82rem',
            color: 'var(--text)',
            marginBottom: 8,
          }}
        >
          {t('quickActions2')}
        </div>
        {actions.map((a) => (
          <button
            key={a.label}
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '0.5rem 0.75rem',
              borderRadius: 9,
              border: '1px solid var(--border)',
              background: 'transparent',
              color: a.color,
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: 5,
              transition: 'all 0.15s',
            }}
          >
            <i className={`bi ${a.icon}`} />
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Step1({ form, set, t }) {
  const nlpTimer = useRef(null);

  const triggerNLP = (text) => {
    clearTimeout(nlpTimer.current);
    if (text.length > 30) {
      nlpTimer.current = setTimeout(() => {
        NLPAPI.hint({ text, industry: form.industry })
          .then((res) => {
            if (res) {
              set('_nlp', {
                industry: res.industry_nlp_suggested,
                keywords: res.keywords_extracted || [],
              });
            }
          })
          .catch(() => {});
      }, 1200);
    }
  };

  return (
    <div className="page-enter">
      <div style={{ marginBottom: '1.25rem' }}>
        <h4 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
          {t('valueProposition')}
        </h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{t('vpDesc')}</p>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">{t('bizName')} *</label>
          <input
            className="form-control"
            placeholder={t('bizNamePh')}
            value={form.bizName}
            onChange={(e) => set('bizName', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">{t('industryClass')} *</label>
          <select
            className="form-select"
            value={form.industry}
            onChange={(e) => set('industry', e.target.value)}
          >
            <option value="">{t('selectIndustry')}</option>
            {INDUSTRIES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <label className="form-label">{t('problemStatement')} *</label>
          <div
            style={{
              fontSize: '0.72rem',
              color: 'var(--teal)',
              marginBottom: 4,
              display: 'flex',
              gap: 5,
              alignItems: 'center',
            }}
          >
            <i className="bi bi-lightbulb" /> {t('problemTip')}
          </div>
          <textarea
            className="form-control"
            rows="3"
            placeholder={t('problemPh')}
            value={form.problem}
            onChange={(e) => {
              set('problem', e.target.value);
              triggerNLP(e.target.value + ' ' + form.solution);
            }}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('solutionOverview')} *</label>
          <textarea
            className="form-control"
            rows="3"
            placeholder={t('solutionPh')}
            value={form.solution}
            onChange={(e) => {
              set('solution', e.target.value);
              triggerNLP(form.problem + ' ' + e.target.value);
            }}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('uvp')} *</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('uvpPh')}
            value={form.uvp}
            onChange={(e) => set('uvp', e.target.value)}
          />

          {form._nlp && (
            <NLPBadge
              result={form._nlp}
              t={t}
              onApply={
                form._nlp.industry
                  ? () => {
                      set('industry', form._nlp.industry);
                    }
                  : null
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

function Step2({ form, set, t }) {
  return (
    <div className="page-enter">
      <div style={{ marginBottom: '1.25rem' }}>
        <h4 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
          {t('customerSegments')}
        </h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{t('csDesc')}</p>
      </div>

      <div className="row g-3">
        <div className="col-12">
          <label className="form-label">{t('primaryMarket')} *</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('primaryMarketPh')}
            value={form.primaryMarket}
            onChange={(e) => set('primaryMarket', e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('secondaryMarket')}</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('secondaryMarketPh')}
            value={form.secondaryMarket}
            onChange={(e) => set('secondaryMarket', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">{t('marketSizeEst')}</label>
          <input
            className="form-control"
            placeholder={t('marketSizePh')}
            value={form.marketSize}
            onChange={(e) => set('marketSize', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">{t('acquisitionStrategy')} *</label>
          <input
            className="form-control"
            placeholder={t('acquisitionPh')}
            value={form.acquisition}
            onChange={(e) => set('acquisition', e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('competitionAnalysis')} *</label>
          <textarea
            className="form-control"
            rows="3"
            placeholder={t('competitionPh')}
            value={form.competition}
            onChange={(e) => set('competition', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

function Step3({ form, set, t }) {
  const toggle = (item) => {
    const curr = form.revenueStreams || [];
    set(
      'revenueStreams',
      curr.includes(item) ? curr.filter((x) => x !== item) : [...curr, item]
    );
  };

  return (
    <div className="page-enter">
      <div style={{ marginBottom: '1.25rem' }}>
        <h4 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
          {t('revenueModel')}
        </h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{t('rmDesc')}</p>
      </div>

      <div className="row g-3">
        <div className="col-12">
          <label className="form-label">{t('revenueStreams')} *</label>
          <div className="checkbox-group">
            {REVENUE_OPTS.map((opt) => (
              <div
                key={opt}
                className={`check-chip${
                  (form.revenueStreams || []).includes(opt) ? ' selected' : ''
                }`}
                onClick={() => toggle(opt)}
              >
                {(form.revenueStreams || []).includes(opt) && <i className="bi bi-check2" />}
                {opt}
              </div>
            ))}
          </div>
        </div>

        <div className="col-12">
          <label className="form-label">{t('pricingStrategy')} *</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('pricingPh')}
            value={form.pricing}
            onChange={(e) => set('pricing', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">{t('expectedRevenue')}</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 250000"
            value={form.monthlyRevenue}
            onChange={(e) => set('monthlyRevenue', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">{t('breakEven')}</label>
          <select
            className="form-select"
            value={form.breakEven}
            onChange={(e) => set('breakEven', e.target.value)}
          >
            <option value="">{t('selectTimeline')}</option>
            {BREAK_EVEN.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <label className="form-label">{t('costStructure')} *</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('costPh')}
            value={form.costStructure}
            onChange={(e) => set('costStructure', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

function Step4({ form, set, t }) {
  return (
    <div className="page-enter">
      <div style={{ marginBottom: '1.25rem' }}>
        <h4 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
          {t('resourceNeeds')}
        </h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{t('rnDesc')}</p>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">{t('initialCapital')} *</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 2000000"
            value={form.capital}
            onChange={(e) => set('capital', e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">{t('teamRequirements')} *</label>
          <input
            className="form-control"
            placeholder={t('teamPh')}
            value={form.team}
            onChange={(e) => set('team', e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('techEquipment')} *</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('techPh')}
            value={form.technology}
            onChange={(e) => set('technology', e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('partnershipsSuppliers')}</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder={t('partnersPh')}
            value={form.partnerships}
            onChange={(e) => set('partnerships', e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">{t('locationReq')}</label>
          <input
            className="form-control"
            placeholder={t('locationPh')}
            value={form.location_req}
            onChange={(e) => set('location_req', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

function Step5({ form, t }) {
  const sections = [
    {
      label: t('valueProposition'),
      icon: 'bi-gem',
      color: 'var(--primary)',
      val: [form.bizName, form.solution].filter(Boolean).join(' — ') || '—',
    },
    {
      label: t('customerSegments'),
      icon: 'bi-people',
      color: 'var(--teal)',
      val: form.primaryMarket || '—',
    },
    {
      label: t('revenueModel'),
      icon: 'bi-currency-dollar',
      color: 'var(--accent)',
      val: (form.revenueStreams || []).join(', ') || '—',
    },
    {
      label: t('resourceNeeds'),
      icon: 'bi-briefcase',
      color: '#F97316',
      val: `${t('initialCapital')}: LKR ${Number(form.capital || 0).toLocaleString()}, ${t(
        'teamRequirements'
      )}: ${form.team || '—'}`,
    },
  ];

  const allDone =
    form.bizName && form.problem && form.solution && form.primaryMarket && form.pricing;

  return (
    <div className="page-enter">
      <div style={{ marginBottom: '1.25rem' }}>
        <h4 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>
          {t('reviewSubmit')}
        </h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{t('rsDesc')}</p>
      </div>

      {allDone && (
        <div
          style={{
            background: 'rgba(20,184,166,0.08)',
            border: '1px solid rgba(20,184,166,0.25)',
            borderRadius: 12,
            padding: '1rem',
            marginBottom: '1rem',
            display: 'flex',
            gap: 10,
          }}
        >
          <i className="bi bi-check-circle-fill text-teal" style={{ fontSize: '1.1rem', marginTop: 2 }} />
          <div>
            <div style={{ fontWeight: 700, color: 'var(--teal)', marginBottom: 2 }}>
              {t('allSectionsComplete')}
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {t('readyForEval')}
            </div>
          </div>
        </div>
      )}

      <div className="row g-3 mb-3">
        {sections.map((s) => (
          <div className="col-md-6" key={s.label}>
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '1rem',
              }}
            >
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: `${s.color}18`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <i className={`bi ${s.icon}`} style={{ color: s.color, fontSize: '0.85rem' }} />
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.83rem', color: 'var(--text)' }}>
                  {s.label}
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                {s.val.length > 80 ? `${s.val.slice(0, 80)}…` : s.val}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'rgba(99,102,241,0.06)',
          border: '1px solid rgba(99,102,241,0.18)',
          borderRadius: 12,
          padding: '0.9rem',
          fontSize: '0.84rem',
          color: 'var(--text-muted)',
        }}
      >
        <i className="bi bi-info-circle text-accent me-2" />
        <strong>{t('evalNote').split('.')[0]}.</strong>{' '}
        {t('evalNote').split('.').slice(1).join('.')}
      </div>
    </div>
  );
}

const EMPTY_FORM = {
  bizName: '',
  industry: '',
  problem: '',
  solution: '',
  uvp: '',
  primaryMarket: '',
  secondaryMarket: '',
  marketSize: '',
  acquisition: '',
  competition: '',
  revenueStreams: [],
  pricing: '',
  monthlyRevenue: '',
  breakEven: '',
  costStructure: '',
  capital: '',
  team: '',
  technology: '',
  partnerships: '',
  location_req: '',
  _nlp: null,
};

export default function IdeasPage({ onAlert }) {
  const { t } = useLang();
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    IdeasAPI.list()
      .then((res) => setIdeas(res?.ideas || []))
      .catch(() => setIdeas([]))
      .finally(() => setLoading(false));
  }, []);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async () => {
  setSubmitting(true);

  try {
    const payload = {
      business_name: form.bizName,
      industry: form.industry,
      problem: form.problem,
      solution: form.solution,
      uvp: form.uvp,
      primary_market: form.primaryMarket,
      secondary_market: form.secondaryMarket,
      market_size: form.marketSize,
      acquisition: form.acquisition,
      competition: form.competition,
      revenue_streams: form.revenueStreams,
      pricing: form.pricing,
      monthly_revenue: form.monthlyRevenue ? Number(form.monthlyRevenue) : null,
      break_even: form.breakEven,
      cost_structure: form.costStructure,
      capital_required: form.capital ? Number(form.capital) : null,
      team_requirements: form.team,
      technology: form.technology,
      partnerships: form.partnerships,
      location_req: form.location_req,
      status: 'submitted',
      submission_step: step,
    };

    let res;
    if (editId) {
      res = await IdeasAPI.update(editId, payload);
    } else {
      res = await IdeasAPI.create(payload);
    }

    const ideaId = res?.idea?.id;

    if (ideaId) {
      let evaluationSucceeded = false;

      try {
        await EvaluationAPI.run(ideaId);
        evaluationSucceeded = true;
        onAlert(t('evalComplete'), 'success');
      } catch (evalErr) {
        console.error('Evaluation failed:', evalErr);
        onAlert('Idea saved successfully, but evaluation failed.', 'error');
      }

      try {
        const refreshed = await IdeasAPI.list();
        setIdeas(refreshed?.ideas || []);
      } catch (listErr) {
        console.error('Refresh failed:', listErr);
      }

      setShowForm(false);
      setStep(1);
      setForm({ ...EMPTY_FORM });
      setEditId(null);

      if (evaluationSucceeded) {
        navigate(`/dashboard/results?ideaId=${ideaId}`);
        return;
      }
    }
  } catch (err) {
    onAlert(err.message || t('error'), 'error');
  } finally {
    setSubmitting(false);
  }
};

  const handleEdit = (idea) => {
    setForm({
      bizName: idea.business_name || '',
      industry: idea.industry || '',
      problem: idea.problem || '',
      solution: idea.solution || '',
      uvp: idea.uvp || '',
      primaryMarket: idea.primary_market || '',
      secondaryMarket: idea.secondary_market || '',
      marketSize: idea.market_size || '',
      acquisition: idea.acquisition || '',
      competition: idea.competition || '',
      revenueStreams: idea.revenue_streams || [],
      pricing: idea.pricing || '',
      monthlyRevenue: idea.monthly_revenue || '',
      breakEven: idea.break_even || '',
      costStructure: idea.cost_structure || '',
      capital: idea.capital_required || '',
      team: idea.team_requirements || '',
      technology: idea.technology || '',
      partnerships: idea.partnerships || '',
      location_req: idea.location_req || '',
      _nlp: null,
    });

    setEditId(idea.id);
    setShowForm(true);
    setStep(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('confirmDelete'))) return;

    try {
      await IdeasAPI.delete(id);
      setIdeas(ideas.filter((i) => i.id !== id));
      onAlert(t('ideaDeleted'), 'success');
    } catch (err) {
      onAlert(err.message || t('error'), 'error');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1 form={form} set={set} t={t} />;
      case 2:
        return <Step2 form={form} set={set} t={t} />;
      case 3:
        return <Step3 form={form} set={set} t={t} />;
      case 4:
        return <Step4 form={form} set={set} t={t} />;
      case 5:
        return <Step5 form={form} t={t} />;
      default:
        return null;
    }
  };

  const statusColor = (s) => {
    const m = {
      evaluated: 'bg-green-soft text-green',
      submitted: 'bg-accent-soft text-accent',
      draft: 'bg-orange-soft text-orange',
    };
    return m[s] || 'bg-primary-soft text-primary-c';
  };

  return (
    <div className="page-enter">
      <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>

      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
        <div>
          <h1 className="page-title">{t('myBusinessIdeas')}</h1>
          <p className="page-sub">{t('manageIdeas')}</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setStep(1);
            setForm({ ...EMPTY_FORM });
            setEditId(null);
          }}
          style={{
            background: showForm ? 'var(--bg-secondary)' : 'linear-gradient(135deg,#1B4F9B,#E85D26)',
            color: showForm ? 'var(--text)' : '#fff',
            border: showForm ? '1.5px solid var(--border)' : 'none',
            padding: '0.65rem 1.5rem',
            borderRadius: 10,
            fontWeight: 700,
            fontSize: '0.88rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <i className={`bi bi-${showForm ? 'x-lg' : 'plus-circle-fill'}`} />
          {showForm ? t('cancel') : t('submitIdeaBtn')}
        </button>
      </div>

      {showForm && (
        <div className="page-enter mb-4">
          <div
            style={{
              background: 'linear-gradient(135deg,#1B4F9B,#E85D26)',
              borderRadius: '14px 14px 0 0',
              padding: '1.5rem 2rem',
              color: '#fff',
            }}
          >
            <h3 style={{ fontWeight: 800, margin: 0, fontSize: '1.15rem' }}>
              {t('bizIdeaSubmission')}
            </h3>
            <p style={{ margin: '4px 0 0', opacity: 0.85, fontSize: '0.85rem' }}>
              {t('guidedFramework')}
            </p>
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderTop: 'none',
              borderRadius: '0 0 14px 14px',
              padding: '1.5rem 2rem',
            }}
          >
            <ProgressStepper step={step} t={t} />

            <div className="row g-4">
              <div className="col-lg-8">
                {renderStep()}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '1.5rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    disabled={step === 1}
                    style={{
                      padding: '0.6rem 1.5rem',
                      borderRadius: 10,
                      border: '1.5px solid var(--border)',
                      background: 'transparent',
                      color: step === 1 ? 'var(--text-light)' : 'var(--text)',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      cursor: step === 1 ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <i className="bi bi-arrow-left" />
                    {t('previous')}
                  </button>

                  {step < STEPS.length ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s + 1)}
                      style={{
                        padding: '0.6rem 1.75rem',
                        borderRadius: 10,
                        border: 'none',
                        background: 'linear-gradient(135deg,#1B4F9B,#E85D26)',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        boxShadow: '0 4px 14px rgba(232,93,38,0.28)',
                      }}
                    >
                      {t('next')} <i className="bi bi-arrow-right" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={submitting}
                      style={{
                        padding: '0.6rem 1.75rem',
                        borderRadius: 10,
                        border: 'none',
                        background: submitting
                          ? 'var(--bg-tertiary)'
                          : 'linear-gradient(135deg,#059669,#0D9488)',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        cursor: submitting ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        boxShadow: '0 4px 14px rgba(5,150,105,0.3)',
                      }}
                    >
                      {submitting ? (
                        <>
                          <i className="bi bi-arrow-repeat" /> {t('evaluating')}
                        </>
                      ) : (
                        <>
                          <i className="bi bi-send-fill" /> {t('submitForEval')}
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="col-lg-4">
                <SidePanel t={t} form={form} />
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          <i
            className="bi bi-arrow-repeat"
            style={{ fontSize: '2rem', animation: 'spin 1s linear infinite' }}
          />
          <p style={{ marginTop: 12 }}>{t('loading')}</p>
        </div>
      ) : ideas.length === 0 ? (
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '4rem',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>💡</div>
          <h4 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>
            {t('noIdeasYet')}
          </h4>
          <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>{t('noIdeasSub')}</p>
          <button
            onClick={() => setShowForm(true)}
            style={{
              background: 'linear-gradient(135deg,#1B4F9B,#E85D26)',
              color: '#fff',
              border: 'none',
              padding: '0.7rem 1.75rem',
              borderRadius: 10,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {t('submitIdeaBtn')}
          </button>
        </div>
      ) : (
        <div className="row g-3">
          {ideas.map((idea) => {
            const score = Math.round(idea.evaluation?.overall_score || 0);
            const status = idea.status || 'draft';
            const name = idea.business_name || 'Untitled';
            const industry = idea.industry || '';
            const desc = idea.solution || '';

            return (
              <div className="col-md-6 col-lg-4" key={idea.id}>
                <div className="idea-card h-100">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="tag bg-primary-soft text-primary-c" style={{ fontSize: '0.7rem' }}>
                      {industry}
                    </span>
                    <span className={`tag ${statusColor(status)}`} style={{ fontSize: '0.7rem' }}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </div>

                  <h5
                    style={{
                      fontWeight: 800,
                      marginBottom: 6,
                      color: 'var(--text)',
                      fontSize: '1rem',
                    }}
                  >
                    {name}
                  </h5>

                  <p
                    style={{
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.6,
                      marginBottom: 14,
                    }}
                  >
                    {(desc || '').slice(0, 100)}
                    {desc.length > 100 ? '…' : ''}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.76rem',
                      color: 'var(--text-muted)',
                      marginBottom: 4,
                    }}
                  >
                    <span>{t('ideaCardScore')}</span>
                    <span style={{ fontWeight: 800, color: 'var(--primary)' }}>{score}/100</span>
                  </div>

                  <div
                    style={{
                      height: 5,
                      background: 'var(--bg-secondary)',
                      borderRadius: 99,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${score}%`,
                        borderRadius: 99,
                        background: 'linear-gradient(90deg,#1B4F9B,#E85D26)',
                        transition: 'width 0.6s',
                      }}
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      onClick={() => navigate(`/dashboard/results?ideaId=${idea.id}`)}
                      style={{
                        background: 'linear-gradient(135deg,#1B4F9B,#E85D26)',
                        color: '#fff',
                        border: 'none',
                        padding: '0.42rem 0.9rem',
                        borderRadius: 9,
                        fontWeight: 600,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      {t('viewResults')}
                    </button>

                    <button
                      onClick={() => handleEdit(idea)}
                      style={{
                        background: 'transparent',
                        border: '1.5px solid var(--border)',
                        color: 'var(--text)',
                        padding: '0.42rem 0.9rem',
                        borderRadius: 9,
                        fontWeight: 600,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      {t('editIdea')}
                    </button>

                    <button
                      onClick={() => handleDelete(idea.id)}
                      style={{
                        background: 'transparent',
                        border: '1.5px solid rgba(239,68,68,0.3)',
                        color: '#EF4444',
                        padding: '0.42rem 0.75rem',
                        borderRadius: 9,
                        fontWeight: 600,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                        marginLeft: 'auto',
                      }}
                    >
                      <i className="bi bi-trash" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}