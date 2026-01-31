import { useNavigate } from 'react-router-dom';

const Technology = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display antialiased selection:bg-primary selection:text-white">
            <div className="sticky top-0 z-50 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between border-b border-transparent dark:border-white/5 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95">
                <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Our Technology</h2>
            </div>

            <div className="flex-1 overflow-y-auto max-w-md mx-auto w-full p-4">
                <div className="flex flex-col gap-4">
                    {[
                        { icon: 'view_in_ar', title: 'Modular Design', desc: 'Just like building blocks, our system is made of independent parts.' },
                        { icon: 'cloud_sync', title: 'Infinite Scalability', desc: 'Whether it\'s 10 users or 10 million, our cloud engine grows instantly.' },
                        { icon: 'verified_user', title: 'Bank-Grade Protection', desc: 'Your data is encrypted from end-to-end with industry-leading standards.' }
                    ].map((feature, i) => (
                        <div key={i} className="flex gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-100 dark:border-white/5 items-start">
                            <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{feature.icon}</span>
                            </div>
                            <div className="flex flex-1 flex-col justify-center">
                                <p className="text-slate-900 dark:text-white text-base font-bold leading-normal">{feature.title}</p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed mt-1">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Technology;
