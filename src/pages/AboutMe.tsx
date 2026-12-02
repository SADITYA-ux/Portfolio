import { useEffect, useState } from "react";
import { Certificates, Degree } from "../data/myData";
import { Link } from "react-router-dom";

export default function AboutMe()
{
    const [portal, setPortal] = useState<(typeof Degree)[number] | null>(null);
    const [open, setOpen] = useState<(typeof Certificates)[number] | null>(null);

    useEffect(() => {
        if(!portal && !open) return;

        function handleKeyDown(e: KeyboardEvent)
        {
            if(e.key === "Escape")
            {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => 
        {
            window.removeEventListener("keydown", handleKeyDown);
        }
    }, [portal, open])

    function onClose()
    {
        setPortal(null);
        setOpen(null);
    }

    return(
        <div className="max-w-4xl mx-auto px-6 py-0">
            <h1 className="inline-block text-3xl font-bold uppercase tracking-wide text-white border-b-2 border-indigo-500 pb-2 mb-10">
                ABOUT ME
            </h1>

            <div className="flex flex-col gap-10">
                
                {/* Education Section */}
                <div>
                    <h2 className="text-2xl font-semibold text-indigo-400 mb-5">My Education</h2>
                    <div className="flex flex-col gap-4">
                        {Degree.map((d) => (
                            <button
                                key={d.id}
                                onClick={() => setPortal(d)}
                                className="group flex flex-row items-center justify-between text-left bg-gray-900/50 border border-white/5 rounded-xl p-5
                                           shadow-sm transition duration-300 backdrop-blur-sm
                                           hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20
                                           hover:border-indigo-500/50 hover:bg-gray-800/50"
                            >
                                <h2 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">
                                    {d.title}
                                </h2>
                                <span className="text-sm font-medium text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-full hidden sm:block">
                                    {d.Year}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Certificates Section */}
                <div>
                    <h2 className="text-2xl font-semibold text-indigo-400 mb-5">My Certificates</h2>
                    <div className="flex flex-col gap-4">
                        {Certificates.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => setOpen(c)}
                                className="group flex flex-row items-center justify-between text-left bg-gray-900/50 border border-white/5 rounded-xl p-5
                                           shadow-sm transition duration-300 backdrop-blur-sm
                                           hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20
                                           hover:border-indigo-500/50 hover:bg-gray-800/50"
                            >
                                <h2 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">
                                    {c.title}
                                </h2>
                                <span className="text-sm font-medium text-gray-400 hidden sm:block">
                                    {c.type}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Degree Modal */}
            {portal && (
                <div 
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity" 
                    onClick={onClose}
                >
                    <div 
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80 p-6 shadow-2xl backdrop-blur-xl transition-all"
                    >
                        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-4">
                            <h2 className="text-2xl font-bold text-white">Education Details</h2>
                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                            >
                                Close
                            </button>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                            <h3 className="text-xl font-semibold text-indigo-400">{portal.title}</h3>
                            <p className="text-gray-300"><span className="text-gray-500">Year:</span> {portal.Year}</p>
                            <p className="text-gray-300"><span className="text-gray-500">Grade:</span> {portal.grade}</p>
                            <p className="text-gray-300"><span className="text-gray-500">GPA:</span> {portal.GPA}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Certificate Modal */}
            {open && (
                <div 
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity" 
                    onClick={onClose}
                >
                    <div 
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80 p-6 shadow-2xl backdrop-blur-xl transition-all"
                    >
                        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-4">
                            <h2 className="text-2xl font-bold text-white">Certificate Details</h2>
                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                            >
                                Close
                            </button>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                            <h3 className="text-xl font-semibold text-indigo-400">{open.title}</h3>
                            <p className="text-gray-300">
                                {open.type} :{" "}
                                <Link 
                                    to={`/aboutme/${open.id}`} 
                                    className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
                                >
                                    {open.title}
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}