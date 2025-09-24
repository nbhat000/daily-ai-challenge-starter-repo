import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cx } from '../lib/cx';
import { LockIcon, ChevronRightIcon } from './Icons';
import { Tooltip } from './Tooltip';
import { Day } from '../data/days';

interface SidebarItemProps {
    day: Day;
    isActive?: boolean;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({ day, isActive }) => {
    const location = useLocation();
    const isCurrentRoute = location.pathname === `/day/${day.slug}`;

    const linkContent = (
        <Link
            to={`/day/${day.slug}`}
            className={cx(
                "group flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-200",
                "hover:bg-bg-elev focus:bg-bg-elev focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset",
                isCurrentRoute && "bg-bg-elev border-l-2 border-brand",
                !day.unlocked && "opacity-60 cursor-not-allowed"
            )}
            aria-current={isCurrentRoute ? "page" : undefined}
        >
            {/* Day Badge */}
            <div className={cx(
                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold",
                day.unlocked ? "bg-brand text-white" : "bg-stroke text-text-dim"
            )}>
                {day.id.toString().padStart(2, '0')}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className={cx(
                    "font-medium truncate",
                    day.unlocked ? "text-text" : "text-text-dim"
                )}>
                    Day {day.id}
                </div>
                {day.unlocked && day.title && (
                    <div className="text-xs text-text-dim truncate">
                        {day.title}
                    </div>
                )}
            </div>

            {/* Lock Icon or Chevron */}
            <div className="flex-shrink-0">
                {!day.unlocked ? (
                    <LockIcon className="text-text-dim" size={14} />
                ) : (
                    <ChevronRightIcon
                        className={cx(
                            "text-text-dim group-hover:text-text transition-colors",
                            isCurrentRoute && "text-brand"
                        )}
                        size={14}
                    />
                )}
            </div>
        </Link>
    );

    // Only show tooltip for locked items
    if (!day.unlocked) {
        return (
            <Tooltip content={`Challenge locked till Day ${day.id}`}>
                {linkContent}
            </Tooltip>
        );
    }

    return linkContent;
};
