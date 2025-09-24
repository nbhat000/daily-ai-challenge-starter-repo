import React from 'react';
import { cx } from '../lib/cx';
import { Day } from '../data/days';

interface PageHeaderProps {
    day: Day;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ day }) => {
    return (
        <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-text">
                    Day {day.id}: {day.title || 'Locked'}
                </h1>
                {day.difficulty && (
                    <span className={cx(
                        "px-2 py-1 text-xs font-medium rounded-full",
                        day.difficulty === 'Beginner' && "bg-success/20 text-success",
                        day.difficulty === 'Intermediate' && "bg-warning/20 text-warning",
                        day.difficulty === 'Advanced' && "bg-brand/20 text-brand"
                    )}>
                        {day.difficulty}
                    </span>
                )}
            </div>
            {day.description && (
                <p className="text-text-dim">
                    {day.description}
                </p>
            )}
        </div>
    );
};
