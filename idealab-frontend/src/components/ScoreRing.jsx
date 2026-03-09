import React from 'react';

function ScoreRing({ score, size = 110, strokeWidth = 10, gradientId = 'scoreGrad' }) {
  const r = (size / 2) - (strokeWidth / 2);
  const circumference = 2 * Math.PI * r;
  const filled = (score / 100) * circumference;

  return (
    <div style={{ width: size, height: size, position: 'relative', margin: '0 auto' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={strokeWidth} />
        <circle
          cx={size/2} cy={size/2} r={r}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={`${filled} ${circumference}`}
          strokeLinecap="round"
        />
      </svg>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)', textAlign: 'center',
      }}>
        <span style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--primary)', display: 'block', lineHeight: 1 }}>
          {score}
        </span>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>/ 100</span>
      </div>
    </div>
  );
}

export default ScoreRing;
