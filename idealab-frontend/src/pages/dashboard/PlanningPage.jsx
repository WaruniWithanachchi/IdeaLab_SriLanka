import React from 'react';
import { useLang } from '../../context/LanguageContext';

function PlanningPage() {
  const { t } = useLang();

  const PHASES = [
    { phase:`${t('phase')} 1`, title:t('phase1Validation'), duration:'Months 1–3', status:'Completed',   color:'text-green',     bg:'bg-green-soft',   icon:'bi-flag-fill',
      tasks:['Market research & 50 customer interviews','MVP wireframes & UX design','Founding team assembly'] },
    { phase:`${t('phase')} 2`, title:t('phase2Build'),      duration:'Months 4–8', status:'In Progress', color:'text-orange',    bg:'bg-orange-soft',  icon:'bi-tools',
      tasks:['MVP development sprint','Beta partner outreach (10 businesses)','Seed funding preparation'] },
    { phase:`${t('phase')} 3`, title:t('phase3Launch'),     duration:'Months 9–12',status:'Planned',     color:'text-accent',    bg:'bg-accent-soft',  icon:'bi-rocket-takeoff',
      tasks:['Public beta launch','Digital marketing campaign','Revenue & KPI tracking'] },
    { phase:`${t('phase')} 4`, title:t('phase4Scale'),      duration:'Year 2',     status:'Planned',     color:'text-primary-c', bg:'bg-primary-soft', icon:'bi-graph-up-arrow',
      tasks:['Series A fundraising','Team expansion','Geographic expansion'] },
  ];

  const KPI_TARGETS = [
    { label:t('year1Revenue'),    val:'LKR 1.2M',    icon:'bi-cash-coin',     color:'bg-teal-soft text-teal'          },
    { label:t('usersAtLaunch'),   val:'500+',         icon:'bi-people-fill',   color:'bg-primary-soft text-primary-c'  },
    { label:t('burnRate'),        val:'LKR 80K/mo',  icon:'bi-fire',          color:'bg-orange-soft text-orange'      },
    { label:t('runway'),          val:'18 months',    icon:'bi-calendar3',     color:'bg-accent-soft text-accent'      },
  ];

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
        <div>
          <h1 className="page-title">{t('venturePlanTitle')}</h1>
          <p className="page-sub">{t('venturePlanSub')}</p>
        </div>
        <span className="tag bg-orange-soft text-orange">FR4 — {t('venturePlanning')}</span>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="content-card mb-4">
            <div className="content-card-header">
              <h5>{t('roadmap')} — CraftMarket Pro</h5>
              <div className="d-flex gap-2">
                <button style={{ background:'linear-gradient(135deg,var(--primary),var(--accent))', color:'#fff', border:'none', padding:'.4rem 1rem', borderRadius:8, fontWeight:600, fontSize:'.8rem', cursor:'pointer' }}>
                  <i className="bi bi-filetype-pdf me-1" />{t('downloadPDF')}
                </button>
                <button style={{ background:'var(--bg)', color:'var(--text)', border:'1px solid var(--border)', padding:'.4rem 1rem', borderRadius:8, fontWeight:600, fontSize:'.8rem', cursor:'pointer' }}>
                  <i className="bi bi-file-word me-1" />{t('downloadDOCX')}
                </button>
              </div>
            </div>
            <div className="content-card-body">
              {PHASES.map(p=>(
                <div key={p.phase} className="d-flex gap-3 mb-3 p-3"
                  style={{ borderRadius:12, background:'var(--bg)', border:'1px solid var(--border)' }}>
                  <div className={`feature-icon flex-shrink-0 ${p.bg}`} style={{ width:44, height:44 }}>
                    <i className={`bi ${p.icon} ${p.color}`} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-1">
                      <div>
                        <span style={{ fontWeight:700, fontSize:'.95rem', color:'var(--text)' }}>{p.phase}: {p.title}</span>
                        <span style={{ fontSize:'.78rem', color:'var(--text-muted)', marginLeft:8 }}>{p.duration}</span>
                      </div>
                      <span className={`tag ${p.bg} ${p.color}`} style={{ fontSize:'.72rem' }}>{p.status}</span>
                    </div>
                    <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexWrap:'wrap', gap:'4px 20px' }}>
                      {p.tasks.map(task=>(
                        <li key={task} style={{ fontSize:'.8rem', color:'var(--text-muted)' }}>
                          <i className="bi bi-check2 me-1" style={{ color:'var(--secondary)' }} />{task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="content-card mb-4">
            <div className="content-card-header"><h5>{t('kpiTargets')}</h5></div>
            <div className="content-card-body">
              {KPI_TARGETS.map(m=>(
                <div className="d-flex align-items-center gap-3 mb-3" key={m.label}>
                  <div className={`stat-icon ${m.color}`}><i className={`bi ${m.icon}`} /></div>
                  <div>
                    <div style={{ fontSize:'.78rem', color:'var(--text-muted)' }}>{m.label}</div>
                    <div style={{ fontWeight:800, fontSize:'1.1rem', color:'var(--text)' }}>{m.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="content-card">
            <div className="content-card-header"><h5>{t('investorReadiness')}</h5></div>
            <div className="content-card-body">
              {[['Pitch Deck',80],['Financial Model',55],['Market Research',90],['Team Profile',70]].map(([l,v])=>(
                <div className="metric-bar" key={l}>
                  <div className="metric-label"><span style={{ color:'var(--text)' }}>{l}</span><span style={{ fontWeight:600 }}>{v}%</span></div>
                  <div className="progress"><div className="progress-bar-custom" style={{ width:v+'%' }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlanningPage;
