import React, { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { ProjectCanvas, InputSection, OutputSection } from '../../components/ProjectCanvas';
import { PromptPanel } from '../../components/PromptPanel';
import { cx } from '../../lib/cx';
import { days } from '../../data/days';
// import { generateWithRole } from '../../lib/api'; // Uncomment when ready to use OpenAI

const Day01: React.FC = () => {
    const day = days.find(d => d.slug === 'day-01')!;
    const [notes, setNotes] = useState('');
    const [tone, setTone] = useState('friendly');
    const [output, setOutput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        setIsLoading(true);

        try {
            // TODO: Replace with real OpenAI integration
            // const response = await generateWithRole(
            //     `Please provide ${tone} coaching advice for these habits and goals: ${notes}`,
            //     'You are a helpful habit coach who provides personalized advice.',
            //     { temperature: tone === 'funny' ? 0.8 : 0.7 }
            // );
            // setOutput(response);

            // Simulate AI generation for demo
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay

            const responses = {
                friendly: "Hey there! I noticed you're working on building better habits. That's awesome! Here's what I think could help you succeed...",
                formal: "Based on your notes, I recommend implementing a structured approach to habit formation. Consider the following strategies...",
                funny: "Well, well, well... another human trying to be productive! 😄 Here's my totally serious (not at all sarcastic) advice..."
            };

            setOutput(responses[tone as keyof typeof responses] || responses.friendly);
        } catch (error) {
            console.error('Error generating advice:', error);
            setOutput('Sorry, there was an error generating advice. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <PageHeader day={day} />

            <ProjectCanvas>
                <div className="grid md:grid-cols-2 gap-6">
                    <InputSection>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Notes
                                </label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Tell me about your habits, goals, or challenges..."
                                    className="input w-full h-32 resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-text mb-2">
                                    Tone
                                </label>
                                <select
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                    className="input w-full"
                                >
                                    <option value="friendly">Friendly</option>
                                    <option value="formal">Formal</option>
                                    <option value="funny">Funny</option>
                                </select>
                            </div>

                            <button
                                onClick={handleGenerate}
                                disabled={isLoading || !notes.trim()}
                                className={cx(
                                    "btn-primary w-full",
                                    (isLoading || !notes.trim()) && "opacity-50 cursor-not-allowed"
                                )}
                            >
                                {isLoading ? 'Generating...' : 'Generate Coaching Advice'}
                            </button>
                        </div>
                    </InputSection>

                    <OutputSection>
                        {output ? (
                            <div className="space-y-4">
                                <div className="p-4 bg-bg-elev border border-stroke rounded-lg">
                                    <p className="text-text whitespace-pre-wrap">{output}</p>
                                </div>
                                <div className="text-xs text-text-dim">
                                    💡 This is a demo output. To enable real AI integration, uncomment the OpenAI code in this component and set up your API key.
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full text-text-dim">
                                <p>Click "Generate" to see AI coaching advice</p>
                            </div>
                        )}
                    </OutputSection>
                </div>
            </ProjectCanvas>

            <PromptPanel slug="day-01" />
        </div>
    );
};

export default Day01;
