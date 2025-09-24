import React from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../lib/cx';
import { ProgressBar } from '../components/ProgressBar';
import { days, getProgress } from '../data/days';

export const Dashboard: React.FC = () => {
    const progress = getProgress();

    return (
        <div className="min-h-screen space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-text">Dashboard</h1>
                <Link
                    to="/"
                    className="btn-secondary"
                >
                    Back to Home
                </Link>
            </div>

            {/* Progress Overview */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="card p-6">
                    <h2 className="text-lg font-semibold text-text mb-4">Overall Progress</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-text-dim">Challenges Completed</span>
                            <span className="text-2xl font-bold text-brand">{progress.unlocked}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-text-dim">Total Challenges</span>
                            <span className="text-2xl font-bold text-text">{progress.total}</span>
                        </div>
                        <ProgressBar unlocked={progress.unlocked} total={progress.total} />
                    </div>
                </div>

                <div className="card p-6">
                    <h2 className="text-lg font-semibold text-text mb-4">Difficulty Breakdown</h2>
                    <div className="space-y-3">
                        {['Beginner', 'Intermediate', 'Advanced'].map((difficulty) => {
                            const count = days.filter(d => d.difficulty === difficulty && d.unlocked).length;
                            const total = days.filter(d => d.difficulty === difficulty).length;
                            return (
                                <div key={difficulty} className="flex items-center justify-between">
                                    <span className={cx(
                                        "text-sm font-medium",
                                        difficulty === 'Beginner' && "text-success",
                                        difficulty === 'Intermediate' && "text-warning",
                                        difficulty === 'Advanced' && "text-brand"
                                    )}>
                                        {difficulty}
                                    </span>
                                    <span className="text-text-dim">{count}/{total}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* How it Works */}
            <div className="card p-6">
                <h2 className="text-lg font-semibold text-text mb-4">How This Works</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm">
                            1
                        </div>
                        <h3 className="font-medium text-text">Unlock Daily</h3>
                        <p className="text-sm text-text-dim">
                            Each day unlocks by editing code using the prompt from the email.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm">
                            2
                        </div>
                        <h3 className="font-medium text-text">Build Projects</h3>
                        <p className="text-sm text-text-dim">
                            Work within the Project Canvas to build AI-powered mini-apps.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm">
                            3
                        </div>
                        <h3 className="font-medium text-text">Read Prompts</h3>
                        <p className="text-sm text-text-dim">
                            Check the collapsible PromptPanel for detailed instructions.
                        </p>
                    </div>
                </div>
            </div>

            {/* All Challenges Grid */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-text">All Challenges</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {days.map((day) => (
                        <Link
                            key={day.id}
                            to={`/day/${day.slug}`}
                            className={cx(
                                "card p-4 hover:bg-bg-root transition-colors focus:outline-none focus:ring-2 focus:ring-brand",
                                !day.unlocked && "opacity-60"
                            )}
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className={cx(
                                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold",
                                    day.unlocked ? "bg-brand text-white" : "bg-stroke text-text-dim"
                                )}>
                                    {day.id.toString().padStart(2, '0')}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-medium text-text">
                                        Day {day.id}
                                    </h3>
                                    {day.unlocked && day.title && (
                                        <p className="text-sm text-text-dim">
                                            {day.title}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {day.difficulty && (
                                <span className={cx(
                                    "inline-block px-2 py-1 text-xs font-medium rounded-full",
                                    day.difficulty === 'Beginner' && "bg-success/20 text-success",
                                    day.difficulty === 'Intermediate' && "bg-warning/20 text-warning",
                                    day.difficulty === 'Advanced' && "bg-brand/20 text-brand"
                                )}>
                                    {day.difficulty}
                                </span>
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};