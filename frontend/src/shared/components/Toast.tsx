import React from 'react';
import { Icon, IconName } from './Icon';
import './Toast.css';

export type ToastType = 'ok' | 'warn' | 'err' | 'info';

interface ToastProps {
  message: string | null;
  visible: boolean;
  type?: ToastType;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  visible,
  type = 'ok',
  onClose,
}) => {
  if (!message) return null;

  const getIcon = (): IconName => {
    switch (type) {
      case 'err':
        return 'x';
      case 'warn':
        return 'alert';
      case 'info':
        return 'activity';
      case 'ok':
      default:
        return 'check';
    }
  };

  const getTitle = (): string => {
    switch (type) {
      case 'err':
        return 'Atención / Error';
      case 'warn':
        return 'Advertencia del Sistema';
      case 'info':
        return 'Notificación Clínica';
      case 'ok':
      default:
        return 'Operación Exitosa';
    }
  };

  return (
    <div
      className={`toast toast-${type} ${visible ? 'show' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="toast-icon-wrap">
        <Icon name={getIcon()} size="sm" />
      </div>

      <div className="toast-content">
        <span className="toast-title">{getTitle()}</span>
        <span className="toast-message">{message}</span>
      </div>

      {onClose && (
        <button
          type="button"
          className="toast-close-btn"
          onClick={onClose}
          aria-label="Cerrar notificación"
          title="Cerrar"
        >
          <Icon name="x" size="xs" />
        </button>
      )}

      <div className="toast-progress-bar" />
    </div>
  );
};
