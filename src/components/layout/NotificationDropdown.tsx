import React from 'react';
import { Bell, CheckCheck, AlertTriangle, Info, CloudRain, ShieldAlert } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';
import { useLanguage } from '../../context/LanguageContext';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { t } = useLanguage();

  if (!isOpen) return null;

  const getIcon = (type: string, priority: string) => {
    if (priority === 'Critical') return <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />;
    if (type === 'weather') return <CloudRain className="w-5 h-5 text-blue-500 shrink-0" />;
    if (priority === 'Warning') return <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
    return <Info className="w-5 h-5 text-emerald-500 shrink-0" />;
  };

  return (
    <div className="absolute right-0 mt-2 w-84 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Bell className="w-4 h-4 text-emerald-700" />
          <h4 className="font-bold text-gray-900 text-sm">{t('notifications_title')}</h4>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold flex items-center space-x-1"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>{t('mark_all_read')}</span>
          </button>
        )}
      </div>

      <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-100">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            {t('no_notifications')}
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                markAsRead(notif.id);
                if (notif.actionUrl) {
                  onNavigate(notif.actionUrl);
                  onClose();
                }
              }}
              className={`p-3.5 hover:bg-emerald-50/60 cursor-pointer transition flex items-start space-x-3 ${
                !notif.read ? 'bg-emerald-50/30' : 'bg-white'
              }`}
            >
              {getIcon(notif.type, notif.priority)}

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h5 className={`text-xs font-bold truncate ${!notif.read ? 'text-gray-900' : 'text-gray-700'}`}>
                    {notif.title}
                  </h5>
                  <span className="text-[10px] text-gray-400 shrink-0 ml-1">
                    {notif.timestamp}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                  {notif.message}
                </p>
                {notif.actionLabel && (
                  <span className="inline-block mt-1.5 text-[11px] font-semibold text-emerald-700 hover:underline">
                    {notif.actionLabel} →
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
