'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Jobs() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200">
            {/* Header */}
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-border-light dark:border-b-border-dark bg-surface-light dark:bg-surface-dark px-6 md:px-10 py-3">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-3xl">smart_toy</span>
                        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-main-light dark:text-text-main-dark">ResumeMatch AI</h2>
                    </Link>
                </div>
                <div className="flex flex-1 justify-end gap-8 items-center">
                    <nav className="hidden md:flex items-center gap-9">
                        <Link className="text-sm font-medium hover:text-primary transition-colors text-text-sec-light dark:text-text-sec-dark" href="/dashboard">Dashboard</Link>
                        <Link className="text-sm font-medium hover:text-primary transition-colors text-text-sec-light dark:text-text-sec-dark" href="/applications">Applications</Link>
                        <Link className="text-sm font-medium hover:text-primary transition-colors text-text-sec-light dark:text-text-sec-dark" href="/profile">Profile</Link>
                        <Link className="text-sm font-medium hover:text-primary transition-colors text-text-sec-light dark:text-text-sec-dark" href="/settings">Settings</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-all shadow-md shadow-blue-500/20">
                            <span className="truncate">Upload Resume</span>
                        </button>
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-border-light dark:border-border-dark shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGpJAG02ke2LGXJgpPau3dfVqEypqj6dQL9xBtB_SEkXGND9e0M7JyOjkbilwVlZOl9Lj_Dd8cgvUkZ5j__NfrVa15MnsilivrYCxs7VuJtiwqTtIzvrVW9kAEZKeM20Ns1jkm7tDQlQGGfudPqCAZQoLCnVhNRwXt08MJEW4Sh5qaz6IZmviraAk5QKoz_AYSOAcX9-UAcJxSrWyd9wGFBb-IkYRs9e2kz9F0sdA_1oKmu79FV9mPakcnsQWeD3xoxcz3M2TKqG4")' }}></div>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex justify-center py-5">
                <div className="w-full max-w-[1280px] px-4 md:px-10 flex flex-col lg:flex-row gap-6">
                    {/* Sidebar */}
                    <aside className="hidden lg:flex w-[280px] flex-col shrink-0">
                        <div className="flex flex-col gap-6 sticky top-24">
                            <div className="rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-border-light dark:border-border-dark transition-colors duration-200">
                                <div className="flex gap-3 mb-4">
                                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQO1OQgr4DbVLpctE_WUccE0ZvkfDAN-QigwfmL8of78sqve6JLom0i1QxUsTSL1FCSABxXJlOKt5NOGUHApxo83KvY8lPfyJG6oKUgY8K8wrEKrPKcTXqh42usuO-x8LXnK4SKMiZwQK_fYYdJdMH76NYyDttRgKCHcy02kQ6BQD79eR46w3wrWreE73jhS5wGl07j9hUkz512LGjbpGGwcHuKQ0BVdiP4zzGaVaZ7U8lRNAAHEiZqQ-QwrZhN-FVVTpLlCcH1PA")' }}></div>
                                    <div className="flex flex-col justify-center">
                                        <h1 className="text-text-main-light dark:text-text-main-dark text-base font-bold leading-normal">Welcome Back</h1>
                                        <p className="text-text-sec-light dark:text-text-sec-dark text-sm font-normal">Software Engineer</p>
                                    </div>
                                </div>
                                <div className="w-full h-px bg-border-light dark:bg-border-dark mb-4"></div>
                                <nav className="flex flex-col gap-2">
                                    <Link className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:bg-primary/20" href="/dashboard">
                                        <span className="material-symbols-outlined text-[20px]">dashboard</span>
                                        <p className="text-sm font-medium">Dashboard</p>
                                    </Link>
                                    <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-background-light dark:hover:bg-background-dark text-text-sec-light dark:text-text-sec-dark transition-colors" href="#">
                                        <span className="material-symbols-outlined text-[20px]">bookmark</span>
                                        <p className="text-sm font-medium">Saved</p>
                                    </Link>
                                    <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-background-light dark:hover:bg-background-dark text-text-sec-light dark:text-text-sec-dark transition-colors" href="#">
                                        <span className="material-symbols-outlined text-[20px]">send</span>
                                        <p className="text-sm font-medium">Applied</p>
                                    </Link>
                                    <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-background-light dark:hover:bg-background-dark text-text-sec-light dark:text-text-sec-dark transition-colors" href="#">
                                        <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                                        <p className="text-sm font-medium">Interviews</p>
                                    </Link>
                                </nav>
                            </div>

                            <div className="rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-border-light dark:border-border-dark">
                                <h3 className="text-text-main-light dark:text-text-main-dark text-base font-bold mb-4">Filters</h3>
                                <div className="mb-6">
                                    <h4 className="text-text-main-light dark:text-text-main-dark text-sm font-semibold mb-3">Industry</h4>
                                    <div className="flex flex-col gap-2">
                                        {['Technology', 'Finance', 'Healthcare', 'Education'].map((ind) => (
                                            <label key={ind} className="flex items-center gap-3 cursor-pointer group">
                                                <input className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary dark:border-border-dark dark:bg-surface-dark" type="checkbox" />
                                                <span className="text-text-sec-light dark:text-text-sec-dark text-sm group-hover:text-text-main-light dark:group-hover:text-text-main-dark transition-colors">{ind}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-text-main-light dark:text-text-main-dark text-sm font-semibold mb-3">Salary Range</h4>
                                    <div className="flex flex-col gap-2">
                                        {['$50k - $80k', '$80k - $120k', '$120k - $150k', '$150k+'].map((range, idx) => (
                                            <label key={range} className="flex items-center gap-3 cursor-pointer group">
                                                <input defaultChecked={idx === 1} className="w-4 h-4 border-gray-300 text-primary focus:ring-primary dark:border-border-dark dark:bg-surface-dark" name="salary" type="radio" />
                                                <span className="text-text-sec-light dark:text-text-sec-dark text-sm group-hover:text-text-main-light dark:group-hover:text-text-main-dark transition-colors">{range}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Feed */}
                    <main className="flex flex-1 flex-col gap-4 min-w-0">
                        <div className="rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-border-light dark:border-border-dark">
                            <div className="mb-4">
                                <div className="flex w-full flex-1 items-stretch rounded-lg h-12 border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 transition-shadow">
                                    <div className="text-text-sec-light dark:text-text-sec-dark flex items-center justify-center pl-4 pr-2">
                                        <span className="material-symbols-outlined text-xl">search</span>
                                    </div>
                                    <input
                                        className="flex w-full min-w-0 flex-1 bg-transparent focus:outline-0 focus:ring-0 border-none h-full placeholder:text-text-sec-light dark:placeholder:text-[#6b7280] px-2 text-base"
                                        placeholder="Search by job title, skill, or keyword"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2 flex-wrap items-center">
                                <span className="text-xs font-semibold text-text-sec-light dark:text-text-sec-dark uppercase tracking-wider mr-2">Quick Filters:</span>
                                {['Remote', 'Full-time'].map(f => (
                                    <button key={f} className="flex h-8 items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:bg-background-light dark:hover:bg-background-dark px-4 transition-colors text-sm font-medium">
                                        {f}
                                    </button>
                                ))}
                                <button className="flex h-8 items-center justify-center gap-x-2 rounded-full bg-primary/10 border border-primary/20 px-4 text-primary text-sm font-medium">
                                    Best Match
                                    <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-1 mt-2">
                            <h3 className="text-text-main-light dark:text-text-main-dark text-lg font-bold">Recommended for you</h3>
                            <span className="text-text-sec-light dark:text-text-sec-dark text-sm">Sorted by Match Score</span>
                        </div>

                        <div className="flex flex-col gap-4">
                            {/* Job Card Example */}
                            <div className="group flex flex-col sm:flex-row gap-4 bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark hover:border-primary/50 shadow-sm transition-all cursor-pointer relative overflow-hidden">
                                <div className="flex items-start gap-4 flex-1 z-10">
                                    <div className="bg-surface-light dark:bg-surface-dark p-2 rounded-lg border border-border-light dark:border-border-dark shrink-0">
                                        <div className="bg-center bg-no-repeat bg-contain size-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAPVYVvs9liAW4kYDMI35ONqal69mqNSD2jpmsrNFYxlQhcZuKXYuUlP9XaQhLeDLMPA8x3QFhxmGlQYP3LhrvGJqja5xXJQDLkludM_JQzDHrhVQtaOYHPZtB9rRwtGZuTg-w7we1rhwhZpoVSIO4DGBVVg_hQi29mCdl8qhAo1DqKOvBI6gvqKke7iTacJCPlS1B-Dd8ySSEWG8oxaU-lIKkC0B9S7qsK-CpjHG_k9hX_10tkfssMZCCYj_zYxyAriUNEXYgwpXE")' }}></div>
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <h4 className="text-text-main-light dark:text-text-main-dark text-lg font-bold group-hover:text-primary transition-colors">Senior Frontend Engineer</h4>
                                        <div className="flex items-center gap-2 text-text-sec-light dark:text-text-sec-dark text-sm font-medium">
                                            <span>Stripe</span>
                                            <span className="size-1 rounded-full bg-border-light dark:bg-border-dark"></span>
                                            <span>San Francisco, CA (Remote)</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            <span className="px-2 py-1 bg-background-light dark:bg-background-dark rounded text-xs font-medium text-text-sec-light dark:text-text-sec-dark">React</span>
                                            <span className="px-2 py-1 bg-background-light dark:bg-background-dark rounded text-xs font-medium text-text-sec-light dark:text-text-sec-dark">TypeScript</span>
                                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded text-xs font-bold">$160k - $210k</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 border-border-light dark:border-border-dark pt-4 sm:pt-0 sm:pl-4 sm:border-l shrink-0 z-10">
                                    <div className="flex flex-col items-center sm:items-end">
                                        <div className="relative flex items-center justify-center size-14">
                                            <svg className="transform -rotate-90 size-14">
                                                <circle className="text-border-light dark:text-border-dark" cx="28" cy="28" fill="transparent" r="24" stroke="currentColor" strokeWidth="4"></circle>
                                                <circle className="text-primary" cx="28" cy="28" fill="transparent" r="24" stroke="currentColor" strokeDasharray="150" strokeDashoffset="5" strokeWidth="4"></circle>
                                            </svg>
                                            <span className="absolute text-sm font-bold">98%</span>
                                        </div>
                                        <p className="text-xs text-primary font-medium mt-1">Excellent Match</p>
                                    </div>
                                    <button className="h-9 px-4 flex items-center justify-center rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-all shadow-md shadow-blue-500/20">
                                        Apply Now
                                    </button>
                                </div>
                            </div>

                            {/* Second card */}
                            <div className="group flex flex-col sm:flex-row gap-4 bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-border-light dark:border-border-dark hover:border-primary/50 shadow-sm transition-all cursor-pointer relative overflow-hidden">
                                <div className="flex items-start gap-4 flex-1 z-10">
                                    <div className="bg-surface-light dark:bg-surface-dark p-2 rounded-lg border border-border-light dark:border-border-dark shrink-0">
                                        <div className="bg-center bg-no-repeat bg-contain size-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCz5DXOUuU4uY3sIPgNBl-WsPzWsQaEXZpEvovFNH-AzS619di7F7YAEqGEg98d6_tgXVxRR5AgBUJh66ui8LJMt5SJoxSgx0t2_GZrnm3xL2sQRHYHgpFm9s48EN55zzfDHoI33gBvRjo-rzZMwXCiNxR7URJD3B8EbRFTjxsN1q5u-o57iIZgKKR57fSXW9mLG4wlUVx9-qJeb5FjzvzsdEfjzrsq9uJqGuyhHrzzAfIWX_yHBIRTKcM5JbKVkYN9PJkEfCWjqhg")' }}></div>
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <h4 className="text-text-main-light dark:text-text-main-dark text-lg font-bold group-hover:text-primary transition-colors">Product Designer</h4>
                                        <div className="flex items-center gap-2 text-text-sec-light dark:text-text-sec-dark text-sm font-medium">
                                            <span>Spotify</span>
                                            <span className="size-1 rounded-full bg-border-light dark:bg-border-dark"></span>
                                            <span>New York, NY (Hybrid)</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            <span className="px-2 py-1 bg-background-light dark:bg-background-dark rounded text-xs font-medium text-text-sec-light dark:text-text-sec-dark">Figma</span>
                                            <span className="px-2 py-1 bg-background-light dark:bg-background-dark rounded text-xs font-medium text-text-sec-light dark:text-text-sec-dark">UI/UX</span>
                                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded text-xs font-bold">$140k - $180k</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 border-border-light dark:border-border-dark pt-4 sm:pt-0 sm:pl-4 sm:border-l shrink-0 z-10">
                                    <div className="flex flex-col items-center sm:items-end">
                                        <div className="relative flex items-center justify-center size-14">
                                            <svg className="transform -rotate-90 size-14">
                                                <circle className="text-border-light dark:text-border-dark" cx="28" cy="28" fill="transparent" r="24" stroke="currentColor" strokeWidth="4"></circle>
                                                <circle className="text-primary/80" cx="28" cy="28" fill="transparent" r="24" stroke="currentColor" strokeDasharray="150" strokeDashoffset="20" strokeWidth="4"></circle>
                                            </svg>
                                            <span className="absolute text-sm font-bold">92%</span>
                                        </div>
                                        <p className="text-xs text-primary/80 font-medium mt-1">Strong Match</p>
                                    </div>
                                    <button className="h-9 px-4 flex items-center justify-center rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-all shadow-md shadow-blue-500/20">
                                        Apply Now
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center mt-6 mb-8">
                            <button className="text-text-main-light dark:text-text-main-dark text-sm font-medium bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark px-6 py-3 rounded-lg hover:bg-background-light dark:hover:bg-background-dark transition-colors shadow-sm">
                                Load more jobs
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
