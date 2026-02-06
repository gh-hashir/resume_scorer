'use client';

import Link from 'next/link';
import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const params = new URLSearchParams();
            params.append('username', formData.email);
            params.append('password', formData.password);

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: params,
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem('stitch_token', data.access_token);
                window.location.href = '/dashboard';
            } else {
                alert('Login failed. Check credentials.');
            }
        } catch (err) {
            console.error(err);
            alert('Login failed. Is the backend running?');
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
                            <span className="text-sm font-medium hidden sm:block">Don't have an account?</span>
                            <Link href="/signup" className="flex cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-bold transition-all hover:shadow-lg hover:-translate-y-0.5">
                                Sign up
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="flex-1 flex flex-col items-center justify-center py-12 lg:py-20">
                    <div className="w-full max-w-md rounded-2xl bg-surface-light dark:bg-surface-dark p-8 shadow-2xl border border-border-light dark:border-border-dark z-10">
                        <h2 className="mb-6 text-center text-3xl font-black tracking-tight">Welcome back</h2>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light/50 dark:bg-background-dark/50 p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark">Password</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light/50 dark:bg-background-dark/50 p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="mt-2 rounded-lg bg-primary py-3 font-bold text-white hover:bg-blue-600 shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5">
                                Log In
                            </button>
                        </form>
                        <p className="mt-8 text-center text-sm text-text-sub-light dark:text-text-sub-dark">
                            New here? <Link href="/signup" className="text-primary font-bold hover:underline">Create an account</Link>
                        </p>
                    </div>
                </main>
            </div>
        </div>
    );
}
