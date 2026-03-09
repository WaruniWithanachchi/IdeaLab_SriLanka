import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLang } from '../../context/LanguageContext';
import { IdeasAPI } from '../../services/api';

function DashboardHome() {
  const { user } = useAuth();
  const { t } = useLang();

  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  const firstName = user?.name?.split(' ')[0] || 'Entrepreneur';

  useEffect(() => {
    IdeasAPI.list()
      .then((res) => {
        setIdeas(res?.ideas || []);
      })
      .catch(() => {
        setIdeas([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const dashboardStats = useMemo(() => {
    const totalIdeas = ideas.length;
    const evaluatedIdeas = ideas.filter((idea) => idea.status === 'evaluated');
    const evaluatedCount = evaluatedIdeas.length;

    const scores = evaluatedIdeas
      .map((idea) => Number(idea?.evaluation?.overall_score || 0))
      .filter((score) => score > 0);

    const avgScore = scores.length
      ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
      : 0;

    const totalRecommendations = evaluatedIdeas.reduce((sum, idea) => {
      return sum + (idea?.evaluation?.recommendations?.length || 0);
    }, 0);

    return [
      {
        label: t('totalIdeas'),
        value: String(totalIdeas),
        trend: totalIdeas > 0 ? `${totalIdeas} total` : '0 total',
        up: true,
        icon: 'bi-lightbulb-fill',
        color: 'bg-primary-soft',
        ic: 'text-primary-c',
      },
      {
        label: t('avgScore'),
        value: String(avgScore),
        trend: scores.length ? `${scores.length} scored` : 'No scores yet',
        up: true,
        icon: 'bi-graph-up-arrow',
        color: 'bg-teal-soft',
        ic: 'text-teal',
      },
      {
        label: t('evaluated'),
        value: String(evaluatedCount),
        trend: totalIdeas ? `${Math.round((evaluatedCount / totalIdeas) * 100)}% complete` : '0% complete',
        up: true,
        icon: 'bi-check-circle-fill',
        color: 'bg-green-soft',
        ic: 'text-green',
      },
      {
        label: t('recommendations'),
        value: String(totalRecommendations),
        trend: totalRecommendations ? `${totalRecommendations} total` : '0 total',
        up: false,
        icon: 'bi-stars',
        color: 'bg-accent-soft',
        ic: 'text-accent',
      },
    ];
  }, [ideas, t]);

  const recentIdeas = useMemo(() => {
    return [...ideas]
      .sort((a, b) => new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at))
      .slice(0, 3);
  }, [ideas]);

  const recentActivities = useMemo(() => {
    return recentIdeas.map((idea) => {
      const status = idea.status || 'draft';

      let icon = 'bi-lightbulb';
      let color = 'bg-primary-soft text-primary-c';
      let text = `${idea.business_name} saved as draft`;

      if (status === 'evaluated') {
        icon = 'bi-check-circle-fill';
        color = 'bg-green-soft text-green';
        text = `${idea.business_name} was evaluated`;
      } else if (status === 'submitted') {
        icon = 'bi-send-fill';
        color = 'bg-accent-soft text-accent';
        text = `${idea.business_name} was submitted`;
      }

      return {
        id: idea.id,
        icon,
        color,
        text,
        time: idea.updated_at
          ? new Date(idea.updated_at).toLocaleString()
          : 'Recently',
      };
    });
  }, [recentIdeas]);

  return (
    <div className="page-enter">
      {/* Welcome banner */}
      <div
        style={{
          background: 'linear-gradient(135deg,var(--primary) 0%,var(--accent) 100%)',
          borderRadius: 'var(--radius)',
          padding: '2rem 2.5rem',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: 'rgba(255,255,255,.08)',
            top: -80,
            right: -30,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 160,
            height: 160,
            borderRadius: '50%',
            background: 'rgba(255,255,255,.05)',
            bottom: -60,
            right: 80,
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '.82rem', opacity: .75, marginBottom: 4 }}>👋</div>
          <h2 style={{ fontWeight: 800, fontSize: '1.6rem', marginBottom: 8 }}>
            {t('welcomeBackMsg')}, {firstName}!
          </h2>
          <p style={{ opacity: .8, marginBottom: '1.5rem', maxWidth: 500, fontSize: '.92rem' }}>
            {t('overviewSub')}
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Link
              to="/dashboard/ideas"
              style={{
                background: '#fff',
                color: 'var(--primary)',
                border: 'none',
                padding: '.5rem 1.25rem',
                borderRadius: 9,
                fontWeight: 700,
                fontSize: '.875rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <i className="bi bi-plus" />
              {t('submitNewIdea')}
            </Link>
            <Link
              to="/dashboard/results"
              style={{
                background: 'rgba(255,255,255,.12)',
                border: '1px solid rgba(255,255,255,.25)',
                color: '#fff',
                borderRadius: 9,
                padding: '.5rem 1.25rem',
                fontSize: '.875rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <i className="bi bi-file-earmark-text" />
              {t('viewResults')}
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {dashboardStats.map((s, i) => (
          <div className="col-6 col-xl-3" key={i}>
            <div className="stat-card">
              <div className="d-flex align-items-start justify-content-between mb-3">
                <div className={`stat-icon ${s.color}`}>
                  <i className={`bi ${s.icon} ${s.ic}`} />
                </div>
                <span className={`stat-trend ${s.up ? 'text-green' : 'text-accent'}`}>
                  <i className={`bi bi-arrow-${s.up ? 'up' : 'right'}`} />
                  {s.trend}
                </span>
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Ideas */}
        <div className="col-lg-7">
          <div className="content-card">
            <div className="content-card-header">
              <h5>{t('myBusinessIdeas')}</h5>
              <Link
                to="/dashboard/ideas"
                className="tag bg-primary-soft text-primary-c"
                style={{ textDecoration: 'none' }}
              >
                {t('viewAll')}
              </Link>
            </div>

            <div className="content-card-body">
              {loading ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                  {t('loading')}
                </p>
              ) : recentIdeas.length ? (
                recentIdeas.map((idea) => {
                  const score = idea?.evaluation?.overall_score || 0;
                  const status = idea.status || 'draft';

                  return (
                    <div key={idea.id} className="idea-card mb-3">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h6 style={{ fontWeight: 700, marginBottom: 4, color: 'var(--text)' }}>
                            {idea.business_name}
                          </h6>
                          <span
                            className="tag bg-primary-soft text-primary-c"
                            style={{ fontSize: '.72rem' }}
                          >
                            {idea.industry}
                          </span>
                        </div>
                        <div className="text-end">
                          <span
                            className={`tag ${
                              status === 'evaluated'
                                ? 'bg-green-soft text-green'
                                : status === 'submitted'
                                ? 'bg-accent-soft text-accent'
                                : 'bg-orange-soft text-orange'
                            }`}
                            style={{ fontSize: '.72rem' }}
                          >
                            {status === 'evaluated'
                              ? t('evaluated')
                              : status.charAt(0).toUpperCase() + status.slice(1)}
                          </span>
                          <div
                            style={{
                              fontWeight: 800,
                              fontSize: '1.3rem',
                              color: 'var(--primary)',
                              lineHeight: 1,
                              marginTop: 4,
                            }}
                          >
                            {score}
                          </div>
                        </div>
                      </div>

                      <p
                        style={{
                          fontSize: '.82rem',
                          color: 'var(--text-muted)',
                          marginBottom: 10,
                          lineHeight: 1.55,
                        }}
                      >
                        {(idea.solution || '').slice(0, 140)}
                        {(idea.solution || '').length > 140 ? '…' : ''}
                      </p>

                      <div>
                        <div className="metric-label">
                          <span>{t('overallScore')}</span>
                          <span style={{ fontWeight: 600, color: 'var(--primary)' }}>
                            {score}/100
                          </span>
                        </div>
                        <div className="progress" style={{ height: 6 }}>
                          <div
                            className="progress-bar-custom"
                            style={{ width: `${score}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                  {t('noIdeasYet')}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="col-lg-5">
          <div className="content-card">
            <div className="content-card-header">
              <h5>{t('recentActivity')}</h5>
            </div>
            <div className="content-card-body">
              {loading ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                  {t('loading')}
                </p>
              ) : recentActivities.length ? (
                recentActivities.map((a) => (
                  <div key={a.id} className="activity-item">
                    <div className={`activity-dot ${a.color}`}>
                      <i className={`bi ${a.icon}`} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '.875rem',
                          fontWeight: 500,
                          color: 'var(--text)',
                        }}
                      >
                        {a.text}
                      </div>
                      <div
                        style={{
                          fontSize: '.77rem',
                          color: 'var(--text-light)',
                          marginTop: 2,
                        }}
                      >
                        {a.time}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                  {t('noActivity')}
                </p>
              )}
            </div>
          </div>

          {/* Quick actions */}
          <div className="content-card mt-4">
            <div className="content-card-header">
              <h5>{t('quickActions')}</h5>
            </div>
            <div className="content-card-body">
              {[
                {
                  label: t('submitNewIdea'),
                  icon: 'bi-plus-circle',
                  to: '/dashboard/ideas',
                  c: 'bg-primary-soft text-primary-c',
                },
                {
                  label: t('viewResults'),
                  icon: 'bi-graph-up',
                  to: '/dashboard/results',
                  c: 'bg-teal-soft text-teal',
                },
                {
                  label: t('generatePlan'),
                  icon: 'bi-map',
                  to: '/dashboard/planning',
                  c: 'bg-orange-soft text-orange',
                },
                {
                  label: t('getGuidance'),
                  icon: 'bi-stars',
                  to: '/dashboard/guidance',
                  c: 'bg-accent-soft text-accent',
                },
              ].map((a) => (
                <Link
                  key={a.label}
                  to={a.to}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '.75rem',
                    borderRadius: 10,
                    marginBottom: 8,
                    textDecoration: 'none',
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    transition: 'all .15s',
                  }}
                >
                  <div className={`feature-icon ${a.c}`} style={{ width: 36, height: 36 }}>
                    <i className={`bi ${a.icon}`} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '.875rem', color: 'var(--text)' }}>
                    {a.label}
                  </span>
                  <i className="bi bi-arrow-right ms-auto" style={{ color: 'var(--text-muted)' }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;