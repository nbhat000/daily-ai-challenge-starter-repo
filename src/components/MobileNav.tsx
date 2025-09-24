import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../lib/cx';
import { MenuIcon, CloseIcon, InfoIcon } from './Icons';
import { SidebarItem } from './SidebarItem';
import { ProgressBar } from './ProgressBar';
import { Modal } from './Modal';
import { days, getProgress } from '../data/days';

interface MobileNavProps {
    currentPath: string;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentPath }) => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const progress = getProgress();

    return (
        <>
            {/* Mobile Header */}
            <div className="lg:hidden flex items-center justify-between p-4 border-b border-stroke bg-bg-elev">
                <Link to="/" className="text-lg font-bold text-gradient">
                    Daily AI Challenge
                </Link>
                <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="p-2 hover:bg-stroke rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                    aria-label="Open navigation menu"
                    aria-expanded={isDrawerOpen}
                >
                    <MenuIcon className="text-text" size={20} />
                </button>
            </div>

            {/* Mobile Drawer */}
            {isDrawerOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsDrawerOpen(false)}
                        aria-hidden="true"
                    />

                    {/* Drawer */}
                    <div className="relative w-80 max-w-[85vw] bg-bg-elev border-r border-stroke shadow-xl">
                        {/* Drawer Header */}
                        <div className="flex items-center justify-between p-4 border-b border-stroke">
                            <h2 className="text-lg font-bold text-gradient">
                                Daily AI Challenge
                            </h2>
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="p-1 hover:bg-stroke rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                                aria-label="Close navigation menu"
                            >
                                <CloseIcon className="text-text-dim" size={20} />
                            </button>
                        </div>

                        {/* Navigation */}
                        <div className="flex-1 overflow-y-auto py-4">
                            <nav className="space-y-1">
                                {days.map((day) => (
                                    <SidebarItem key={day.id} day={day} />
                                ))}
                            </nav>
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-stroke space-y-4">
                            <ProgressBar unlocked={progress.unlocked} total={progress.total} />
                            <button
                                onClick={() => {
                                    setIsDrawerOpen(false);
                                    setIsAboutOpen(true);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-text-dim hover:text-text hover:bg-stroke rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                            >
                                <InfoIcon className="text-text-dim" size={16} />
                                About
                            </button>
                        </div>
                    </div>
                </div>
            )}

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

