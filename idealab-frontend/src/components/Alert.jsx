import React, { useEffect } from 'react';

function Alert({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const config = {
    success: { icon: 'bi-check-circle-fill', color: '#14B8A6' },
    error:   { icon: 'bi-x-circle-fill',     color: '#EF4444' },
    info:    { icon: 'bi-info-circle-fill',   color: '#6366F1' },
  };

  const { icon, color } = config[type] || config.success;

  return (
    <div className={`custom-alert ${type}`}>
      <i className={`bi ${icon}`} style={{ color, fontSize: '1.1rem' }} />
      <span>{message}</span>
      <button
        onClick={onClose}
        className="btn-close ms-auto"
        style={{ fontSize: '0.7rem' }}
        aria-label="Close"
      />
    </div>
  );
}

export default Alert;
