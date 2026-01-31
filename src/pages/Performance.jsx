import { useNavigate } from 'react-router-dom';

const Performance = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased overflow-x-hidden transition-colors duration-200 min-h-screen">
            <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200 dark:border-slate-800">
                <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer transition-opacity hover:opacity-70">
                    <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
                </button>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Performance</h2>
            </div>

            <div className="max-w-md mx-auto p-4">
                <div className="flex items-center justify-between rounded-lg bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 p-3 shadow-sm mb-6">
                    <div className="flex items-center gap-3">
                        <div className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">All Systems Operational</span>
                    </div>
                </div>

                <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-4">Core Technologies</h3>

                <div className="flex flex-col gap-4">
                    {[
                        { icon: 'public', title: 'Global Speed (CDN)', desc: 'We cache content globally to ensure lightning-fast load times.' },
                        { icon: 'database', title: 'Data Efficiency', desc: 'Intelligent database indexing means your search results appear instantly.' },
                        { icon: 'sync_lock', title: 'Always Responsive', desc: 'Heavy lifting happens in the background, keeping the app smooth.' }
                    ].map((item, i) => (
                        <div key={i} className="flex flex-col gap-2 rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-slate-200 dark:border-slate-800/50">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                                <p className="text-slate-900 dark:text-white text-base font-bold leading-tight">{item.title}</p>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Performance;
