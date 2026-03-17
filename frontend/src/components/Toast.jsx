import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import '../styles/toast.css';

const Toast = ({ type = 'info', message, onClose, duration = 5000 }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-gradient-to-r from-emerald-50 to-emerald-100',
          border: 'border-emerald-200',
          text: 'text-emerald-900',
          icon: 'text-emerald-600',
          iconBg: 'bg-emerald-100'
        };
      case 'error':
        return {
          bg: 'bg-gradient-to-r from-rose-50 to-rose-100',
          border: 'border-rose-200',
          text: 'text-rose-900',
          icon: 'text-rose-600',
          iconBg: 'bg-rose-100'
        };
      case 'warning':
        return {
          bg: 'bg-gradient-to-r from-amber-50 to-amber-100',
          border: 'border-amber-200',
          text: 'text-amber-900',
          icon: 'text-amber-600',
          iconBg: 'bg-amber-100'
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-blue-50 to-indigo-100',
          border: 'border-blue-200',
          text: 'text-blue-900',
          icon: 'text-blue-600',
          iconBg: 'bg-blue-100'
        };
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <XCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const styles = getToastStyles();

  return (
    <div className="animate-slide-in-right">
      <div className={`max-w-sm w-full ${styles.bg} ${styles.border} border rounded-2xl shadow-lg backdrop-blur-sm p-4 relative overflow-hidden`}>
        {/* Barre de progression */}
        {duration > 0 && (
          <div className="absolute bottom-0 left-0 h-1 bg-current opacity-20 animate-shrink" 
               style={{ animationDuration: `${duration}ms` }}></div>
        )}
        
        <div className="flex items-start gap-3">
          {/* Icône */}
          <div className={`flex-shrink-0 w-10 h-10 ${styles.iconBg} ${styles.icon} rounded-xl flex items-center justify-center`}>
            {getIcon()}
          </div>
          
          {/* Message */}
          <div className={`flex-1 ${styles.text} font-medium text-sm leading-relaxed`}>
            {message}
          </div>
          
          {/* Bouton fermer */}
          <button
            onClick={onClose}
            className={`flex-shrink-0 ${styles.icon} hover:opacity-70 transition-opacity p-1 rounded-lg`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;
