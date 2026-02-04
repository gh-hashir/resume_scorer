'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function OnboardingUpload() {
    const router = useRouter();
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleUpload = () => {
        setUploading(true);
        // Simulate progress
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                // In a real app, we'd wait for API response then redirect
            }
        }, 100);
    };

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 antialiased">
            {/* Top Navigation */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-6 md:px-10 py-3 bg-surface-light dark:bg-surface-dark">
                <div className="flex items-center gap-4 text-primary font-bold">
                    <div className="size-8 flex items-center justify-center rounded-lg bg-primary/10">
                        <span className="material-symbols-outlined text-2xl">work</span>
                    </div>
                    <h2 className="text-lg">JobMatch AI</h2>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-text-sec-light dark:text-text-sec-dark">
                    <span>Already have an account?</span>
                    <Link href="/login" className="text-primary hover:underline font-bold">Log in</Link>
                </div>
            </header>

            <div className="flex-1 flex flex-col justify-center py-10 px-4">
                <div className="w-full max-w-[640px] mx-auto flex flex-col gap-8">
                    {/* Onboarding Progress */}
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-6 justify-between items-center">
                            <p className="text-sm font-bold uppercase tracking-wider text-primary">Step 1 of 3</p>
                            <p className="text-text-sec-light dark:text-text-sec-dark text-sm font-medium">33% Completed</p>
                        </div>
                        <div className="h-2 w-full rounded-full bg-border-light dark:bg-border-dark">
                            <div className="h-2 rounded-full bg-primary transition-all duration-300" style={{ width: '33%' }}></div>
                        </div>
                    </div>

                    {/* Page Heading */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight">Upload your Resume</h1>
                        <p className="text-text-sec-light dark:text-text-sec-dark text-base">We'll analyze your resume to auto-fill your profile and tailor job matches specifically for you.</p>
                    </div>

                    {/* Upload Area */}
                    <div className="flex flex-col gap-6">
                        <div
                            onClick={handleUpload}
                            className="group relative flex flex-col items-center justify-center gap-6 rounded-2xl border-2 border-dashed border-border-light dark:border-border-dark hover:border-primary dark:hover:border-primary bg-surface-light dark:bg-surface-dark px-6 py-14 transition-all cursor-pointer shadow-sm"
                        >
                            <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                            </div>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <p className="text-lg font-bold">Drag & Drop your resume here</p>
                                <p className="text-text-sec-light dark:text-text-sec-dark text-sm">Supported formats: PDF, DOCX (Max 5MB)</p>
                            </div>
                            <button className="flex min-w-[84px] items-center justify-center rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold shadow-md shadow-blue-500/20">
                                Browse Files
                            </button>
                        </div>

                        {uploading && (
                            <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 flex items-center gap-4 transition-all animate-in fade-in slide-in-from-top-2">
                                <div className="size-10 flex items-center justify-center rounded bg-background-light dark:bg-background-dark text-primary">
                                    <span className="material-symbols-outlined">description</span>
                                </div>
                                <div className="flex flex-col flex-1 gap-2">
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span>john_doe_resume.pdf</span>
                                        <span className="text-primary">{progress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full rounded-full bg-background-light dark:bg-background-dark">
                                        <div className="h-1.5 rounded-full bg-primary transition-all duration-100" style={{ width: `${progress}%` }}></div>
                                    </div>
                                </div>
                                <button className="text-text-sec-light hover:text-text-main-light transition-colors">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 mt-4">
                        <button className="text-text-sec-light dark:text-text-sec-dark hover:text-primary transition-colors text-sm font-bold" onClick={() => router.push('/onboarding/career')}>
                            Skip for now
                        </button>
                        <div className="flex gap-3 w-full md:w-auto">
                            <button
                                className={`flex-1 md:flex-none min-w-[120px] rounded-lg h-12 px-6 font-bold text-sm transition-all ${progress === 100 ? 'bg-primary text-white shadow-md shadow-blue-500/20' : 'bg-border-light dark:bg-border-dark text-text-sec-light cursor-not-allowed opacity-50'}`}
                                onClick={() => progress === 100 && router.push('/onboarding/career')}
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
