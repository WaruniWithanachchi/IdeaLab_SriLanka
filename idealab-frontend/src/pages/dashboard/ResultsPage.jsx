import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLang } from '../../context/LanguageContext';
import { IdeasAPI, EvaluationAPI } from '../../services/api';
import ScoreRing from '../../components/ScoreRing';

function ResultsPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [evalData, setEvalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [runningEval, setRunningEval] = useState(false);
  const [error, setError] = useState('');

  const queryIdeaId = searchParams.get('ideaId');

  useEffect(() => {
    loadIdeas();
  }, []);

  useEffect(() => {
    if (selectedIdea?.id) {
      loadEvaluation(selectedIdea.id);
    }
  }, [selectedIdea]);

  async function loadIdeas() {
    try {
      setLoading(true);
      setError('');

      const data = await IdeasAPI.list();
      const list = data?.ideas || [];
      setIdeas(list);

      if (list.length > 0) {
        if (queryIdeaId) {
          const matched = list.find((x) => String(x.id) === String(queryIdeaId));
          setSelectedIdea(matched || list[0]);
        } else {
          setSelectedIdea(list[0]);
        }
      }
    } catch (err) {
      setIdeas([]);
      setError(err.message || t('error'));
    } finally {
      setLoading(false);
    }
  }

 async function loadEvaluation(ideaId) {
  try {
    setLoading(true);
    setError('');

    const data = await EvaluationAPI.result(ideaId);
    setEvalData(data?.evaluation || null);
  } catch (err) {
    setEvalData(null);
  } finally {
    setLoading(false);
  }
}

  async function handleRunEvaluation() {
  if (!selectedIdea?.id) return;

  try {
    setRunningEval(true);
    setError('');

    const data = await EvaluationAPI.run(selectedIdea.id);
    setEvalData(data?.evaluation || null);

    const refreshed = await IdeasAPI.list();
    const list = refreshed?.ideas || [];
    setIdeas(list);

    const matched = list.find((x) => x.id === selectedIdea.id);
    if (matched) setSelectedIdea(matched);
  } catch (err) {
    setError(err.message || t('error'));
  } finally {
    setRunningEval(false);
  }
}

  const translatedVerdict = (verdict) => {
    switch (verdict) {
      case 'Highly Viable':
        return t('highlyViable');
      case 'Viable':
        return t('viable');
      case 'Needs Improvement':
        return t('needsWork');
      case 'Low Feasibility':
        return t('notViable');
      default:
        return verdict || '-';
    }
  };

  const verdictClass = useMemo(() => {
    switch (evalData?.verdict) {
      case 'Highly Viable':
        return 'bg-green-soft text-green';
      case 'Viable':
        return 'bg-teal-soft text-teal';
      case 'Needs Improvement':
        return 'bg-orange-soft text-orange';
      case 'Low Feasibility':
        return 'bg-accent-soft text-accent';
      default:
        return 'bg-secondary text-white';
    }
  }, [evalData]);

  const dims = useMemo(() => {
    if (!evalData?.dimension_scores) return [];

    return [
      {
        key: 'market',
        label: t('marketFeasibility'),
        val: Math.round(evalData.dimension_scores.market || 0),
        profile: evalData.dimension_profiles?.market || '-',
        color: '#14B8A6',
      },
      {
        key: 'financial',
        label: t('financialFeasibility'),
        val: Math.round(evalData.dimension_scores.financial || 0),
        profile: evalData.dimension_profiles?.financial || '-',
        color: '#6366F1',
      },
      {
        key: 'technical',
        label: t('technicalFeasibility'),
        val: Math.round(evalData.dimension_scores.technical || 0),
        profile: evalData.dimension_profiles?.technical || '-',
        color: '#1E3A8A',
      },
      {
        key: 'operational',
        label: t('operationalFeasibility'),
        val: Math.round(evalData.dimension_scores.operational || 0),
        profile: evalData.dimension_profiles?.operational || '-',
        color: '#F97316',
      },
    ];
  }, [evalData, t]);

  if (loading && !selectedIdea) {
    return (
      <div className="page-enter">
        <div className="content-card">
          <div className="content-card-body">{t('loading')}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
        <div>
          <h1 className="page-title">{t('evalResultsTitle')}</h1>
          <p className="page-sub">{t('evalResultsSub')}</p>
        </div>
        <span className="tag bg-accent-soft text-accent">
          FR3 — {t('feasibilityAnalysis')}
        </span>
      </div>

      {error && <div className="alert alert-danger mb-3">{error}</div>}

                <div className="row g-4">
                  <div className="col-lg-3">
                    <div className="content-card">
                      <div className="content-card-header">
                        <h5>{t('myBusinessIdeas')}</h5>
                      </div>

                      <div style={{ padding: '.75rem' }}>
                        {ideas.length === 0 ? (
                          <p style={{ color: 'var(--text-muted)', margin: 0 }}>{t('noIdeasYet')}</p>
                        ) : (
                          ideas.map((idea) => (
                            <button
            key={idea.id}
            className={`idea-selector-btn ${selectedIdea?.id === idea.id ? 'active' : ''}`}
            onClick={() => {
              setSelectedIdea(idea);
              navigate(`/dashboard/results?ideaId=${idea.id}`);
            }}
          >
                  
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '.9rem' }}>
                        {idea.business_name}
                      </div>
                      <div style={{ fontSize: '.75rem', opacity: 0.75 }}>
                        {idea.industry}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-9">
  {!selectedIdea ? (
    <div className="content-card">
      <div className="content-card-body">{t('noIdeasYet')}</div>
    </div>
  ) : !evalData ? (
    <div className="content-card">
      <div className="content-card-body text-center" style={{ padding: '3rem 1rem' }}>
        {loading ? (
          <>
            <h5>{t('loading')}</h5>
            <p style={{ color: 'var(--text-muted)' }}>Loading evaluation...</p>
          </>
        ) : (
          <>
            <h5>{t('noEvalYet')}</h5>
            <p style={{ color: 'var(--text-muted)' }}>{t('noEvalSub')}</p>
            <button
              className="btn btn-primary"
              onClick={handleRunEvaluation}
              disabled={runningEval}
            >
              {runningEval ? t('evaluating') : t('runEvaluation')}
            </button>
          </>
        )}
      </div>
    </div>
  ) : (
            <>
              <div className="row g-3 mb-4">
                <div className="col-md-3">
                  <div className="result-stat-card">
                    <div className="result-stat-label">{t('overallScore')}</div>
                    <div className="result-stat-value">{Math.round(evalData.overall_score || 0)}</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="result-stat-card">
                    <div className="result-stat-label">{t('riskAdjusted')}</div>
                    <div className="result-stat-value">{Math.round(evalData.risk_adjusted_score || 0)}</div>
                  </div>
                </div>
                <div className="col-md-3">
                 <div className="result-stat-card">
                    <div className="result-stat-label">{t('confidence')}</div>
                    <div className="result-stat-value">
                      {Math.round(evalData.confidence_score || 0)}
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="result-stat-card">
                    <div className="result-stat-label">{t('readiness')}</div>
                    <div className="result-stat-value">{evalData.readiness_stage || '-'}</div>
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div className="content-card text-center" style={{ padding: '2rem 1rem' }}>
                    <ScoreRing score={evalData.overall_score || 0} gradientId="resultRing" />
                    <h5
                      style={{
                        fontWeight: 800,
                        marginTop: '1rem',
                        marginBottom: 6,
                        color: 'var(--text)',
                      }}
                    >
                      {selectedIdea.business_name}
                    </h5>
                    <span className={`tag ${verdictClass}`}>
                      {translatedVerdict(evalData.verdict)}
                    </span>
                    <div
                      style={{
                        fontSize: '.78rem',
                        color: 'var(--text-muted)',
                        marginTop: 8,
                      }}
                    >
                      {t('evaluated')}{' '}
                      {evalData.evaluated_at
                        ? new Date(evalData.evaluated_at).toLocaleDateString()
                        : '-'}
                    </div>
                  </div>
                </div>

                <div className="col-md-8">
                  <div className="content-card h-100">
                    <div className="content-card-header">
                      <h5>{t('feasibilityBreakdown')}</h5>
                    </div>
                    <div className="content-card-body">
                      {dims.map((m) => (
                        <div className="metric-bar" key={m.key}>
                          <div className="metric-label">
                            <span>
                              {m.label}{' '}
                              <small style={{ color: 'var(--text-light)' }}>
                                ({m.profile})
                              </small>
                            </span>
                            <span style={{ color: m.color, fontWeight: 700 }}>{m.val}</span>
                          </div>
                          <div className="progress" style={{ height: 7 }}>
                            <div
                              className="progress-bar"
                              style={{
                                width: `${m.val}%`,
                                background: m.color,
                                borderRadius: 99,
                                height: '100%',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="result-detail-card">
                <div className="content-card-header">
                  <h5>{t('strengths')}</h5>
                </div>
                <div className="content-card-body">
                  {(evalData.strengths || []).length ? (
                <ul className="result-list result-strength">
                  {evalData.strengths.map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
                  ) : (
                    <p className="mb-0 text-muted">-</p>
                  )}
                </div>
              </div>

              <div className="content-card mb-4">
                <div className="content-card-header">
                  <h5>{t('weaknesses')}</h5>
                </div>
                <div className="content-card-body">
                  {(evalData.weaknesses || []).length ? (
                    <ul className="result-list result-weakness">
  {evalData.weaknesses.map((x, i) => (
    <li key={i}>{x}</li>
  ))}
</ul>
                  ) : (
                    <p className="mb-0 text-muted">-</p>
                  )}
                </div>
              </div>

              <div className="content-card mb-4">
                <div className="content-card-header">
                  <h5>{t('risks')}</h5>
                </div>
                <div className="content-card-body">
                  {(evalData.risks || []).length ? (
                    <ul className="result-list result-risk">
  {evalData.risks.map((x, i) => (
    <li key={i}>{x}</li>
  ))}
</ul>
                  ) : (
                    <p className="mb-0 text-muted">-</p>
                  )}
                </div>
              </div>

              <div className="content-card mb-4">
                <div className="content-card-header">
                  <h5>{t('contradictions')}</h5>
                </div>
                <div className="content-card-body">
                  {(evalData.contradictions || []).length ? (
                    <ul>
                      <ul className="result-list result-contradiction">
                        {evalData.contradictions.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </ul>
                  ) : (
                    <p className="mb-0 text-muted">{t('noMajorContradictions')}</p>
                  )}
                </div>
              </div>

              <div className="content-card mb-4">
                <div className="content-card-header">
                  <h5>{t('missingCriticalFields')}</h5>
                </div>
                <div className="content-card-body">
                  {(evalData.missing_critical_fields || []).length ? (
                    <ul>
                      <ul className="result-list result-missing-critical">
                        {evalData.missing_critical_fields.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </ul>
                  ) : (
                    <p className="result-empty">{t('noMajorCriticalFields')}</p>
                    
                  )}
                </div>
              </div>

              <div className="content-card mb-4">
                <div className="content-card-header">
                  <h5>{t('recommendations')}</h5>
                </div>
                <div className="content-card-body">
                  {(evalData.recommendations || []).length ? (
                    <ul>
                      <ul className="result-list result-recommendation">
                        {evalData.recommendations.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </ul>
                  ) : (
                    <p className="mb-0 text-muted">-</p>
                  )}
                </div>
              </div>

              <div className="content-card mb-4">
  <div className="content-card-header">
    <h5>{t('sriLankaContextNotes')}</h5>
  </div>
  <div className="content-card-body">
    <div className="row g-3">
      <div className="col-md-6">
        <div className="context-grid-block">
          <strong>{t('marketNotes')}</strong>
          {(evalData.localized_market_notes || []).length ? (
            <ul className="result-list">
              {evalData.localized_market_notes.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          ) : (
            <p className="result-empty">-</p>
          )}
        </div>
      </div>
      
      

       <div className="col-md-6">
        <div className="context-grid-block">
          <strong>{t('consumerBehaviorFlags')}</strong>
          {(evalData.localized_consumer_behavior_flags || []).length ? (
            <ul className="result-list">
              {evalData.localized_consumer_behavior_flags.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          ) : (
            <p className="result-empty">-</p>
          )}
        </div>
      </div>

      <div className="col-md-6">
        <div className="context-grid-block">
          <strong>{t('financialConstraints')}</strong>
          {(evalData.localized_financial_constraints || []).length ? (
            <ul className="result-list">
              {evalData.localized_financial_constraints.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          ) : (
            <p className="result-empty">-</p>
          )}
        </div>
      </div>

      <div className="col-md-6">
  <div className="context-grid-block">
    <strong>{t('operationalRisks')}</strong>

    {(evalData.localized_operational_risks || []).length ? (
      <ul className="result-list">
        {evalData.localized_operational_risks.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    ) : (
      <p className="result-empty">-</p>
    )}

  </div>
</div>

      
      <div className="col-md-12">
        <div className="context-grid-block">
          <strong>{t('industryConstraints')}</strong>
          {(evalData.localized_industry_constraints || []).length ? (
            <ul className="result-list">
              {evalData.localized_industry_constraints.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          ) : (
            <p className="result-empty">-</p>
          )}
        </div>
      </div>
    </div>
  </div>
</div>

              <div className="result-detail-card">
  <div className="content-card-header">
    <h5>{t('reasoning')}</h5>
  </div>

  <div className="content-card-body">
    <div className="row g-3">
      {(evalData.dimensions || []).map((dim) => (
        <div className="col-md-6" key={dim.dimension}>
          <div className="reasoning-mini-card">
            <div className="reasoning-mini-title">
              <strong style={{ textTransform: 'capitalize' }}>{dim.dimension}</strong>
              <span className="tag bg-primary-soft text-primary-c">
                {Math.round(dim.score)}
              </span>
            </div>

            <p className="reasoning-mini-summary">{dim.summary}</p>

            {!!dim.recommendations?.length && (
              <>
                <div className="reasoning-mini-section-title">
                  {t('recommendations')}
                </div>
                <ul className="result-list" style={{ marginBottom: 0 }}>
                  {dim.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;