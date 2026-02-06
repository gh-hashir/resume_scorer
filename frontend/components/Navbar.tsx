import Link from 'next/link';
import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 flex w-full flex-col border-b border-border-light dark:border-border-dark bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-sm">
            <div className="flex items-center justify-between px-6 py-3 lg:px-10 xl:px-40">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2 text-primary">
                        {/* Mocking the icon for now */}
                        <span className="text-3xl">🚀</span>
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-text-main-light dark:text-text-main-dark">Smart Resume</h2>
                    </Link>
                </div>
                <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                    <div className="flex items-center gap-6 lg:gap-9">
                        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/#how-it-works">How it works</Link>
                        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/#pricing">Pricing</Link>
                        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/#success-stories">Success Stories</Link>
                        <Link className="text-sm font-medium hover:text-primary transition-colors" href="/#contact">Contact</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Link href="/signup" className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-primary hover:bg-blue-600 text-white text-sm font-bold transition-colors">
                            <span className="truncate">Get Started</span>
                        </Link>
                    </div>
                </div>
                {/* Mobile Menu Icon */}
                <button className="md:hidden text-text-main-light dark:text-text-main-dark">
                    <span className="text-2xl">☰</span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
