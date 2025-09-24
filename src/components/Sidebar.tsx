import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../lib/cx';
import { InfoIcon } from './Icons';
import { SidebarItem } from './SidebarItem';
import { ProgressBar } from './ProgressBar';
import { Modal } from './Modal';
import { days, getProgress } from '../data/days';

export const Sidebar: React.FC = () => {
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const progress = getProgress();

    return (
        <>
            <aside className="hidden lg:flex lg:flex-col lg:w-80 lg:h-screen lg:border-r lg:border-stroke lg:bg-bg-elev lg:shadow-sm">
                {/* Header - Fixed */}
                <div className="flex-shrink-0 p-6 border-b border-stroke space-y-3">
                    <Link to="/" className="text-xl font-bold text-gradient block">
                        Daily AI Challenge
                    </Link>
                    <Link
                        to="/dashboard"
                        className="text-sm text-text-dim hover:text-text transition-colors"
                    >
                        Dashboard
                    </Link>
                </div>

                {/* Navigation - Scrollable */}
                <nav className="flex-1 overflow-y-auto py-4">
                    <div className="space-y-1">
                        {days.map((day) => (
                            <SidebarItem key={day.id} day={day} />
                        ))}
                    </div>
                </nav>

                {/* Footer - Fixed */}
                <div className="flex-shrink-0 p-6 border-t border-stroke space-y-4">
                    <ProgressBar unlocked={progress.unlocked} total={progress.total} />
                    <button
                        onClick={() => setIsAboutOpen(true)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-dim hover:text-text hover:bg-stroke rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                    >
                        <InfoIcon className="text-text-dim" size={16} />
                        About
                    </button>
                </div>
            </aside>

            {/* About Modal */}
            <Modal
                isOpen={isAboutOpen}
                onClose={() => setIsAboutOpen(false)}
                title="About Daily AI Challenge"
            >
                <div className="space-y-4 text-sm text-text-dim">
                    <p>
                        A 30-day journey through AI-powered mini-projects. Each day unlocks
                        a new challenge to build your skills.
                    </p>
                    <div className="space-y-2">
                        <h3 className="font-medium text-text">How it works:</h3>
                        <ul className="space-y-1 list-disc list-inside">
                            <li>Days unlock by editing code</li>
                            <li>Each day has a unique AI project</li>
                            <li>Build within the Project Canvas</li>
                            <li>Read prompts in the collapsible panel</li>
                        </ul>
                    </div>
                    <div className="pt-4 border-t border-stroke">
                        <p className="text-xs">
                            Built with <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-2">React</a> and <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:text-brand-2">TailwindCSS</a>
                        </p>
                    </div>
                </div>
            </Modal>
        </>
    );
};
