import React, { useState } from 'react';
import { useLang } from '../../context/LanguageContext';

const TABS = [
  { key:'reasoning',    icon:'bi-diagram-3',        labelKey:'feasibilityReasoning'    },
  { key:'skills',       icon:'bi-graph-up-arrow',    labelKey:'skillGapAnalysis'        },
  { key:'suggestions',  icon:'bi-lightbulb',         labelKey:'improvementSuggestions'  },
  { key:'training',     icon:'bi-mortarboard',       labelKey:'trainingPrograms'        },
  { key:'funding',      icon:'bi-cash-stack',        labelKey:'fundingSources'          },
  { key:'incubators',   icon:'bi-building',          labelKey:'incubators'              },
  { key:'advisory',     icon:'bi-person-badge',      labelKey:'advisoryServices'        },
  { key:'regulatory',   icon:'bi-shield-check',      labelKey:'regulatoryGuide'         },
];

/* ────────── Feasibility Reasoning ────────── */
function FeasibilityReasoning() {
  const dims = [
    { label:'Market Feasibility',    score:85, color:'#22C55E', icon:'bi-shop',
      summary:'Strong score based on growing demand for sustainable options, limited competition, and clear target market identification.',
      assumptions:['25% annual market growth rate','50,000 potential customers in target segment','Current competition focuses on speed, not sustainability'] },
    { label:'Financial Feasibility',  score:72, color:'#3B82F6', icon:'bi-currency-dollar',
      summary:'Good viability with realistic revenue projections, though higher initial costs due to eco-friendly requirements.',
      assumptions:['15% commission rate sustainable','Customer lifetime value of LKR 36,000','18-month break-even timeline'] },
    { label:'Technical Feasibility',  score:68, color:'#F97316', icon:'bi-cpu',
      summary:'Moderate complexity requiring specialized delivery management system and real-time tracking.',
      assumptions:['Technology stack available in Sri Lankan market','Can leverage existing payment gateways','Integration with restaurant systems feasible'] },
    { label:'Operational Feasibility',score:78, color:'#6366F1', icon:'bi-gear',
      summary:'Well-defined operations with clear processes, though scaling logistics may present challenges.',
      assumptions:['Partner restaurants available and willing','Electric vehicle infrastructure adequate in Colombo','Quality control mechanisms implementable'] },
  ];

  return (
    <div className="page-enter">
      <div className="row g-3">
        {dims.map(d => (
          <div className="col-md-6" key={d.label}>
            <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:'1.5rem', height:'100%' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:38, height:38, borderRadius:10, background:`${d.color}18`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <i className={`bi ${d.icon}`} style={{ color:d.color, fontSize:'1rem' }} />
                  </div>
                  <span style={{ fontWeight:700, fontSize:'0.95rem', color:'var(--text)' }}>{d.label}</span>
                </div>
                <div style={{ textAlign:'right' }}>
                  <span style={{ fontWeight:900, fontSize:'1.3rem', color:d.color }}>{d.score}</span>
                  <span style={{ fontSize:'0.75rem', color:'var(--text-muted)' }}>/100</span>
                </div>
              </div>
              <div style={{ height:6, background:'var(--bg-secondary)', borderRadius:99, marginBottom:12 }}>
                <div style={{ height:'100%', width:d.score+'%', borderRadius:99, background:d.color, transition:'width 0.6s' }} />
              </div>
              <p style={{ fontSize:'0.84rem', color:'var(--text-muted)', lineHeight:1.6, marginBottom:12 }}>{d.summary}</p>
              <div style={{ fontSize:'0.78rem', fontWeight:700, color:'var(--text-light)', marginBottom:6, letterSpacing:'0.5px', textTransform:'uppercase' }}>
                Key Assumptions:
              </div>
              <ul style={{ listStyle:'none', padding:0, margin:0 }}>
                {d.assumptions.map(a => (
                  <li key={a} style={{ display:'flex', gap:8, fontSize:'0.82rem', color:'var(--text-muted)', marginBottom:5 }}>
                    <span style={{ color:d.color, fontWeight:700, flexShrink:0 }}>•</span>{a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Skill Gap Analysis ────────── */
function SkillGapAnalysis({ t }) {
  const skills = [
    { name:'Technical Skills',      pct:68, color:'#F97316', gaps:['Mobile app development','Cloud infrastructure','API integration'], resources:3 },
    { name:'Financial Management',  pct:60, color:'#EF4444', gaps:['Financial forecasting','Cash flow management','Investor relations'], resources:4 },
    { name:'Market Knowledge',      pct:75, color:'#3B82F6', gaps:['Competitive analysis','Market research methods'], resources:2 },
    { name:'Managerial Skills',     pct:65, color:'#8B5CF6', gaps:['Team leadership','Operations management','Strategic planning'], resources:5 },
  ];

  const colorBg = (c) => c + '15';

  return (
    <div className="page-enter">
      <div className="row g-3">
        {skills.map(s => (
          <div className="col-md-6" key={s.name}>
            <div className="skill-card">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                <span style={{ fontWeight:700, fontSize:'0.95rem', color:'var(--text)' }}>{s.name}</span>
                <span style={{ fontWeight:800, fontSize:'1.1rem', color:s.color }}>{s.pct}%</span>
              </div>
              <div style={{ height:8, background:'var(--bg-secondary)', borderRadius:99, marginBottom:14 }}>
                <div style={{ height:'100%', width:s.pct+'%', borderRadius:99, background:`linear-gradient(90deg,${s.color},${s.color}aa)` }} />
              </div>
              <div style={{ fontSize:'0.75rem', fontWeight:700, color:'var(--text-light)', letterSpacing:'0.5px', textTransform:'uppercase', marginBottom:8 }}>
                Identified Gaps:
              </div>
              <ul style={{ listStyle:'none', padding:0, margin:'0 0 12px' }}>
                {s.gaps.map(g => (
                  <li key={g} style={{ display:'flex', gap:8, alignItems:'center', fontSize:'0.82rem', color:'var(--text-muted)', marginBottom:5 }}>
                    <span style={{ width:6, height:6, borderRadius:'50%', background:s.color, flexShrink:0, marginTop:1 }} />
                    {g}
                  </li>
                ))}
              </ul>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:10, borderTop:'1px solid var(--border)' }}>
                <span style={{ fontSize:'0.78rem', color:'var(--text-muted)' }}>{s.resources} resources available</span>
                <button style={{ background:'none', border:'none', color:s.color, fontWeight:700, fontSize:'0.8rem', cursor:'pointer', display:'flex', alignItems:'center', gap:5 }}>
                  {t('viewResources')} <i className="bi bi-arrow-right" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Improvement Suggestions ────────── */
function ImprovementSuggestions({ t }) {
  const suggestions = [
    { id:'P1a', label:'P1', title:'Strengthen Technical Capabilities', impact:'High', effort:'Medium', color:'#EF4444', bgC:'bg-red-soft text-red',
      desc:'Partner with a technical co-founder or outsource initial development to reduce risk and accelerate time-to-market.' },
    { id:'P2',  label:'P2', title:'Refine Financial Projections',       impact:'High', effort:'Low',    color:'#3B82F6', bgC:'bg-primary-soft text-primary-c',
      desc:'Conduct detailed cost analysis and create multiple financial scenarios (conservative, realistic, optimistic).' },
    { id:'P3',  label:'P3', title:'Build Strategic Partnerships',       impact:'Medium', effort:'High', color:'#8B5CF6', bgC:'bg-accent-soft text-accent',
      desc:'Establish partnerships with established delivery networks to leverage existing infrastructure.' },
    { id:'P1b', label:'P1', title:'Develop MVP First',                  impact:'High', effort:'Medium', color:'#EF4444', bgC:'bg-red-soft text-red',
      desc:'Focus on core features for initial launch, then iterate based on user feedback.' },
  ];

  const effortColor = { Low:'#22C55E', Medium:'#F97316', High:'#EF4444' };

  return (
    <div className="page-enter">
      <div className="row g-3">
        {suggestions.map(s => (
          <div className="col-md-6" key={s.id+s.title}>
            <div className="suggestion-card">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                <span style={{ fontWeight:700, fontSize:'0.92rem', color:'var(--text)', flex:1, paddingRight:10 }}>{s.title}</span>
                <span className={`priority-badge ${s.bgC}`} style={{ flexShrink:0 }}>{s.label}</span>
              </div>
              <p style={{ fontSize:'0.84rem', color:'var(--text-muted)', lineHeight:1.6, marginBottom:14 }}>{s.desc}</p>
              <div style={{ display:'flex', gap:12, paddingTop:10, borderTop:'1px solid var(--border)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <span style={{ fontSize:'0.74rem', color:'var(--text-light)', fontWeight:600 }}>{t('impact')}:</span>
                  <span style={{ fontSize:'0.78rem', fontWeight:700, color: s.impact==='High'?'#22C55E':'#F97316' }}>{s.impact}</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <span style={{ fontSize:'0.74rem', color:'var(--text-light)', fontWeight:600 }}>{t('effort')}:</span>
                  <span style={{ fontSize:'0.78rem', fontWeight:700, color: effortColor[s.effort] }}>{s.effort}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Training Programs ────────── */
function TrainingPrograms() {
  const programs = [
    { name:'Startup Sri Lanka - Bootcamp', type:'Free',  duration:'3 months', color:'#22C55E', icon:'bi-award' },
    { name:'SLASSCOM Tech Training',       type:'Paid',  duration:'6 weeks',  color:'#3B82F6', icon:'bi-laptop' },
    { name:'IIT Entrepreneurship Course',  type:'Paid',  duration:'4 months', color:'#8B5CF6', icon:'bi-mortarboard' },
  ];
  return (
    <div className="page-enter">
      <div className="row g-3">
        {programs.map(p => (
          <div className="col-md-4" key={p.name}>
            <div className="resource-card" style={{ textAlign:'center' }}>
              <div style={{ width:50, height:50, borderRadius:14, background:`${p.color}18`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', fontSize:'1.3rem' }}>
                <i className={`bi ${p.icon}`} style={{ color:p.color }} />
              </div>
              <h6 style={{ fontWeight:700, color:'var(--text)', marginBottom:10, fontSize:'0.92rem' }}>{p.name}</h6>
              <div style={{ display:'flex', justifyContent:'center', gap:8, flexWrap:'wrap', marginBottom:14 }}>
                <span style={{ background:`${p.color}15`, color:p.color, padding:'2px 10px', borderRadius:99, fontSize:'0.72rem', fontWeight:700 }}>
                  {p.type}
                </span>
                <span style={{ background:'var(--bg-secondary)', color:'var(--text-muted)', padding:'2px 10px', borderRadius:99, fontSize:'0.72rem', fontWeight:600 }}>
                  <i className="bi bi-clock me-1" />{p.duration}
                </span>
              </div>
              <button style={{ width:'100%', padding:'0.5rem', border:'1.5px solid var(--border)', borderRadius:9, background:'transparent', color:'var(--primary)', fontWeight:600, fontSize:'0.8rem', cursor:'pointer' }}>
                Learn More <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Funding Sources ────────── */
function FundingSources() {
  const funds = [
    { name:'Hatch Accelerator',          type:'Equity', amount:'Up to LKR 5M',  color:'#3B82F6', icon:'bi-rocket-takeoff' },
    { name:'Bank of Ceylon Startup Loan', type:'Debt',   amount:'Up to LKR 10M', color:'#22C55E', icon:'bi-bank' },
    { name:'Angel Investment Network SL', type:'Equity', amount:'Varies',         color:'#F97316', icon:'bi-people' },
  ];
  return (
    <div className="page-enter">
      <div className="row g-3">
        {funds.map(f => (
          <div className="col-md-4" key={f.name}>
            <div className="resource-card" style={{ textAlign:'center' }}>
              <div style={{ width:50, height:50, borderRadius:14, background:`${f.color}18`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', fontSize:'1.3rem' }}>
                <i className={`bi ${f.icon}`} style={{ color:f.color }} />
              </div>
              <h6 style={{ fontWeight:700, color:'var(--text)', marginBottom:8, fontSize:'0.92rem' }}>{f.name}</h6>
              <div style={{ display:'flex', justifyContent:'center', gap:8, flexWrap:'wrap', marginBottom:8 }}>
                <span style={{ background:`${f.color}15`, color:f.color, padding:'2px 10px', borderRadius:99, fontSize:'0.72rem', fontWeight:700 }}>{f.type}</span>
              </div>
              <div style={{ fontWeight:800, fontSize:'1rem', color:'var(--text)', marginBottom:14 }}>{f.amount}</div>
              <button style={{ width:'100%', padding:'0.5rem', border:'1.5px solid var(--border)', borderRadius:9, background:'transparent', color:'var(--primary)', fontWeight:600, fontSize:'0.8rem', cursor:'pointer' }}>
                Apply Now <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Incubators ────────── */
function Incubators() {
  const hubs = [
    { name:'Spiralation Hub',     location:'Colombo',      services:'Workspace, Mentoring',     icon:'bi-building', color:'#3B82F6' },
    { name:'ICTA LIKKE Programme',location:'Island-wide',  services:'Tech Support, Grants',      icon:'bi-globe2',   color:'#22C55E' },
    { name:'Innovate Lanka',      location:'Kandy',        services:'Co-working, Networking',    icon:'bi-people',   color:'#8B5CF6' },
  ];
  return (
    <div className="page-enter">
      <div className="row g-3">
        {hubs.map(h => (
          <div className="col-md-4" key={h.name}>
            <div className="resource-card" style={{ textAlign:'center' }}>
              <div style={{ width:50, height:50, borderRadius:14, background:`${h.color}18`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', fontSize:'1.3rem' }}>
                <i className={`bi ${h.icon}`} style={{ color:h.color }} />
              </div>
              <h6 style={{ fontWeight:700, color:'var(--text)', marginBottom:8, fontSize:'0.92rem' }}>{h.name}</h6>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:5, fontSize:'0.78rem', color:'var(--text-muted)', marginBottom:6 }}>
                <i className="bi bi-geo-alt" />{h.location}
              </div>
              <div style={{ fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:14 }}>{h.services}</div>
              <button style={{ width:'100%', padding:'0.5rem', border:'1.5px solid var(--border)', borderRadius:9, background:'transparent', color:'var(--primary)', fontWeight:600, fontSize:'0.8rem', cursor:'pointer' }}>
                Learn More <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Advisory Services ────────── */
function AdvisoryServices() {
  const advisors = [
    { name:'Business Development Services', provider:'SLASSCOM',        focus:'Tech Strategy',     icon:'bi-briefcase', color:'#3B82F6' },
    { name:'Legal Advisory',                provider:'Julius & Creasy', focus:'Corporate Law',     icon:'bi-balance-scale', color:'#22C55E' },
    { name:'Marketing Consulting',          provider:'AdStation',       focus:'Digital Marketing', icon:'bi-megaphone', color:'#F97316' },
  ];
  return (
    <div className="page-enter">
      <div className="row g-3">
        {advisors.map(a => (
          <div className="col-md-4" key={a.name}>
            <div className="resource-card">
              <div style={{ width:44, height:44, borderRadius:12, background:`${a.color}18`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:12, fontSize:'1.1rem' }}>
                <i className={`bi ${a.icon}`} style={{ color:a.color }} />
              </div>
              <h6 style={{ fontWeight:700, color:'var(--text)', marginBottom:4, fontSize:'0.9rem' }}>{a.name}</h6>
              <div style={{ fontSize:'0.78rem', color:'var(--text-muted)', marginBottom:4 }}>
                <i className="bi bi-building me-1" />Provider: <strong style={{ color:'var(--text)' }}>{a.provider}</strong>
              </div>
              <div style={{ fontSize:'0.78rem', color:'var(--text-muted)', marginBottom:14 }}>
                <i className="bi bi-bullseye me-1" />Focus: <strong style={{ color:a.color }}>{a.focus}</strong>
              </div>
              <button style={{ width:'100%', padding:'0.5rem', border:'1.5px solid var(--border)', borderRadius:9, background:'transparent', color:'var(--primary)', fontWeight:600, fontSize:'0.8rem', cursor:'pointer' }}>
                Contact <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ────────── Regulatory Guide ────────── */
function RegulatoryGuide() {
  const steps = [
    { num:1, title:'Business Registration',     desc:'Register with Registrar of Companies (ROC)', timeline:'2–3 weeks',  cost:'LKR 25,000 – 50,000', authority:'Department of Registrar of Companies', color:'#3B82F6' },
    { num:2, title:'Food Safety Certification', desc:'Obtain food handling and safety certifications', timeline:'4–6 weeks', cost:'LKR 50,000 – 100,000', authority:'Food Control Administration Unit', color:'#22C55E' },
    { num:3, title:'Tax Registration',          desc:'Register for VAT and Income Tax', timeline:'1–2 weeks', cost:'Free', authority:'Inland Revenue Department', color:'#8B5CF6' },
    { num:4, title:'Municipal License',         desc:'Obtain business operation license from Municipal Council', timeline:'2–4 weeks', cost:'LKR 10,000 – 30,000', authority:'Colombo Municipal Council', color:'#F97316' },
  ];
  return (
    <div className="page-enter">
      <p style={{ fontSize:'0.88rem', color:'var(--text-muted)', marginBottom:'1.25rem' }}>
        Follow these steps to ensure legal compliance for your food delivery business in Sri Lanka
      </p>
      {steps.map(s => (
        <div className="reg-step" key={s.num}>
          <div className="reg-step-num" style={{ background:`linear-gradient(135deg,${s.color},${s.color}bb)` }}>
            {s.num}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, color:'var(--text)', marginBottom:4 }}>{s.title}</div>
            <div style={{ fontSize:'0.84rem', color:'var(--text-muted)', marginBottom:10 }}>{s.desc}</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'0.75rem 1.5rem' }}>
              {[
                { label:'Timeline', val:s.timeline, icon:'bi-clock' },
                { label:'Cost',     val:s.cost,     icon:'bi-currency-dollar' },
                { label:'Authority',val:s.authority, icon:'bi-building' },
              ].map(m => (
                <div key={m.label}>
                  <div style={{ fontSize:'0.7rem', fontWeight:700, color:'var(--text-light)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:2 }}>{m.label}</div>
                  <div style={{ fontSize:'0.8rem', fontWeight:600, color:'var(--text)', display:'flex', alignItems:'center', gap:5 }}>
                    <i className={`bi ${m.icon}`} style={{ color:s.color, fontSize:'0.75rem' }} />{m.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <div style={{ background:'rgba(234,179,8,0.08)', border:'1px solid rgba(234,179,8,0.25)', borderRadius:12, padding:'1rem 1.25rem', marginTop:'0.75rem' }}>
        <div style={{ display:'flex', gap:8, alignItems:'flex-start', fontSize:'0.84rem', color:'var(--text-muted)' }}>
          <i className="bi bi-exclamation-triangle-fill" style={{ color:'#EAB308', flexShrink:0, marginTop:2 }} />
          <div><strong style={{ color:'var(--text)' }}>Important Note:</strong> Timelines and costs are approximate. Consult with legal advisors and relevant authorities for current requirements and fees.</div>
        </div>
      </div>

      {/* Help footer */}
      <div className="row g-3 mt-3">
        {[
          { icon:'bi-journal-text', label:'Knowledge Base',   sub:'Browse guides & FAQs',   color:'#3B82F6' },
          { icon:'bi-camera-video', label:'Book Mentor Session', sub:'1-on-1 expert advice', color:'#22C55E' },
          { icon:'bi-people-fill',  label:'Join Community',   sub:'Connect with founders',   color:'#8B5CF6' },
        ].map(h => (
          <div className="col-md-4" key={h.label}>
            <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:12, padding:'1.25rem', textAlign:'center', cursor:'pointer', transition:'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = h.color}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
              <div style={{ width:44, height:44, borderRadius:12, background:`${h.color}18`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 10px', fontSize:'1.1rem' }}>
                <i className={`bi ${h.icon}`} style={{ color:h.color }} />
              </div>
              <div style={{ fontWeight:700, fontSize:'0.88rem', color:'var(--text)', marginBottom:3 }}>{h.label}</div>
              <div style={{ fontSize:'0.75rem', color:'var(--text-muted)' }}>{h.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════ MAIN PAGE ════════════ */
export default function GuidancePage() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState('reasoning');

  const renderTab = () => {
    switch(activeTab) {
      case 'reasoning':   return <FeasibilityReasoning />;
      case 'skills':      return <SkillGapAnalysis t={t} />;
      case 'suggestions': return <ImprovementSuggestions t={t} />;
      case 'training':    return <TrainingPrograms />;
      case 'funding':     return <FundingSources />;
      case 'incubators':  return <Incubators />;
      case 'advisory':    return <AdvisoryServices />;
      case 'regulatory':  return <RegulatoryGuide />;
      default: return null;
    }
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#1B4F9B 0%,#E85D26 100%)', borderRadius:16, padding:'2rem 2.5rem', color:'#fff', marginBottom:'1.75rem', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', width:200, height:200, borderRadius:'50%', background:'rgba(255,255,255,0.06)', top:-60, right:-40 }} />
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
            <i className="bi bi-stars" style={{ fontSize:'1.2rem' }} />
            <h1 style={{ fontWeight:800, fontSize:'1.5rem', margin:0 }}>{t('guidanceTitle')}</h1>
          </div>
          <p style={{ opacity:0.85, margin:0, fontSize:'0.92rem' }}>{t('guidanceSub')}</p>
        </div>
      </div>

      <div className="row g-4">
        {/* Tab sidebar */}
        <div className="col-lg-3">
          <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:'0.75rem', position:'sticky', top:80 }}>
            {TABS.map(tab => (
              <button key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  display:'flex', alignItems:'center', gap:10, width:'100%',
                  padding:'0.7rem 0.85rem', borderRadius:10, border:'none',
                  background: activeTab===tab.key ? 'linear-gradient(135deg,rgba(27,79,155,0.12),rgba(232,93,38,0.08))' : 'transparent',
                  color: activeTab===tab.key ? '#1B4F9B' : 'var(--text-muted)',
                  fontWeight: activeTab===tab.key ? 700 : 500,
                  fontSize:'0.85rem', cursor:'pointer', textAlign:'left',
                  marginBottom:2, transition:'all 0.18s',
                  borderLeft: activeTab===tab.key ? '3px solid #1B4F9B' : '3px solid transparent',
                }}>
                <i className={`bi ${tab.icon}`} style={{ fontSize:'0.95rem', width:18, textAlign:'center' }} />
                {t(tab.labelKey)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="col-lg-9">
          <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:'1.75rem' }}>
            <div className="guidance-section-title">
              <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,rgba(27,79,155,0.15),rgba(232,93,38,0.10))', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <i className={`bi ${TABS.find(t=>t.key===activeTab)?.icon}`} style={{ color:'#1B4F9B' }} />
              </div>
              {t(TABS.find(tab=>tab.key===activeTab)?.labelKey)}
            </div>
            {renderTab()}
          </div>
        </div>
      </div>
    </div>
  );
}
