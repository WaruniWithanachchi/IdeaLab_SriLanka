import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Sidebar({ isOpen, onClose }) {
  const { t } = useLang();
  const { isDark } = useTheme();

  const items = [
    { to:'/dashboard',          icon:'bi-speedometer2',   label: t('dashboard'),      end:true },
    /*{ to:'/dashboard/profile',  icon:'bi-person-circle',  label: t('myProfile')               },*/
    { to:'/dashboard/ideas',    icon:'bi-lightbulb',      label: t('myIdeas'),        badge:'3' },
    { to:'/dashboard/results',  icon:'bi-bar-chart-line', label: t('evalResults')             },
    { to:'/dashboard/planning', icon:'bi-map',            label: t('venturePlanning')          },
    { to:'/dashboard/guidance', icon:'bi-stars',          label: t('guidance'),       badge:'New' },
  ];
  const bottom = [
    { to:'/dashboard/settings', icon:'bi-gear', label: t('settings') },
  ];

  const base = {
    display:'flex', alignItems:'center', gap:11,
    padding:'0.65rem 0.75rem', borderRadius:10,
    fontSize:'0.875rem', fontWeight:500,
    textDecoration:'none', marginBottom:2,
    border:'none', background:'none', width:'100%',
    cursor:'pointer', textAlign:'left',
    transition:'all 0.18s',
    color: isDark ? '#94A3B8' : '#64748B',
  };

  return (
    <>
      {isOpen && (
        <div onClick={onClose} style={{
          display:'block', position:'fixed', inset:0,
          background:'rgba(0,0,0,0.3)', zIndex:99,
        }} className="d-md-none" />
      )}
      <div className={`sidebar${isOpen?' open':''}`}>
        <div style={{ fontSize:'0.7rem', fontWeight:700, letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--text-light)', padding:'0.5rem 0.75rem' }}>
          Main
        </div>
        {items.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end}
            style={({ isActive }) => ({
              ...base,
              background: isActive ? 'rgba(59,130,246,0.09)' : 'transparent',
              color: isActive ? 'var(--primary)' : (isDark ? '#94A3B8' : '#64748B'),
              fontWeight: isActive ? 700 : 500,
            })}>
            <i className={`bi ${item.icon}`} style={{ width:20, textAlign:'center', fontSize:'1rem' }} />
            <span>{item.label}</span>
            {item.badge && (
              <span style={{
                marginLeft:'auto', background:'var(--accent)',
                color:'#fff', borderRadius:99, fontSize:'0.68rem',
                fontWeight:700, padding:'1px 7px',
              }}>{item.badge}</span>
            )}
          </NavLink>
        ))}
        <div style={{ marginTop:'auto' }}>
          <div style={{ fontSize:'0.7rem', fontWeight:700, letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--text-light)', padding:'0.5rem 0.75rem', marginTop:'1rem' }}>
            System
          </div>
          {bottom.map(item => (
            <NavLink key={item.to} to={item.to}
              style={({ isActive }) => ({
                ...base,
                background: isActive ? 'rgba(59,130,246,0.09)' : 'transparent',
                color: isActive ? 'var(--primary)' : (isDark ? '#94A3B8' : '#64748B'),
                fontWeight: isActive ? 700 : 500,
              })}>
              <i className={`bi ${item.icon}`} style={{ width:20, textAlign:'center', fontSize:'1rem' }} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
