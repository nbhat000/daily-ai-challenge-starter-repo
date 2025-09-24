import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Locked } from './pages/Locked';
import { days } from './data/days';

// Dynamic imports for day pages
const DayPages = days.reduce((acc, day) => {
    acc[day.slug] = React.lazy(() => import(`./days/${day.slug}/index.tsx`));
    return acc;
}, {} as Record<string, React.LazyExoticComponent<React.ComponentType<any>>>);

const AppContent: React.FC = () => {
    const location = useLocation();

    return (
        <div className="h-screen bg-bg-root flex overflow-hidden">
            {/* Desktop Sidebar */}
            <Sidebar />

            {/* Mobile Navigation */}
            <MobileNav currentPath={location.pathname} />

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto p-6">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/dashboard" element={<Dashboard />} />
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
                </div>
            </main>
        </div>
    );
};

export const App: React.FC = () => {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
};
