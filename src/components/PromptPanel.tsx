import React, { useState, useEffect } from 'react';
import { cx } from '../lib/cx';
import { ChevronRightIcon } from './Icons';

interface PromptPanelProps {
    slug: string;
    className?: string;
}

export const PromptPanel: React.FC<PromptPanelProps> = ({ slug, className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [content, setContent] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadPrompt = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(`/src/days/${slug}/prompt.md`);
                if (response.ok) {
                    const text = await response.text();
                    setContent(text);
                } else {
                    setError('Prompt not found');
                }
            } catch (err) {
                setError('Failed to load prompt');
            } finally {
                setLoading(false);
            }
        };

        if (isOpen) {
            loadPrompt();
        }
    }, [slug, isOpen]);

    // Don't render if there's no content and it's not open
    if (!isOpen && !content && !loading) {
        return null;
    }

    return (
        <div className={cx("card", className)}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-bg-root transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
                aria-expanded={isOpen}
            >
                <span className="font-medium text-text">Challenge Prompt</span>
                <ChevronRightIcon
                    className={cx(
                        "text-text-dim transition-transform duration-200",
                        isOpen && "rotate-90"
                    )}
                    size={16}
                />
            </button>

            {isOpen && (
                <div className="border-t border-stroke">
                    <div className="p-4">
                        {loading ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="animate-spin rounded-full h-6 w-6 border-2 border-brand border-t-transparent"></div>
                                <span className="ml-2 text-text-dim">Loading prompt...</span>
                            </div>
                        ) : error ? (
                            <div className="text-center py-8 text-text-dim">
                                <p>{error}</p>
                                <p className="text-xs mt-2">No prompt available for this challenge yet.</p>
                            </div>
                        ) : (
                            <div className="prose prose-invert max-w-none">
                                <div className="text-sm text-text-dim whitespace-pre-wrap">
                                    {content}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
