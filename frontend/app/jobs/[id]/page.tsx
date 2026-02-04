'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function JobDetails() {
    const params = useParams();
    const id = params?.id;

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 antialiased">
            {/* Top Navigation */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-6 md:px-10 py-3 sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <Link href="/dashboard" className="flex items-center gap-4 text-primary">
                        <div className="size-8">
                            <span className="material-symbols-outlined text-3xl">smart_toy</span>
                        </div>
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-text-main-light dark:text-text-main-dark">ResumeMatch AI</h2>
                    </Link>
                </div>
                <div className="flex flex-1 justify-end gap-8 items-center">
                    <nav className="hidden lg:flex items-center gap-9">
                        <Link className="text-text-sec-light dark:text-text-sec-dark text-sm font-medium hover:text-primary transition-colors" href="/dashboard">Dashboard</Link>
                        <Link className="text-text-sec-light dark:text-text-sec-dark text-sm font-medium hover:text-primary transition-colors" href="/applications">Applications</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-white dark:ring-surface-dark shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDRgqj8axw3Ej0gOsKW9cXUXhEls2JwSmtF9YCFJdEllhfaZxRbqDZqnlMezWZyz9qqDIQsgKGdFuLXNuJK_GTvyu9ToJbBgGxd7eM9sJVOhf6ioKN4liWKnyeR6ump1QbP8kuCVXFO0qWcfZaX7TBgiql-koaqueWypcEL95493NGfTUqx-8ED9FmKCK0IkSEjPwfitCdJAH-uhyXwrlJf0neA_79bhn3E2Imoe57nbEycdIPVHfIlxszVG89GHjbmZQxPgobhWbw")' }}></div>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex justify-center py-6 px-4 md:px-10 grow">
                <div className="flex flex-col lg:flex-row max-w-[1200px] w-full gap-6">
                    {/* Left Column: Job Description */}
                    <main className="flex-1 flex flex-col gap-0 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
                        {/* Job Header */}
                        <div className="p-6 md:p-8 border-b border-border-light dark:border-border-dark">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-text-main-light dark:text-text-main-dark tracking-tight text-[32px] font-black leading-tight pb-2">Senior Frontend Engineer</h1>
                                    <div className="flex flex-wrap items-center gap-3 text-text-sec-light dark:text-[#94a3b8] text-sm font-medium">
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[18px]">domain</span>
                                            TechCorp Inc.
                                        </span>
                                        <span className="size-1 rounded-full bg-border-light dark:bg-border-dark"></span>
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[18px]">location_on</span>
                                            Remote (SF Based)
                                        </span>
                                        <span className="size-1 rounded-full bg-border-light dark:bg-border-dark"></span>
                                        <span className="text-primary font-bold bg-primary/10 px-2 py-0.5 rounded text-xs">$140k - $180k</span>
                                    </div>
                                </div>
                                <button className="p-2 rounded-full hover:bg-background-light dark:hover:bg-background-dark text-text-sec-light transition-colors">
                                    <span className="material-symbols-outlined">share</span>
                                </button>
                            </div>
                        </div>

                        {/* Job Content */}
                        <div className="p-6 md:p-8 space-y-8">
                            <section>
                                <h3 className="text-text-main-light dark:text-text-main-dark text-lg font-bold mb-3">About the Role</h3>
                                <p className="text-text-sec-light dark:text-text-sec-dark text-base font-normal leading-relaxed">
                                    We are looking for an experienced Senior Frontend Engineer to join our core product team. You will be responsible for building high-quality, scalable web applications using React, TypeScript, and Tailwind CSS.
                                </p>
                            </section>
                            <section>
                                <h3 className="text-text-main-light dark:text-text-main-dark text-lg font-bold mb-3">Key Responsibilities</h3>
                                <ul className="list-disc pl-5 space-y-2 text-text-sec-light dark:text-text-sec-dark text-base leading-relaxed">
                                    <li>Architect and develop new features for our customer-facing dashboard.</li>
                                    <li>Optimize application performance for maximum speed and scalability.</li>
                                    <li>Collaborate with product management and design teams.</li>
                                </ul>
                            </section>
                            <section>
                                <h3 className="text-text-main-light dark:text-text-main-dark text-lg font-bold mb-3">Benefits</h3>
                                <div className="flex flex-wrap gap-3">
                                    <span className="bg-background-light dark:bg-background-dark text-text-sec-light dark:text-text-sec-dark px-3 py-1.5 rounded-lg text-sm font-medium">💰 Competitive Equity</span>
                                    <span className="bg-background-light dark:bg-background-dark text-text-sec-light dark:text-text-sec-dark px-3 py-1.5 rounded-lg text-sm font-medium">🏖️ Unlimited PTO</span>
                                </div>
                            </section>
                        </div>
                    </main>

                    {/* Right Column: AI Analysis & Actions */}
                    <aside className="w-full lg:w-[380px] flex flex-col gap-6 shrink-0">
                        {/* AI Analysis Card */}
                        <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark overflow-hidden">
                            <div className="relative h-48 w-full bg-blue-600 flex items-center justify-center text-white overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-700/80 to-transparent"></div>
                                <div className="relative flex flex-col items-center justify-center z-10">
                                    <div className="relative size-24 flex items-center justify-center">
                                        <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                                            <path className="text-white/30" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                                            <path className="text-white drop-shadow-lg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="85, 100" strokeWidth="3"></path>
                                        </svg>
                                        <span className="absolute text-3xl font-black">85%</span>
                                    </div>
                                    <p className="mt-2 font-bold tracking-widest text-xs opacity-90 uppercase">Match Score</p>
                                </div>
                            </div>
                            <div className="p-5">
                                <div className="mb-4">
                                    <h3 className="text-text-main-light dark:text-text-main-dark font-bold text-lg mb-1">AI Analysis</h3>
                                    <p className="text-text-sec-light dark:text-text-sec-dark text-sm">Your profile is a strong match. You have 8 out of 10 required skills.</p>
                                </div>
                                <div className="space-y-3 mb-6">
                                    <div className="flex flex-wrap gap-2">
                                        <span className="inline-flex items-center gap-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold border border-green-100 dark:border-green-900/30">
                                            <span className="material-symbols-outlined text-[14px]">check</span> React
                                        </span>
                                        <span className="inline-flex items-center gap-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold border border-green-100 dark:border-green-900/30">
                                            <span className="material-symbols-outlined text-[14px]">check</span> TypeScript
                                        </span>
                                    </div>
                                    <div className="bg-red-50 dark:bg-red-900/10 rounded-lg p-3 border border-red-100 dark:border-red-900/20">
                                        <p className="text-red-800 dark:text-red-300 text-xs font-bold mb-2 flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[16px]">warning</span> Missing Keywords
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            <span className="px-2 py-1 bg-white dark:bg-surface-dark text-text-sec-light dark:text-text-sec-dark rounded text-xs font-medium border border-border-light dark:border-border-dark">GraphQL</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold h-12 transition-all shadow-md shadow-blue-500/20">
                                        <span className="material-symbols-outlined text-[20px]">auto_awesome</span> Auto-Apply
                                    </button>
                                    <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-main-light dark:text-text-main-dark font-medium h-10 hover:bg-background-light dark:hover:bg-background-dark transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">bookmark_border</span> Save for Later
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
