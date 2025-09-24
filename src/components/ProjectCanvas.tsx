import React from 'react';
import { cx } from '../lib/cx';

interface ProjectCanvasProps {
    children: React.ReactNode;
    className?: string;
}

export const ProjectCanvas: React.FC<ProjectCanvasProps> = ({
    children,
    className
}) => {
    return (
        <div className={cx("card p-6 mb-6", className)}>
            <div className="space-y-6">
                {children}
            </div>
        </div>
    );
};

interface CanvasSectionProps {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export const CanvasSection: React.FC<CanvasSectionProps> = ({
    title,
    children,
    className
}) => {
    return (
        <div className={cx("space-y-4", className)}>
            <h3 className="text-lg font-semibold text-text border-b border-stroke pb-2">
                {title}
            </h3>
            <div className="space-y-4">
                {children}
            </div>
        </div>
    );
};

interface InputSectionProps {
    children: React.ReactNode;
    className?: string;
}

export const InputSection: React.FC<InputSectionProps> = ({
    children,
    className
}) => {
    return (
        <div className={cx("space-y-4", className)}>
            <h4 className="text-sm font-medium text-text-dim uppercase tracking-wide">
                Inputs / Controls
            </h4>
            <div className="space-y-3">
                {children}
            </div>
        </div>
    );
};

interface OutputSectionProps {
    children: React.ReactNode;
    className?: string;
}

export const OutputSection: React.FC<OutputSectionProps> = ({
    children,
    className
}) => {
    return (
        <div className={cx("space-y-4", className)}>
            <h4 className="text-sm font-medium text-text-dim uppercase tracking-wide">
                Output / Preview
            </h4>
            <div className="min-h-[200px] p-4 bg-bg-root border border-stroke rounded-lg">
                {children}
            </div>
        </div>
    );
};
