import { useState } from "react";
import { experiences } from "../data/experience";
import ExperriencePortal from "../components/ExperiencePortal";

export default function Experience()
{
    const [choose, setChoose] = useState<(typeof experiences)[number] | null>(null);

    return(
        <div className="max-w-6xl mx-auto px-6 py-12">
            <h1 className="inline-block text-3xl font-bold uppercase tracking-wide text-white border-b-2 border-indigo-500 pb-2 mb-10">
                MY EXPERIENCE
            </h1>

            <div className="flex flex-col gap-5">
                {
                    experiences.map((e) => (
                        <button
                            key={e.id}
                            type="button"
                            onClick={() => setChoose(e)}
                            className="group flex flex-col text-left bg-gray-900/50 border border-white/5 rounded-xl p-6
                                       shadow-sm transition duration-300 backdrop-blur-sm
                                       hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20
                                       hover:border-indigo-500/50 hover:bg-gray-800/50"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h2 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                                    {e.role}
                                </h2>
                                <span className="text-sm font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mt-2 sm:mt-0">
                                    {e.period}
                                </span>
                            </div>
                            
                            <h3 className="text-lg font-semibold text-gray-300 mb-3">
                                {e.company}
                            </h3>

                            <p className="text-sm leading-relaxed text-gray-400">
                                {e.summary}
                            </p>
                        </button>
                    ))
                }
            </div>
            
            {choose && (
                <ExperriencePortal project={choose} onClose={() => setChoose(null)} />
            )}
        </div>
    )
}