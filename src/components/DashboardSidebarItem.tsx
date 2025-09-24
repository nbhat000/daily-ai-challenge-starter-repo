import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cx } from '../lib/cx';
import { DashboardIcon } from './Icons';

export const DashboardSidebarItem: React.FC = () => {
    const location = useLocation();
    const isCurrentRoute = location.pathname === '/dashboard';

    return (
        <Link
            to="/dashboard"
            className={cx(
                "group flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-200",
                "hover:bg-bg-elev focus:bg-bg-elev focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset",
                isCurrentRoute && "bg-bg-elev border-l-2 border-brand"
            )}
            aria-current={isCurrentRoute ? "page" : undefined}
        >
            {/* Icon */}
            <div className="flex-shrink-0">
                <DashboardIcon
                    className={cx(
                        "text-text-dim group-hover:text-text transition-colors",
                        isCurrentRoute && "text-brand"
                    )}
                    size={16}
                />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className={cx(
                    "font-medium truncate",
                    isCurrentRoute ? "text-text" : "text-text-dim group-hover:text-text"
                )}>
                    Dashboard
                </div>
            </div>
        </Link>
    );
};
