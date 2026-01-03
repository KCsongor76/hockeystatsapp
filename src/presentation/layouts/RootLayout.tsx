import React from 'react';
import { Outlet } from 'react-router-dom';
import { MainNavigation } from '@presentation/components/common/MainNavigation';

export const RootLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <MainNavigation />
            <main className="max-w-7xl mx-auto px-4">
                {/* The 'Outlet' renders the current page based on the URL */}
                <Outlet />
            </main>
        </div>
    );
};