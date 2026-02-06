'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import ThemeToggle from '@/components/ThemeToggle';

interface Resume {
    id: number;
    candidate_name: string;
    score: number;
    recommended_fields: string[];
    created_at: string;
    file_path: string;
}

export default function ResumeManagement() {
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const token = localStorage.getItem('stitch_token');
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/resume/`, {
                    headers: {
                        'Authorization': token ? `Bearer ${token}` : ''
                    }
                });
                setResumes(response.data);
            } catch (err: any) {
                console.error('Failed to fetch resumes:', err);
                setError('Failed to load your resumes. Please ensure you are logged in.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchResumes();
    }, []);

    return (
        <div className="min-h-screen w-full bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark font-display antialiased">
            {/* Immersive Header */}
            <header className="sticky top-0 z-30 w-full border-b border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-xl px-6 py-4">
                <div className="max-w-[1400px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard" className="flex items-center gap-2 text-text-sec-light hover:text-primary transition-all font-bold text-sm bg-background-light dark:bg-background-dark px-4 py-2 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                            Dashboard
                        </Link>
                        <div className="h-6 w-px bg-border-light dark:border-border-dark hidden sm:block"></div>
                        <div className="flex items-center gap-2 text-primary font-black">
                            <div className="size-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                                <span className="material-symbols-outlined">smart_toy</span>
                            </div>
                            <h2 className="text-xl tracking-tight hidden sm:block">Smart Resume</h2>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Link href="/dashboard" className="px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all text-sm font-black shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98]">
                            Analyze New Resume
                        </Link>
                    </div>
                </div>
            </header>

            {/* Full-Page Content */}
            <main className="w-full">
                <div className="max-w-[1400px] mx-auto p-6 md:p-12 flex flex-col gap-12">
                    <div className="flex flex-col gap-3">
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-text-main-light dark:text-text-main-dark">
                            My Analyzed Resumes
                        </h1>
                        <p className="text-text-sec-light dark:text-text-sec-dark text-lg md:text-2xl max-w-3xl font-medium leading-relaxed">
                            A historical record of your AI-powered resume matches. Track your progress and career recommendations in one place.
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-32 gap-6 bg-surface-light dark:bg-surface-dark border-2 border-border-light dark:border-border-dark rounded-[40px] shadow-sm">
                            <span className="material-symbols-outlined text-6xl animate-spin text-primary">sync</span>
                            <p className="font-black text-2xl tracking-tight">Syncing with AI records...</p>
                        </div>
                    ) : error ? (
                        <div className="bg-red-500/5 border-2 border-red-500/20 p-12 rounded-[40px] text-center flex flex-col items-center gap-4">
                            <span className="material-symbols-outlined text-6xl text-red-500">warning</span>
                            <p className="text-red-500 font-black text-2xl tracking-tight">{error}</p>
                            <Link href="/login" className="px-8 py-3 bg-red-500 text-white font-bold rounded-2xl mt-4 shadow-lg shadow-red-500/20">Re-authenticate</Link>
                        </div>
                    ) : resumes.length === 0 ? (
                        <div className="bg-surface-light dark:bg-surface-dark border-2 border-dashed border-border-light dark:border-border-dark p-32 rounded-[60px] text-center flex flex-col items-center gap-8 shadow-inner">
                            <div className="size-32 rounded-[40px] bg-primary/5 flex items-center justify-center text-primary/30 rotate-3 border-2 border-primary/10">
                                <span className="material-symbols-outlined text-7xl">description</span>
                            </div>
                            <div className="max-w-md">
                                <h3 className="text-4xl font-black tracking-tighter">Your vault is empty</h3>
                                <p className="text-text-sec-light mt-4 text-xl font-medium leading-relaxed">Upload and analyze your first resume to see interactive reports and career paths here.</p>
                            </div>
                            <Link href="/dashboard" className="mt-4 px-12 py-5 bg-primary text-white rounded-3xl font-black text-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_50px_rgba(59,130,246,0.3)]">
                                Analyze Your First Resume
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {resumes.map((resume) => (
                                <div key={resume.id} className="bg-surface-light dark:bg-surface-dark border-2 border-border-light dark:border-border-dark rounded-[40px] p-10 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group flex flex-col gap-8 relative overflow-hidden">
                                    {/* Score Pill */}
                                    <div className="absolute top-8 right-8">
                                        <div className={`px-4 py-2 rounded-2xl font-black text-sm flex items-center gap-1.5 ${Math.round(resume.score) > 80 ? 'bg-green-500/10 text-green-600' : 'bg-orange-500/10 text-orange-600'}`}>
                                            <span className="material-symbols-outlined text-[16px]">verified</span>
                                            {Math.round(resume.score)}% Match
                                        </div>
                                    </div>

                                    <div className="size-20 rounded-[28px] bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-inner group-hover:scale-110 group-hover:rotate-6">
                                        <span className="material-symbols-outlined text-4xl font-bold">person</span>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-3xl font-black tracking-tighter group-hover:text-primary transition-colors leading-none">
                                            {resume.candidate_name || "Applicant"}
                                        </h3>
                                        <div className="flex items-center gap-3">
                                            <p className="text-xs text-text-sec-light font-black uppercase tracking-widest flex items-center gap-1.5">
                                                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                                                {new Date(resume.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {resume.recommended_fields?.slice(0, 3).map((field, idx) => (
                                            <span key={idx} className="px-4 py-1.5 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-xl text-[10px] font-black text-text-sec-light uppercase tracking-widest group-hover:border-primary/50 transition-colors">
                                                {field}
                                            </span>
                                        ))}
                                        {(resume.recommended_fields?.length || 0) > 3 && (
                                            <p className="text-[10px] font-black text-primary px-1 mt-1.5">+{resume.recommended_fields.length - 3} OTHER ROLES</p>
                                        )}
                                    </div>

                                    <div className="mt-auto pt-8 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                                        <div className="flex items-center gap-2 opacity-50">
                                            <span className="material-symbols-outlined text-[18px]">attachment</span>
                                            <span className="text-[10px] font-black uppercase tracking-widest">PDF AI ANALYSIS</span>
                                        </div>
                                        <Link href={`/dashboard/resume/${resume.id}`} className="flex items-center gap-2 bg-text-main-light dark:bg-text-main-dark text-background-light dark:text-background-dark px-6 py-3 rounded-[20px] font-black text-xs hover:scale-105 transition-all shadow-lg active:scale-95">
                                            View Report
                                            <span className="material-symbols-outlined text-[16px] italic">arrow_forward</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
