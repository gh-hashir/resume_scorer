'use client';

import Link from 'next/link';
import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    full_name: formData.name,
                }),
            });
            if (res.ok) {
                alert('Account created! Please log in.');
                window.location.href = '/login';
            } else {
                const data = await res.json();
                alert('Signup failed: ' + data.detail);
            }
        } catch (err) {
            console.error(err);
            alert('Signup failed. Is the backend running?');
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark antialiased overflow-x-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute top-1/3 -right-20 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl animate-float-reverse"></div>
                <div className="absolute bottom-0 left-20 w-72 h-72 bg-primary/5 rounded-full blur-2xl animate-float"></div>
            </div>

            <div className="relative z-10 flex min-h-screen w-full flex-col">
                <header className="sticky top-0 z-50 flex w-full flex-col bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md">
                    <div className="flex items-center justify-between px-6 py-3 lg:px-10 xl:px-40">
                        <Link href="/" className="flex items-center gap-2 text-primary">
                            <span className="material-symbols-outlined animate-bounce" style={{ animationDuration: '3s', fontSize: '32px' }}>rocket_launch</span>
                            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-text-main-light dark:text-text-main-dark">Smart Resume</h2>
                        </Link>
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <span className="text-sm font-medium hidden sm:block">Already have an account?</span>
                            <Link href="/login" className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-bold transition-all hover:shadow-lg hover:-translate-y-0.5">
                                Log in
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="flex-1 flex flex-col items-center justify-center py-12 lg:py-20">
                    <section className="w-full max-w-7xl px-6 lg:px-10 xl:px-40 relative">
                        <div className="@container">
                            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
                                <div className="flex flex-1 flex-col gap-6 lg:gap-8 z-10">
                                    <div className="flex flex-col gap-4 text-left">
                                        <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-text-main-light dark:text-text-main-dark sm:text-5xl lg:text-6xl animate-fade-in-up">
                                            AI that applies to jobs <br />
                                            <span className="text-primary inline-flex overflow-hidden whitespace-nowrap border-r-4 border-primary animate-typing w-0">for you</span>
                                        </h1>
                                        <h2 className="text-lg font-normal leading-relaxed text-text-sub-light dark:text-text-sub-dark sm:text-xl animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
                                            Stop wasting hours filling out applications. Our intelligent bot finds relevant roles, optimizes your resume for ATS, and submits applications automatically while you sleep.
                                        </h2>
                                    </div>

                                    <div className="flex items-center gap-4 text-sm text-text-sub-light dark:text-text-sub-dark animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
                                        <div className="flex -space-x-2">
                                            <div className="h-8 w-8 rounded-full border-2 border-white dark:border-surface-dark bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAI_-eabsKe9m_-08qIxR59Q_4SHqFzu5dQjky7Udi9lNBEyf76SjjQpuvE2gpUoUyOxBU-dfeAVNN82JJrFlWMXAwwT6eKs_f-AnpabZk9K2IDH1UlPNE4KRe6NHJ6BADjpgjtdDMLuyaYkUR0gFbu5Ows2cEObtiAz446kne0Ztz30j2TlRpjo1bTVTUNG74K1RcOo2tYL32paeE3RU0m4XosmmaMSkjpS_KM6tw3faAtzUQJuHFtGX3f3tVUdrjJFLg8gs0LL-E")' }}></div>
                                            <div className="h-8 w-8 rounded-full border-2 border-white dark:border-surface-dark bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBYXjnpe5zhG22yjxQcojxnJAffrkFWeOEkq6ik3F7l50IRVtnH0PCzGLeD8ddyuqhUtDK56Sgi9ZBk-oNksD7pNyMQt3pF52MHsmQ38FCEY_ShgfFlfcSI-ImoGrk1g6K3jG0CILBJOVo2xfe3PgFUPWc85d9uCfj7Af2hy6O0XA8dYQqV1xOYGLqd_3Q7yQz7ynr6jZlFtRh1rtd68GmyZFXvA-F_Gl8SwUww9vX4bEpc4AS7wMQJY5JASnFakk9oL-ImMYep_s")' }}></div>
                                            <div className="h-8 w-8 rounded-full border-2 border-white dark:border-surface-dark bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcUSR9XwJhxoIEsh5asRDZzR0MDm3I78ws1uyWTxxH3Dw_wLKqmTCr-vkJOdLLhV_pS95v8GF-fhDvT0h6U0h19BnHPYCH8O8ANuZ4ZaDqR6c-tz6YcSZ621xJN7mNOzDHYYUimNY1Y9BX4V03td3f8huxRYskbOlKkovyxVJmFE12uT9ePej-Bk-27eDQKfabXrmcCFPTgyJ4DKJjXI8goDoR_D9zM_YlcSsiR5YbAxuw6VPUTlHyCGgOpb6iNW8btpvGOsbtLHk")' }}></div>
                                        </div>
                                        <p>Trusted by 10,000+ job seekers</p>
                                    </div>
                                </div>

                                <div className="flex-1 w-full lg:w-auto animate-fade-in-up flex flex-col gap-8" style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}>
                                    {/* Signup Form */}
                                    <div className="relative w-full rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-2xl overflow-hidden p-8">
                                        <h2 className="text-2xl font-bold mb-6 text-text-main-light dark:text-text-main-dark">Get Started</h2>
                                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Full Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="John Doe"
                                                    className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light/50 dark:bg-background-dark/50 p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Email Address</label>
                                                <input
                                                    type="email"
                                                    placeholder="john@example.com"
                                                    className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light/50 dark:bg-background-dark/50 p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Password</label>
                                                <input
                                                    type="password"
                                                    placeholder="Create a password"
                                                    className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light/50 dark:bg-background-dark/50 p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                                                    value={formData.password}
                                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                />
                                            </div>
                                            <button type="submit" className="mt-2 flex w-full cursor-pointer items-center justify-center rounded-lg bg-primary py-3 px-8 text-base font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-600 hover:shadow-blue-500/30 transition-all animate-subtle-pulse hover:-translate-y-0.5">
                                                <span className="truncate">Create Account</span>
                                            </button>
                                        </form>
                                        <p className="mt-6 text-center text-xs text-text-sub-light dark:text-text-sub-dark">
                                            By signing up, you agree to our Terms of Service and Privacy Policy.
                                        </p>
                                    </div>
                                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/30 blur-[60px] rounded-full pointer-events-none animate-pulse"></div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
