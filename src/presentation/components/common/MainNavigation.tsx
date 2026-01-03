import React from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

export const MainNavigation: React.FC = () => {
    // Standard Link Style
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        clsx(
            "px-3 py-2 rounded-md text-sm font-medium transition-colors",
            isActive
                ? "bg-gray-100 text-blue-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
        );

    // Primary Button Style (New Game)
    const buttonClass = ({ isActive }: { isActive: boolean }) =>
        clsx(
            "ml-4 px-4 py-2 rounded-md text-sm font-bold text-white shadow-sm transition-all transform",
            isActive
                ? "bg-blue-800 ring-2 ring-offset-2 ring-blue-500"
                : "bg-blue-600 hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5"
        );

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Left Side: Logo */}
                    <div className="flex items-center">
                        <NavLink to="/" className="flex items-center gap-2 group">
                            <span className="text-2xl group-hover:scale-110 transition-transform">🏒</span>
                            <span className="text-xl font-bold text-gray-900 tracking-tight">
                                Hockey<span className="text-blue-600">Stats</span>
                            </span>
                        </NavLink>
                    </div>

                    {/* Right Side: Links */}
                    <div className="flex items-center space-x-2">
                        <NavLink to="/" className={linkClass} end>
                            Dashboard
                        </NavLink>

                        {/* Divider */}
                        <div className="h-6 w-px bg-gray-300 mx-2" />

                        <NavLink to="/admin/seed" className={linkClass}>
                            Database
                        </NavLink>

                        {/* CTA Button */}
                        <NavLink to="/game/new" className={buttonClass}>
                            + New Game
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
};