import React from 'react';
import { PageHeader } from '../../components/PageHeader';
import { PromptPanel } from '../../components/PromptPanel';
import { days } from '../../data/days';

const Day18: React.FC = () => {
  const day = days.find(d => d.slug === 'day-18')!;

  return (
    <div className="space-y-6">
      <PageHeader day={day} />
      
      <div className="card p-8 text-center space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text">
            🚧 Challenge Locked
          </h2>
          <p className="text-text-dim max-w-md mx-auto">
            This challenge is not yet available. Challenges unlock by editing 
            the codebase, not through localStorage or URL parameters.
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
      </div>
      
      <PromptPanel slug="day-18" />
    </div>
  );
};

export default Day18;
