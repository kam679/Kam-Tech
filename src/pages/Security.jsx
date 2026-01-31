import { useNavigate } from 'react-router-dom';

const Security = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased min-h-screen">
            <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-slate-200 dark:border-slate-800">
                <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer hover:opacity-70 transition-opacity">
                    <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
                </button>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Security & Privacy</h2>
            </div>

            <div className="max-w-md mx-auto p-4">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-xl font-bold leading-tight mb-4">Security Measures</h2>

                <div className="grid grid-cols-1 gap-4">
                    {[
                        { icon: 'lock', title: 'Data Encryption', desc: 'We use TLS 1.2+ for data in transit and AES-256 for data at rest.' },
                        { icon: 'credit_card', title: 'Secure Payments', desc: 'Payments are processed via PCI-DSS compliant partners.' },
                        { icon: 'vpn_key', title: 'Secure API Access', desc: 'Strict authentication protocols ensure only authorized requests.' },
                        { icon: 'visibility', title: 'Activity Monitoring', desc: 'Continuous logging and 24/7 monitoring help us detect suspicious activity.' }
                    ].map((item, i) => (
                        <div key={i} className="flex flex-row items-start gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1b2327] p-5 shadow-sm">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20">
                                <span className="material-symbols-outlined text-primary">{item.icon}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <h2 className="text-slate-900 dark:text-white text-base font-bold leading-tight">{item.title}</h2>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Security;
