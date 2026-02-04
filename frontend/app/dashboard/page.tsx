'use client';

import { useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import ThemeToggle from '@/components/ThemeToggle';

interface AnalysisResult {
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

export default function Dashboard() {
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const handleAnalyze = async () => {
        if (!resumeFile) {
            alert('Please upload a resume first.');
            return;
        }
        if (!jobDescription.trim()) {
            alert('Please paste a job description.');
            return;
        }

        setIsAnalyzing(true);

        try {
            const formData = new FormData();
            formData.append('file', resumeFile);
            formData.append('job_description', jobDescription);

            const token = localStorage.getItem('stitch_token');
            const response = await axios.post('http://localhost:8000/resume/analyze-match', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': token ? `Bearer ${token}` : ''
                }
            });

            setResult(response.data);
        } catch (error: any) {
            console.error('Analysis failed:', error);
            const detail = error.response?.data?.detail || error.message;
            alert(`Analysis failed: ${detail}. Please ensure the backend is running at http://localhost:8000`);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark font-display antialiased overflow-hidden">
            {/* Sidebar (Simplified) */}
            <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex-col hidden md:flex">
                <div className="flex flex-col h-full p-6 justify-between">
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-lg bg-primary flex items-center justify-center text-white">
                                <span className="material-symbols-outlined">smart_toy</span>
                            </div>
                            <h2 className="text-xl font-black">ResumeMatch</h2>
                        </div>
                        <nav className="flex flex-col gap-2">
                            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-bold">
                                <span className="material-symbols-outlined">dashboard</span>
                                <span>Dashboard</span>
                            </Link>
                            <Link href="/dashboard/resume" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-sec-light hover:bg-background-light dark:hover:bg-background-dark transition-all">
                                <span className="material-symbols-outlined">description</span>
                                <span>My Resumes</span>
                            </Link>
                        </nav>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-background-light dark:bg-background-dark">
                            <span className="text-sm font-bold opacity-60 uppercase tracking-wider">Theme</span>
                            <ThemeToggle />
                        </div>
                        <button onClick={() => { localStorage.removeItem('stitch_token'); window.location.href = '/login'; }} className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all font-bold">
                            <span className="material-symbols-outlined">logout</span>
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-y-auto">
                <div className="max-w-[1000px] w-full mx-auto p-4 md:p-10 flex flex-col gap-10">
                    <header className="flex flex-col gap-2">
                        <h1 className="text-4xl font-black tracking-tight">AI Resume & JD Matcher</h1>
                        <p className="text-text-sec-light dark:text-text-sec-dark text-lg">Upload your resume and paste a job description to get a detailed analysis.</p>
                    </header>

                    {/* Uploder Section */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Resume Upload */}
                        <div className="flex flex-col gap-4">
                            <label className="text-sm font-bold uppercase tracking-widest text-text-sec-light">1. Upload Resume</label>
                            <div
                                className={`relative group flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-10 transition-all hover:border-primary ${resumeFile ? 'border-primary' : ''}`}
                            >
                                <input
                                    type="file"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                                />
                                <div className={`size-16 rounded-full flex items-center justify-center transition-colors ${resumeFile ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                                    <span className="material-symbols-outlined text-4xl">{resumeFile ? 'check_circle' : 'upload_file'}</span>
                                </div>
                                <div className="text-center">
                                    <p className="font-bold text-lg">{resumeFile ? resumeFile.name : 'Click to upload PDF'}</p>
                                    <p className="text-sm text-text-sec-light">Supported: PDF, DOCX (Max 10MB)</p>
                                </div>
                            </div>
                        </div>

                        {/* JD Input */}
                        <div className="flex flex-col gap-4">
                            <label className="text-sm font-bold uppercase tracking-widest text-text-sec-light">2. Paste Job Description</label>
                            <textarea
                                className="flex-1 min-h-[150px] rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 focus:ring-2 focus:ring-primary/50 transition-all resize-none text-base"
                                placeholder="Paste the job requirements here..."
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                            />
                        </div>
                    </section>

                    <button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !resumeFile}
                        className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all shadow-xl ${isAnalyzing || !resumeFile ? 'bg-border-light dark:bg-border-dark text-text-sec-light cursor-not-allowed' : 'bg-primary text-white hover:scale-[1.01] active:scale-[0.99] shadow-blue-500/30'}`}
                    >
                        {isAnalyzing ? (
                            <>
                                <span className="animate-spin material-symbols-outlined">sync</span>
                                Analyzing with AI...
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined">magic_button</span>
                                Analyze Match Score
                            </>
                        )}
                    </button>

                    {/* Results Section */}
                    {result && (
                        <section className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
                            <div className="flex flex-col gap-2 border-b border-border-light dark:border-border-dark pb-6">
                                <h2 className="text-3xl font-black text-primary">Analysis for {result.candidateName}</h2>
                                <p className="text-text-sec-light">We've identified your key skills and matched them against the requirements.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Score Widget */}
                                <div className="flex flex-col items-center justify-center gap-4 bg-surface-light dark:bg-surface-dark rounded-3xl p-8 border border-border-light dark:border-border-dark shadow-sm">
                                    <div className="relative size-40 flex items-center justify-center">
                                        <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                                            <path className="text-border-light dark:text-border-dark" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                                            <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${result.matchRate}, 100`} strokeWidth="3" strokeLinecap="round"></path>
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-5xl font-black">{result.matchRate}%</span>
                                            <span className="text-xs font-bold text-text-sec-light tracking-widest uppercase">Match</span>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <p className="font-bold text-xl uppercase tracking-tighter">Grade: {result.score}/100</p>
                                    </div>
                                </div>

                                {/* Strengths & Gaps */}
                                <div className="md:col-span-2 flex flex-col gap-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="bg-green-500/5 border border-green-500/10 rounded-2xl p-6">
                                            <h3 className="text-green-600 dark:text-green-400 font-bold flex items-center gap-2 mb-4">
                                                <span className="material-symbols-outlined">thumb_up</span>
                                                Key Strengths
                                            </h3>
                                            <ul className="flex flex-col gap-2">
                                                {result.strengths.map((s, idx) => (
                                                    <li key={idx} className="text-sm flex gap-2 items-center">
                                                        <span className="size-1.5 rounded-full bg-green-500"></span>
                                                        {s}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="bg-orange-500/5 border border-orange-500/10 rounded-2xl p-6">
                                            <h3 className="text-orange-600 dark:text-orange-400 font-bold flex items-center gap-2 mb-4">
                                                <span className="material-symbols-outlined">warning</span>
                                                Identified Gaps
                                            </h3>
                                            <ul className="flex flex-col gap-2">
                                                {result.gaps.map((g, idx) => (
                                                    <li key={idx} className="text-sm flex gap-2 items-center">
                                                        <span className="size-1.5 rounded-full bg-orange-500"></span>
                                                        {g}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Recommended Fields */}
                                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
                                        <h3 className="text-primary font-bold flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined">explore</span>
                                            Recommended Career Fields
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {result.recommendedFields?.map((field, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-white dark:bg-surface-dark border border-primary/20 rounded-full text-xs font-bold text-primary shadow-sm uppercase tracking-wider">
                                                    {field}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-6 shadow-sm">
                                        <h3 className="font-bold flex items-center gap-2 mb-3">
                                            <span className="material-symbols-outlined text-primary">info</span>
                                            AI Expert Feedback
                                        </h3>
                                        <p className="text-sm leading-relaxed text-text-sec-light italic">"{result.feedback}"</p>
                                    </div>

                                    {/* Breakdown Table */}
                                    <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl overflow-hidden shadow-sm">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-background-light dark:bg-background-dark text-text-sec-light font-bold uppercase tracking-wider text-[10px]">
                                                <tr>
                                                    <th className="px-6 py-4">Aspect</th>
                                                    <th className="px-6 py-4 text-center">Impact</th>
                                                    <th className="px-6 py-4">Analysis</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border-light dark:divide-border-dark">
                                                {result.detailedBreakdown.map((item, idx) => (
                                                    <tr key={idx} className="hover:bg-background-light dark:hover:bg-background-dark transition-colors">
                                                        <td className="px-6 py-5 font-bold">{item.category}</td>
                                                        <td className="px-6 py-5 text-center">
                                                            <div className="flex items-center justify-center gap-2">
                                                                <div className="w-12 h-1.5 bg-border-light dark:bg-border-dark rounded-full overflow-hidden">
                                                                    <div className={`h-full ${item.score > 80 ? 'bg-green-500' : 'bg-orange-500'}`} style={{ width: `${item.score}%` }}></div>
                                                                </div>
                                                                <span className="font-bold">{item.score}%</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-text-sec-light text-xs font-medium">{item.comment}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}
