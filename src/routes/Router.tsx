import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from '../pages/Home';
import { Locked } from '../pages/Locked';
import { days } from '../data/days';

// Dynamic imports for day pages
const DayPages = days.reduce((acc, day) => {
    acc[day.slug] = React.lazy(() => import(`../days/${day.slug}`));
    return acc;
}, {} as Record<string, React.LazyExoticComponent<React.ComponentType<any>>>);

export const Router: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                {days.map((day) => {
                    const DayComponent = DayPages[day.slug];
                    return (
                        <Route
                            key={day.slug}
                            path={`/day/${day.slug}`}
                            element={
                                <React.Suspense fallback={<div className="flex items-center justify-center min-h-screen">
                                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-brand border-t-transparent"></div>
                                </div>}>
                                    {day.unlocked ? (
                                        <DayComponent />
                                    ) : (
                                        <Locked day={day} />
                                    )}
                                </React.Suspense>
                            }
                        />
                    );
                })}
            </Routes>
        </BrowserRouter>
    );
};
