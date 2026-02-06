'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import ThemeToggle from '@/components/ThemeToggle';

interface DetailedAnalysis {
    candidateName: string;
    score: number;
    matchRate: number;
    strengths: string[];
    gaps: string[];
    detailedBreakdown: {
        category: string;
        score: number;
        comment: string;
    }[];
    recommendedFields: string[];
    feedback: string;
}

interface ResumeData {
    id: number;
    candidate_name: string;
    score: number;
    recommended_fields: string[];
    created_at: string;
    parsed_data: {
        analysis: DetailedAnalysis;
    };
}

export default function ResumeReport() {
    const params = useParams();
    const router = useRouter();
    const [resume, setResume] = useState<ResumeData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const token = localStorage.getItem('stitch_token');
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/resume/${params.id}`, {
                    headers: {
                        'Authorization': token ? `Bearer ${token}` : ''
                    }
                });
                setResume(response.data);
            } catch (err: any) {
                console.error('Failed to fetch resume:', err);
                setError('Could not find this resume report. It may have been deleted.');
            } finally {
                setIsLoading(false);
            }
        };

        if (params.id) {
            fetchResume();
        }
    }, [params.id]);

    if (isLoading) {
        return (
            <div className="min-h-screen w-full bg-background-light dark:bg-background-dark flex items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <span className="material-symbols-outlined text-6xl animate-spin text-primary">sync</span>
                    <p className="font-black text-2xl animate-pulse">Generating Report View...</p>
                </div>
            </div>
        );
    }

    if (error || !resume) {
        return (
            <div className="min-h-screen w-full bg-background-light dark:bg-background-dark flex flex-col items-center justify-center p-6 text-center">
                <span className="material-symbols-outlined text-8xl text-red-500 mb-6">docs_error</span>
                <h1 className="text-4xl font-black mb-4">Report Not Found</h1>
                <p className="text-xl text-text-sec-light max-w-md mb-8">{error}</p>
                <Link href="/dashboard/resume" className="px-10 py-4 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-500/20">
                    Back to My Resumes
                </Link>
            </div>
        );
    }

    const analysis = resume.parsed_data.analysis;

    return (
        <div className="min-h-screen w-full bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark font-display antialiased pb-24">
            {/* Header */}
            <header className="sticky top-0 z-40 w-full border-b border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-xl px-6 py-4">
                <div className="max-w-[1200px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard/resume" className="flex items-center gap-2 text-text-sec-light hover:text-primary transition-all font-bold text-sm bg-background-light dark:bg-background-dark px-4 py-2 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                            Back to List
                        </Link>
                        <div className="h-6 w-px bg-border-light dark:border-border-dark hidden sm:block"></div>
                        <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">analytics</span>
                            AI Analysis Report
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <button onClick={() => window.print()} className="px-6 py-2 bg-text-main-light dark:bg-text-main-dark text-background-light dark:text-background-dark rounded-xl font-black text-sm hover:scale-105 transition-all shadow-lg flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">print</span>
                            Download PDF
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-[1200px] mx-auto p-6 md:p-12">
                <div className="flex flex-col gap-12">
                    {/* Hero Section */}
                    <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-b border-border-light dark:border-border-dark pb-12">
                        <div className="flex flex-col gap-4">
                            <span className="text-sm font-black text-primary uppercase tracking-[0.2em] bg-primary/10 px-4 py-1.5 rounded-full w-fit">Resume Analysis Result</span>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                                {analysis.candidateName}
                            </h1>
                            <p className="text-xl text-text-sec-light font-medium flex items-center gap-3">
                                <span className="material-symbols-outlined">calendar_month</span>
                                Scanned on {new Date(resume.created_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
                            </p>
                        </div>
                        <div className="flex flex-col items-center md:items-end gap-2">
                            <div className="relative size-32 md:size-40 flex items-center justify-center">
                                <svg className="size-full transform -rotate-90">
                                    <circle cx="50%" cy="50%" r="45%" fill="none" stroke="currentColor" strokeWidth="8" className="text-border-light dark:text-border-dark" />
                                    <circle cx="50%" cy="50%" r="45%" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="282.6" strokeDashoffset={282.6 * (1 - analysis.matchRate / 100)} className="text-primary transition-all duration-1000 ease-out" strokeLinecap="round" />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl md:text-5xl font-black leading-none">{analysis.matchRate}%</span>
                                    <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-text-sec-light">Match Rate</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Feedback & Summary */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 flex flex-col gap-8">
                            <section className="bg-surface-light dark:bg-surface-dark border-2 border-border-light dark:border-border-dark rounded-[40px] p-10 md:p-12 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <span className="material-symbols-outlined text-9xl">chat_bubble</span>
                                </div>
                                <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary font-black">robot_2</span>
                                    Executive Summary
                                </h3>
                                <p className="text-xl md:text-2xl font-medium leading-[1.6] text-text-main-light dark:text-text-main-dark">
                                    "{analysis.feedback}"
                                </p>
                            </section>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <section className="bg-green-500/5 border-2 border-green-500/20 rounded-[40px] p-10 flex flex-col gap-6">
                                    <h3 className="text-xl font-black text-green-600 flex items-center gap-2">
                                        <span className="material-symbols-outlined font-black">check_circle</span>
                                        Key Strengths
                                    </h3>
                                    <ul className="flex flex-col gap-4">
                                        {analysis.strengths.map((str, i) => (
                                            <li key={i} className="flex items-start gap-4">
                                                <div className="mt-1.5 size-2 rounded-full bg-green-500/40" />
                                                <span className="text-lg font-medium">{str}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                <section className="bg-orange-500/5 border-2 border-orange-500/20 rounded-[40px] p-10 flex flex-col gap-6">
                                    <h3 className="text-xl font-black text-orange-600 flex items-center gap-2">
                                        <span className="material-symbols-outlined font-black">warning</span>
                                        Identified Gaps
                                    </h3>
                                    <ul className="flex flex-col gap-4">
                                        {analysis.gaps.map((gap, i) => (
                                            <li key={i} className="flex items-start gap-4">
                                                <div className="mt-1.5 size-2 rounded-full bg-orange-500/40" />
                                                <span className="text-lg font-medium">{gap}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            </div>
                        </div>

                        {/* Sidebar: Recommended Roles */}
                        <aside className="lg:col-span-1 flex flex-col gap-8">
                            <section className="bg-text-main-light dark:bg-text-main-dark text-background-light dark:text-background-dark rounded-[40px] p-10 shadow-xl">
                                <h3 className="text-xl font-black mb-6 uppercase tracking-widest flex items-center gap-3">
                                    <span className="material-symbols-outlined text-[24px]">trending_up</span>
                                    Recommended Roles
                                </h3>
                                <div className="flex flex-col gap-4">
                                    {analysis.recommendedFields.map((field, i) => (
                                        <div key={i} className="bg-background-light/10 p-5 rounded-2xl border border-background-light/5 hover:bg-background-light/20 transition-all flex items-center justify-between group">
                                            <span className="font-bold text-lg">{field}</span>
                                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform opacity-30">chevron_right</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-10 p-6 bg-primary/20 rounded-3xl border border-primary/20">
                                    <p className="text-sm font-bold opacity-80 leading-relaxed italic">
                                        These roles were selected based on your verified skills and professional history match.
                                    </p>
                                </div>
                            </section>
                        </aside>
                    </div>

                    {/* Detailed Score Breakdown */}
                    <section className="flex flex-col gap-10">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-3xl font-black tracking-tight">Category Breakdown</h3>
                            <p className="text-text-sec-light font-medium text-lg">Granular matching results across key professional areas.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {analysis.detailedBreakdown.map((item, i) => (
                                <div key={i} className="bg-surface-light dark:bg-surface-dark border-2 border-border-light dark:border-border-dark rounded-[32px] p-8 hover:border-primary/30 transition-all duration-500">
                                    <div className="flex justify-between items-center mb-6">
                                        <h4 className="text-lg font-black uppercase tracking-wider">{item.category}</h4>
                                        <span className={`text-2xl font-black ${item.score > 70 ? 'text-green-500' : 'text-orange-500'}`}>{item.score}</span>
                                    </div>
                                    <div className="w-full h-3 bg-border-light dark:bg-border-dark rounded-full overflow-hidden mb-6">
                                        <div className={`h-full transition-all duration-1000 ${item.score > 70 ? 'bg-green-500' : 'bg-orange-500'}`} style={{ width: `${item.score}%` }} />
                                    </div>
                                    <p className="text-sm font-medium text-text-sec-light leading-relaxed">
                                        {item.comment}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
