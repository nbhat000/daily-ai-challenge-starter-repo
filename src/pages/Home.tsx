import React from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../lib/cx';
import { ProgressBar } from '../components/ProgressBar';
import { days, getProgress } from '../data/days';

export const Home: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-6 pt-8">
                <h1 className="text-5xl font-bold text-gradient">
                    Daily AI Challenge
                </h1>
                <p className="text-xl text-text-dim max-w-3xl mx-auto leading-relaxed">
                    A 30-day journey through AI-powered mini-projects. Build your skills
                    one challenge at a time with modern React and cutting-edge AI tools.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link to="/dashboard" className="btn-primary">
                        View Dashboard
                    </Link>
                    <Link to="/day/day-01" className="btn-secondary">
                        Start Day 1
                    </Link>
                </div>
            </div>

            {/* Quick Overview */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="card p-6 text-center">
                    <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                        30
                    </div>
                    <h3 className="font-semibold text-text mb-2">Daily Challenges</h3>
                    <p className="text-sm text-text-dim">
                        Progressive difficulty from beginner to advanced AI projects
                    </p>
                </div>

                <div className="card p-6 text-center">
                    <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                        ⚡
                    </div>
                    <h3 className="font-semibold text-text mb-2">Code-Based Unlocking</h3>
                    <p className="text-sm text-text-dim">
                        Unlock challenges by editing code, not localStorage tricks
                    </p>
                </div>

                <div className="card p-6 text-center">
                    <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                        🚀
                    </div>
                    <h3 className="font-semibold text-text mb-2">Deploy & Share</h3>
                    <p className="text-sm text-text-dim">
                        Built for Cloudflare Pages with easy deployment
                    </p>
                </div>
            </div>

            {/* Getting Started */}
            <div className="card p-8">
                <h2 className="text-2xl font-bold text-text mb-6">Getting Started</h2>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-1">
                            1
                        </div>
                        <div>
                            <h3 className="font-medium text-text mb-1">Start with Day 1</h3>
                            <p className="text-text-dim">
                                Day 1 is already unlocked! Click "Start Day 1" above or navigate to it from the sidebar.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-1">
                            2
                        </div>
                        <div>
                            <h3 className="font-medium text-text mb-1">Unlock More Days</h3>
                            <p className="text-text-dim">
                                Edit <code className="bg-stroke px-1 rounded text-xs">src/data/days.ts</code> to unlock additional challenges by setting <code className="bg-stroke px-1 rounded text-xs">unlocked: true</code>.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-1">
                            3
                        </div>
                        <div>
                            <h3 className="font-medium text-text mb-1">Build & Deploy</h3>
                            <p className="text-text-dim">
                                Use the Project Canvas to build your AI-powered mini-apps, then deploy to Cloudflare Pages.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
