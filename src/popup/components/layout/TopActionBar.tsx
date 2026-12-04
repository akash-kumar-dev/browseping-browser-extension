import React, { useEffect, useRef, useState } from 'react';
import { FiBell, FiRefreshCw } from 'react-icons/fi';

interface TopActionBarProps {
  onRefresh?: () => void;
  onNotifications?: () => void;
  notificationCount?: number;
}

const TopActionBar: React.FC<TopActionBarProps> = ({ 
  onRefresh, 
  onNotifications, 
  notificationCount = 0 
}) => {
  const [spinning, setSpinning] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleRefresh = () => {
    setSpinning(true);
    onRefresh?.();
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSpinning(false), 800);
  };

  return (
    <div className="flex items-center justify-between">
      {/* App Logo/Title */}
      <div className="flex items-center space-x-2">
        <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md ring-2 ring-blue-100">
          <span className="text-white text-sm font-bold">BP</span>
        </div>
        <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">BrowsePing</span>
      </div>

      {/* Action Icons */}
      <div className="flex items-center space-x-1">
        <button
          onClick={onNotifications}
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 active:scale-95 rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 relative"
          title="Notifications"
          aria-label="Notifications"
        >
          <FiBell size={20} />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-semibold ring-2 ring-white">
              {notificationCount > 99 ? '99+' : notificationCount}
            </span>
          )}
        </button>
        
        <button
          onClick={handleRefresh}
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 active:scale-95 rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          title="Refresh"
          aria-label="Refresh"
        >
          <FiRefreshCw size={20} className={spinning ? 'motion-safe:animate-spin' : ''} />
        </button>
      </div>
    </div>
  );
};

export default TopActionBar;