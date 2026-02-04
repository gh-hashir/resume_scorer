'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function OnboardingCareer() {
    const router = useRouter();
    const [role, setRole] = useState('');
    const [level, setLevel] = useState('');
    const [locations, setLocations] = useState<string[]>(['Remote']);

    const toggleLocation = (loc: string) => {
        if (locations.includes(loc)) {
            setLocations(locations.filter(l => l !== loc));
        } else {
            setLocations([...locations, loc]);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 antialiased">
            {/* Top Navigation */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-6 md:px-10 py-3 bg-surface-light dark:bg-surface-dark">
                <div className="flex items-center gap-4 text-primary font-bold">
                    <div className="size-10 flex items-center justify-center rounded-lg bg-primary/10">
                        <span className="material-symbols-outlined text-2xl">smart_toy</span>
                    </div>
                    <h2 className="text-lg">JobMatch AI</h2>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-white dark:ring-surface-dark shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCWMNeZcUMdG39tb17xhR0ssCh-Sl45u6WWR_yzeFWxFN9sxDV5FSOyeC8sxJur6GHI3UJkI8z-yAEE8pR0lSRcCW9NtXp7KUL2dlrskaEgh4ZCRvKETmd4ad_s9fL9nE0e0YvfmRok_E3IZaxkvdHucTrZCr3wvVAN9cP8sxXiNzBoP4MF8cpzz6du4ueBSLDM4Uk8w6aFU0Zd4p1Ja7lQqVDrkCQq-Aoda--rgeOkWLSY64_Bx6-gEQix7tNYHCgNn2aJoWAZto")' }}></div>
                </div>
            </header>

            <div className="flex-1 flex flex-col justify-center py-10 px-4">
                <div className="w-full max-w-[720px] mx-auto flex flex-col gap-8">
                    {/* Progress Bar */}
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-6 justify-between items-center">
                            <p className="text-sm font-bold uppercase tracking-wider text-primary">Step 2 of 3</p>
                            <span className="text-text-sec-light dark:text-text-sec-dark text-sm font-medium">Career Setup - 66%</span>
                        </div>
                        <div className="rounded-full bg-border-light dark:bg-border-dark h-2 w-full overflow-hidden">
                            <div className="h-full rounded-full bg-primary transition-all duration-500 ease-out" style={{ width: '66%' }}></div>
                        </div>
                    </div>

                    {/* Page Heading */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight">Let's set up your career profile</h1>
                        <p className="text-text-sec-light dark:text-text-sec-dark text-base">We'll use this information to match you with the most relevant job opportunities automatically.</p>
                    </div>

                    {/* Form Section */}
                    <div className="flex flex-col gap-6 bg-surface-light dark:bg-surface-dark p-6 md:p-8 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                        {/* Job Role Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-base font-bold">Target Job Role</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-sec-light">search</span>
                                <input
                                    className="w-full rounded-lg text-text-main-light dark:text-text-main-dark focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 pl-12 pr-4 text-base transition-all"
                                    placeholder="e.g. Senior Product Designer"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Experience Level */}
                        <div className="flex flex-col gap-2">
                            <label className="text-base font-bold">Experience Level</label>
                            <select
                                className="w-full rounded-lg text-text-main-light dark:text-text-main-dark focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 px-4 text-base transition-all appearance-none"
                                value={level}
                                onChange={(e) => setLevel(e.target.value)}
                            >
                                <option value="" disabled>Select your experience level</option>
                                <option value="intern">Intern / Trainee</option>
                                <option value="junior">Junior (0-2 years)</option>
                                <option value="mid">Mid-Level (3-5 years)</option>
                                <option value="senior">Senior (5-8 years)</option>
                                <option value="lead">Lead / Principal (8+ years)</option>
                            </select>
                        </div>

                        {/* Location Preference */}
                        <div className="flex flex-col gap-3">
                            <label className="text-base font-bold">Location Preference <span className="text-sm font-normal text-text-sec-light">(Select all that apply)</span></label>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { id: 'Remote', icon: 'wifi' },
                                    { id: 'On-site', icon: 'apartment' },
                                    { id: 'Hybrid', icon: 'commute' }
                                ].map(loc => (
                                    <button
                                        key={loc.id}
                                        onClick={() => toggleLocation(loc.id)}
                                        className={`flex items-center gap-2 rounded-full border px-5 py-2.5 transition-all text-sm font-bold ${locations.includes(loc.id)
                                                ? 'border-primary bg-primary text-white'
                                                : 'border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-sec-light hover:border-primary/50'
                                            }`}
                                    >
                                        <span className="material-symbols-outlined text-[20px]">{loc.icon}</span>
                                        {loc.id}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end pt-4">
                        <button
                            className="flex min-w-[140px] items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-colors shadow-md shadow-blue-500/20"
                            onClick={() => router.push('/dashboard')}
                        >
                            <span className="mr-2">Complete Setup</span>
                            <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
