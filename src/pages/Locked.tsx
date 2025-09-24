import React from 'react';
import { cx } from '../lib/cx';
import { LockIcon } from '../components/Icons';
import { Day } from '../data/days';

interface LockedProps {
    day: Day;
}

export const Locked: React.FC<LockedProps> = ({ day }) => {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="max-w-2xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-stroke rounded-full flex items-center justify-center mx-auto">
                        <LockIcon className="text-text-dim" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold text-text">
                        Day {day.id}: Locked
                    </h1>
                    <p className="text-text-dim">
                        This challenge unlocks soon. Check back later!
                    </p>
                </div>

                {/* Locked Card */}
                <div className="card p-8 text-center space-y-6">
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-text">
                            🚧 Challenge Locked
                        </h2>
                        <p className="text-text-dim max-w-md mx-auto">
                            This challenge is not yet available. Check back later!
                        </p>
                    </div>

                    <div className="space-y-4">
                        <button
                            disabled
                            className="btn-primary opacity-50 cursor-not-allowed"
                        >
                            Open Challenge
                        </button>
                        <p className="text-xs text-text-dim">
                            This button will be enabled when the challenge unlocks
                        </p>
                    </div>

                    {/* Info Box */}
                    <div className="bg-bg-root border border-stroke rounded-lg p-4 text-left">
                        <h3 className="font-medium text-text mb-2">How Unlocking Works:</h3>
                        <ul className="text-sm text-text-dim space-y-1 list-disc list-inside">
                            <li>Challenges unlock by editing the codebase using the provided prompt each day</li>
                            <li>Replace the placeholder component with a real implementation</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
