import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="flex flex-col items-center">
                {/* Hero Section */}
                <section className="w-full max-w-7xl px-6 lg:px-10 xl:px-40 py-12 lg:py-20 relative">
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
                                <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
                                    <Link href="/signup" className="flex h-12 min-w-[120px] cursor-pointer items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-600 hover:shadow-blue-500/30 transition-all animate-subtle-pulse">
                                        <span className="truncate">Start Free Trial</span>
                                    </Link>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-text-sub-light dark:text-text-sub-dark animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
                                    <div className="flex -space-x-2">
                                        <div className="h-8 w-8 rounded-full border-2 border-white dark:border-surface-dark bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAI_-eabsKe9m_-08qIxR59Q_4SHqFzu5dQjky7Udi9lNBEyf76SjjQpuvE2gpUoUyOxBU-dfeAVNN82JJrFlWMXAwwT6eKs_f-AnpabZk9K2IDH1UlPNE4KRe6NHJ6BADjpgjtdDMLuyaYkUR0gFbu5Ows2cEObtiAz446kne0Ztz30j2TlRpjo1bTVTUNG74K1RcOo2tYL32paeE3RU0m4XosmmaMSkjpS_KM6tw3faAtpUQJuHFtGX3f3tVUdrjJFLg8gs0LL-E")' }}></div>
                                        <div className="h-8 w-8 rounded-full border-2 border-white dark:border-surface-dark bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBYXjnpe5zhG22yjxQcojxnJAffrkFWeOEkq6ik3F7l50IRVtnH0PCzGLeD8ddyuqhUtDK56Sgi9ZBk-oNksD7pNyMQt3pF52MHsmQ38FCEY_ShgfFlfcSI-ImoGrk1g6K3jG0CILBJOVo2xfe3PgFUPWc85d9uCfj7Af2hy6O0XA8dYQqV1xOYGLqd_3Q7yQz7ynr6jZlFtRh1rtd68GmyZFXvA-F_Gl8SwUww9vX4bEpc4AS7wMQJY5JASnFakk9oL-ImMYep_s")' }}></div>
                                        <div className="h-8 w-8 rounded-full border-2 border-white dark:border-surface-dark bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcUSR9XwJhxoIEsh5asRDZzR0MDm3I78ws1uyWTxxH3Dw_wLKqmTCr-vkJOdLLhV_pS95v8GF-fhDvT0h6U0h19BnHPYCH8O8ANuZ4ZaDqR6c-tz6YcSZ621xJN7mNOzDHYYUimNY1Y9BX4V03td3f8huxRYskbOlKkovyxVJmFE12uT9ePej-Bk-27eDQKfabXrmdCFPTgyJ4DKJjXI8goDoR_D9zM_YlcSsiR5YbAxuw6VPUTlHyCGgOpb6iNW8btpvGOsbtLHk")' }}></div>
                                    </div>
                                    <p>Trusted by 10,000+ job seekers</p>
                                </div>
                            </div>
                            <div className="flex-1 w-full lg:w-auto animate-fade-in-up" style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}>
                                <div className="flex-1 w-full lg:w-auto animate-fade-in-up" style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}>
                                    <div className="relative w-full aspect-[4/3] rounded-2xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-2xl overflow-hidden group hover:shadow-primary/20 transition-all duration-500">
                                        {/* Mockup Top Bar */}
                                        <div className="h-10 border-b border-border-light dark:border-border-dark bg-gray-50/50 dark:bg-gray-900/50 flex items-center px-4 justify-between">
                                            <div className="flex gap-1.5">
                                                <div className="size-2.5 rounded-full bg-red-400"></div>
                                                <div className="size-2.5 rounded-full bg-orange-400"></div>
                                                <div className="size-2.5 rounded-full bg-green-400"></div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="h-4 w-24 rounded-full bg-border-light dark:bg-border-dark opacity-50"></div>
                                            </div>
                                        </div>

                                        <div className="flex h-[calc(100%-40px)]">
                                            {/* Mockup Sidebar */}
                                            <div className="w-16 sm:w-20 border-r border-border-light dark:border-border-dark flex flex-col items-center py-4 gap-6 opacity-60">
                                                <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-lg">dashboard</span>
                                                </div>
                                                <div className="size-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors">
                                                    <span className="material-symbols-outlined text-lg">description</span>
                                                </div>
                                                <div className="size-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors text-primary font-bold bg-primary/20">
                                                    <span className="material-symbols-outlined text-lg">smart_toy</span>
                                                </div>
                                                <div className="size-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors">
                                                    <span className="material-symbols-outlined text-lg">settings</span>
                                                </div>
                                            </div>

                                            {/* Mockup Main Content */}
                                            <div className="flex-1 p-4 sm:p-6 flex flex-col gap-4 overflow-hidden">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex flex-col gap-1">
                                                        <div className="h-4 w-32 bg-text-main-light/10 dark:bg-text-main-dark/10 rounded"></div>
                                                        <div className="h-3 w-48 bg-text-sub-light/10 dark:bg-text-sub-dark/10 rounded"></div>
                                                    </div>
                                                    <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-[10px] font-bold rounded-full animate-pulse uppercase tracking-wider">Bot Active</div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-3 mb-2">
                                                    <div className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-gray-50/50 dark:bg-gray-900/50 flex flex-col gap-1">
                                                        <div className="text-[10px] uppercase text-text-sub-light dark:text-text-sub-dark font-bold">Applications</div>
                                                        <div className="text-xl font-black text-primary">127</div>
                                                    </div>
                                                    <div className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-gray-50/50 dark:bg-gray-900/50 flex flex-col gap-1">
                                                        <div className="text-[10px] uppercase text-text-sub-light dark:text-text-sub-dark font-bold">Interviews</div>
                                                        <div className="text-xl font-black text-green-500">12</div>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col gap-3">
                                                    {[
                                                        { logo: 'G', company: 'Google', role: 'Frontend Engineer', color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
                                                        { logo: 'M', company: 'Meta', role: 'Software Engineer II', color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
                                                        { logo: 'A', company: 'Amazon', role: 'Product Manager', color: 'text-orange-500 bg-orange-50 dark:bg-orange-900/20' }
                                                    ].map((job, i) => (
                                                        <div key={i} className="group/row flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all duration-300">
                                                            <div className="flex items-center gap-3">
                                                                <div className={`size-8 rounded-full flex items-center justify-center font-bold text-xs ${job.color}`}>{job.logo}</div>
                                                                <div className="flex flex-col gap-0.5">
                                                                    <div className="text-xs font-bold">{job.company}</div>
                                                                    <div className="text-[10px] text-text-sub-light dark:text-text-sub-dark">{job.role}</div>
                                                                </div>
                                                            </div>
                                                            <div className="px-2 py-0.5 bg-primary/10 text-primary text-[8px] font-black rounded uppercase tracking-tighter">Applied</div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* AI Insight Box */}
                                                <div className="mt-auto p-3 rounded-xl bg-primary text-white flex flex-col gap-1 shadow-lg shadow-primary/20 animate-float-slow">
                                                    <div className="flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-xs">auto_awesome</span>
                                                        <span className="text-[10px] font-black uppercase tracking-widest">AI Insight</span>
                                                    </div>
                                                    <p className="text-[10px] font-medium leading-tight opacity-90">Resume tailored for Google. Match score: 94%</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Overlay Gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="w-full bg-surface-light dark:bg-surface-dark py-16 lg:py-24 border-y border-border-light dark:border-border-dark relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full"></div>
                    <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-40 flex flex-col gap-12 relative z-10">
                        <div className="flex flex-col gap-4 max-w-2xl">
                            <h2 className="text-3xl font-bold leading-tight text-text-main-light dark:text-text-main-dark sm:text-4xl">
                                Why trust your job search to AI?
                            </h2>
                            <p className="text-lg text-text-sub-light dark:text-text-sub-dark leading-relaxed">
                                Our technology maximizes your chances of getting hired by navigating complex hiring systems efficiently and presenting you in the best light.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="group flex flex-col gap-4 rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-6 transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>description</span>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-xl font-bold text-text-main-light dark:text-text-main-dark">ATS Optimization</h3>
                                    <p className="text-text-sub-light dark:text-text-sub-dark leading-relaxed">
                                        We tailor your resume keywords for every single application to pass screening bots and reach human recruiters.
                                    </p>
                                </div>
                            </div>
                            <div className="group flex flex-col gap-4 rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-6 transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>track_changes</span>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-xl font-bold text-text-main-light dark:text-text-main-dark">Smart Matching</h3>
                                    <p className="text-text-sub-light dark:text-text-sub-dark leading-relaxed">
                                        Our algorithm learns your preferences to find jobs that truly match your skills, culture fit, and salary expectations.
                                    </p>
                                </div>
                            </div>
                            <div className="group flex flex-col gap-4 rounded-xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-6 transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
                                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>schedule</span>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-xl font-bold text-text-main-light dark:text-text-main-dark">24/7 Application</h3>
                                    <p className="text-text-sub-light dark:text-text-sub-dark leading-relaxed">
                                        The bot works while you sleep, ensuring you're one of the first applicants for new postings, maximizing visibility.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="w-full max-w-7xl px-6 lg:px-10 xl:px-40 py-16 lg:py-24">
                    <div className="flex flex-col gap-10">
                        <div className="flex flex-col items-center text-center gap-4">
                            <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider animate-bounce" style={{ animationDuration: '4s' }}>Simple Process</div>
                            <h2 className="text-3xl font-bold leading-tight text-text-main-light dark:text-text-main-dark sm:text-4xl">How it works</h2>
                            <p className="max-w-2xl text-text-sub-light dark:text-text-sub-dark">Get set up in less than 5 minutes and let the AI handle the rest.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="relative flex flex-col gap-4 p-6 rounded-xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:shadow-lg transition-all hover:-translate-y-2 duration-300 z-10">
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md animate-pulse">1</div>
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>account_circle</span>
                                </div>
                                <h3 className="text-lg font-bold text-text-main-light dark:text-text-main-dark">Connect Profile</h3>
                                <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Upload your resume and link your LinkedIn profile securely to build your digital persona.</p>
                            </div>
                            <div className="relative flex flex-col gap-4 p-6 rounded-xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:shadow-lg transition-all hover:-translate-y-2 duration-300 delay-75 z-10">
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md animate-pulse">2</div>
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>tune</span>
                                </div>
                                <h3 className="text-lg font-bold text-text-main-light dark:text-text-main-dark">Set Preferences</h3>
                                <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Define your desired role, salary expectations, remote options, and preferred industries.</p>
                            </div>
                            <div className="relative flex flex-col gap-4 p-6 rounded-xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:shadow-lg transition-all hover:-translate-y-2 duration-300 delay-100 z-10">
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md animate-pulse">3</div>
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>travel_explore</span>
                                </div>
                                <h3 className="text-lg font-bold text-text-main-light dark:text-text-main-dark">AI Searches</h3>
                                <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Our AI scans thousands of job boards, customizes your application, and applies instantly.</p>
                            </div>
                            <div className="relative flex flex-col gap-4 p-6 rounded-xl bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm hover:shadow-lg transition-all hover:-translate-y-2 duration-300 delay-150 z-10">
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md animate-pulse">4</div>
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined" style={{ fontSize: '40px' }}>assignment_turned_in</span>
                                </div>
                                <h3 className="text-lg font-bold text-text-main-light dark:text-text-main-dark">Track Success</h3>
                                <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Monitor your applications and responses in real-time through your personalized dashboard.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="w-full bg-surface-light dark:bg-surface-dark py-16 lg:py-24 border-y border-border-light dark:border-border-dark">
                    <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-40">
                        <div className="flex flex-col items-center text-center gap-4 mb-12">
                            <h2 className="text-3xl font-bold leading-tight text-text-main-light dark:text-text-main-dark sm:text-4xl">Simple, transparent pricing</h2>
                            <p className="max-w-2xl text-text-sub-light dark:text-text-sub-dark">Choose the plan that works best for your job search goals.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="flex flex-col p-8 rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                                <h3 className="text-xl font-bold mb-2">Starter</h3>
                                <div className="text-4xl font-black text-primary mb-4">$0<span className="text-lg font-normal text-text-sub-light">/mo</span></div>
                                <p className="text-text-sub-light dark:text-text-sub-dark mb-6">Perfect for trying out the platform.</p>
                                <ul className="flex flex-col gap-3 mb-8 flex-1">
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> 10 applications/month</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Basic resume optimization</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Email support</li>
                                </ul>
                                <Link href="/signup" className="w-full py-3 text-center rounded-lg border border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">Get Started</Link>
                            </div>
                            <div className="flex flex-col p-8 rounded-2xl border-2 border-primary bg-background-light dark:bg-background-dark relative">
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">MOST POPULAR</div>
                                <h3 className="text-xl font-bold mb-2">Pro</h3>
                                <div className="text-4xl font-black text-primary mb-4">$29<span className="text-lg font-normal text-text-sub-light">/mo</span></div>
                                <p className="text-text-sub-light dark:text-text-sub-dark mb-6">For serious job seekers.</p>
                                <ul className="flex flex-col gap-3 mb-8 flex-1">
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Unlimited applications</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> AI resume tailoring</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Priority matching</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Analytics dashboard</li>
                                </ul>
                                <Link href="/signup" className="w-full py-3 text-center rounded-lg bg-primary text-white font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20">Start Free Trial</Link>
                            </div>
                            <div className="flex flex-col p-8 rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                                <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                                <div className="text-4xl font-black text-primary mb-4">Custom</div>
                                <p className="text-text-sub-light dark:text-text-sub-dark mb-6">For teams and agencies.</p>
                                <ul className="flex flex-col gap-3 mb-8 flex-1">
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Everything in Pro</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Team management</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> API access</li>
                                    <li className="flex items-center gap-2 text-sm"><span className="text-green-500">✓</span> Dedicated support</li>
                                </ul>
                                <Link href="#contact" className="w-full py-3 text-center rounded-lg border border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">Contact Sales</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Success Stories Section */}
                <section id="success-stories" className="w-full max-w-7xl px-6 lg:px-10 xl:px-40 py-16 lg:py-24">
                    <div className="flex flex-col items-center text-center gap-4 mb-12">
                        <h2 className="text-3xl font-bold leading-tight text-text-main-light dark:text-text-main-dark sm:text-4xl">Success Stories</h2>
                        <p className="max-w-2xl text-text-sub-light dark:text-text-sub-dark">See how Smart Resume has helped job seekers land their dream roles.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex flex-col p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAI_-eabsKe9m_-08qIxR59Q_4SHqFzu5dQjky7Udi9lNBEyf76SjjQpuvE2gpUoUyOxBU-dfeAVNN82JJrFlWMXAwwT6eKs_f-AnpabZk9K2IDH1UlPNE4KRe6NHJ6BADjpgjtdDMLuyaYkUR0gFbu5Ows2cEObtiAz446kne0Ztz30j2TlRpjo1bTVTUNG74K1RcOo2tYL32paeE3RU0m4XosmmaMSkjpS_KM6tw3faAtpUQJuHFtGX3f3tVUdrjJFLg8gs0LL-E")' }}></div>
                                <div>
                                    <h4 className="font-bold">Sarah Chen</h4>
                                    <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Software Engineer @ Google</p>
                                </div>
                            </div>
                            <p className="text-text-sub-light dark:text-text-sub-dark italic">"Smart Resume sent out 200+ applications while I focused on interview prep. Landed my dream job in 3 weeks!"</p>
                        </div>
                        <div className="flex flex-col p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBYXjnpe5zhG22yjxQcojxnJAffrkFWeOEkq6ik3F7l50IRVtnH0PCzGLeD8ddyuqhUtDK56Sgi9ZBk-oNksD7pNyMQt3pF52MHsmQ38FCEY_ShgfFlfcSI-ImoGrk1g6K3jG0CILBJOVo2xfe3PgFUPWc85d9uCfj7Af2hy6O0XA8dYQqV1xOYGLqd_3Q7yQz7ynr6jZlFtRh1rtd68GmyZFXvA-F_Gl8SwUww9vX4bEpc4AS7wMQJY5JASnFakk9oL-ImMYep_s")' }}></div>
                                <div>
                                    <h4 className="font-bold">Marcus Johnson</h4>
                                    <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Product Manager @ Meta</p>
                                </div>
                            </div>
                            <p className="text-text-sub-light dark:text-text-sub-dark italic">"The AI tailored my resume perfectly for each role. My interview rate went from 2% to 15%!"</p>
                        </div>
                        <div className="flex flex-col p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gray-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcUSR9XwJhxoIEsh5asRDZzR0MDm3I78ws1uyWTxxH3Dw_wLKqmTCr-vkJOdLLhV_pS95v8GF-fhDvT0h6U0h19BnHPYCH8O8ANuZ4ZaDqR6c-tz6YcSZ621xJN7mNOzDHYYUimNY1Y9BX4V03td3f8huxRYskbOlKkovyxVJmFE12uT9ePej-Bk-27eDQKfabXrmdCFPTgyJ4DKJjXI8goDoR_D9zM_YlcSsiR5YbAxuw6VPUTlHyCGgOpb6iNW8btpvGOsbtLHk")' }}></div>
                                <div>
                                    <h4 className="font-bold">Emily Rodriguez</h4>
                                    <p className="text-sm text-text-sub-light dark:text-text-sub-dark">Data Scientist @ Netflix</p>
                                </div>
                            </div>
                            <p className="text-text-sub-light dark:text-text-sub-dark italic">"As a career changer, I needed help breaking into tech. Smart Resume made it possible!"</p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="w-full px-6 lg:px-10 xl:px-40 pb-20 pt-10">
                    <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center shadow-2xl lg:px-12 group hover:shadow-blue-500/40 transition-shadow duration-500">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] rounded-full bg-white blur-[100px] animate-float"></div>
                            <div className="absolute bottom-[-50%] right-[-20%] w-[500px] h-[500px] rounded-full bg-white blur-[100px] animate-float-delayed"></div>
                        </div>
                        <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl mx-auto">
                            <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl animate-fade-in-up">
                                Ready to land your dream job?
                            </h2>
                            <p className="text-lg font-medium text-blue-100 max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
                                Join thousands of professionals who have automated their job search. Start your 7-day free trial today.
                            </p>
                            <div className="flex flex-col w-full sm:flex-row gap-4 justify-center mt-4 animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
                                <Link href="/signup" className="flex h-12 items-center justify-center rounded-lg bg-white px-8 text-base font-bold text-primary shadow-lg transition-transform hover:scale-105 animate-subtle-pulse">
                                    Start Free Trial
                                </Link>
                                <Link href="#contact" className="flex h-12 items-center justify-center rounded-lg border border-white/30 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20">
                                    Contact Sales
                                </Link>
                            </div>
                            <p className="text-sm text-blue-200 mt-2">No credit card required</p>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="w-full max-w-7xl px-6 lg:px-10 xl:px-40 py-16 lg:py-24">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold leading-tight text-text-main-light dark:text-text-main-dark sm:text-4xl mb-4">Get in touch</h2>
                            <p className="text-text-sub-light dark:text-text-sub-dark mb-8">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary">mail</span>
                                    <span>support@autoapply.ai</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary">location_on</span>
                                    <span>San Francisco, CA</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <form className="flex flex-col gap-4">
                                <input type="text" placeholder="Your Name" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
                                <input type="email" placeholder="Your Email" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
                                <textarea placeholder="Your Message" rows={4} className="w-full rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"></textarea>
                                <button type="submit" className="w-full py-3 rounded-lg bg-primary text-white font-bold hover:bg-blue-600 transition-all">Send Message</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="w-full bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark py-12 px-6 lg:px-10 xl:px-40">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                        <div className="col-span-2 lg:col-span-2">
                            <div className="flex items-center gap-2 text-primary mb-4">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>rocket_launch</span>
                                <span className="text-lg font-bold text-text-main-light dark:text-text-main-dark">Smart Resume</span>
                            </div>
                            <p className="text-sm text-text-sub-light dark:text-text-sub-dark max-w-xs mb-6">
                                Automating the job hunt so you can focus on preparing for the interviews that matter.
                            </p>
                            <div className="flex gap-4">
                                <a className="text-text-sub-light hover:text-primary dark:text-text-sub-dark dark:hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
                                <a className="text-text-sub-light hover:text-primary dark:text-text-sub-dark dark:hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">chat</span></a>
                                <a className="text-text-sub-light hover:text-primary dark:text-text-sub-dark dark:hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">rss_feed</span></a>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-text-main-light dark:text-text-main-dark">Product</h4>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#features">Features</a>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#pricing">Pricing</a>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#success-stories">Success Stories</a>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-text-main-light dark:text-text-main-dark">Company</h4>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#">About Us</a>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#">Careers</a>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#">Blog</a>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-text-main-light dark:text-text-main-dark">Support</h4>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#">Help Center</a>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#">Terms of Service</a>
                            <a className="text-sm text-text-sub-light hover:text-primary dark:text-text-sub-dark transition-colors" href="#">Privacy Policy</a>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-border-light dark:border-border-dark flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-text-sub-light dark:text-text-sub-dark">© 2024 Smart Resume. All rights reserved.</p>
                        <div className="flex gap-6">
                            <span className="text-sm text-text-sub-light dark:text-text-sub-dark">English (US)</span>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
