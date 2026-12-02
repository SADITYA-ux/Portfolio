import { projects } from "../data/projects.ts";
import { useState } from "react";
import ProjectDetail from "../components/ProjectDetail.tsx";

export default function Projects()
{
    const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

    return(
        <div className="max-w-6xl mx-auto py-6 px-4">
            <h1 className="inline-block text-3xl font-bold uppercase tracking-wide text-white border-b-2 border-indigo-500 pb-2 mb-8">
                MY PROJECTS
            </h1>

            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
                {
                    projects.map((a) => (
                        <button
                            key = {a.id}
                            type = "button"
                            onClick = {() => setSelected(a)}
                            className="group flex flex-col bg-gray-900/50 border border-white/5 rounded-xl p-5 text-left
                                       shadow-sm transition duration-300 backdrop-blur-sm
                                       hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20
                                       hover:border-indigo-500/50 hover:bg-gray-800/50"
                        >
                            <h2 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                                {a.title}
                            </h2>

                            <p className="text-sm leading-relaxed text-gray-400 mb-4 flex-1">
                                {a.short}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {a.tech.map( (b) => (
                                    <span
                                        key = {b}
                                        className="text-[0.72rem] font-medium tracking-wide
                                                   text-indigo-300 bg-indigo-500/10 border border-indigo-500/30
                                                   rounded-full px-2.5 py-0.5"
                                    >
                                        {b}
                                    </span>
                                ))}
                            </div>
                        </button>
                    ))
                }
            </div>    

            {selected && (
                <ProjectDetail project = {selected} onClose = {() => setSelected(null) }/>
            )}
        </div>
    )
}