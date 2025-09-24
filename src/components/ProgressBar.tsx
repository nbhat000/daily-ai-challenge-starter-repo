import React from 'react';
import { cx } from '../lib/cx';

interface ProgressBarProps {
    unlocked: number;
    total: number;
    className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    unlocked,
    total,
    className
}) => {
    const percentage = (unlocked / total) * 100;

    return (
        <div className={cx("space-y-2", className)}>
            <div className="flex justify-between text-xs text-text-dim">
                <span>Progress</span>
                <span>{unlocked}/{total}</span>
            </div>
            <div className="w-full bg-stroke rounded-full h-2">
                <div
                    className="bg-gradient-to-r from-brand to-brand-2 h-2 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};
