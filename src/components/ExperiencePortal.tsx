import { useEffect } from "react"
import { createPortal } from "react-dom";
import type { IconType } from "react-icons";

type Project = 
{
    id: string;
    company: string;
    role: string;
    period: string; 
    summary: string; 
    description: string; 
    responsibilities: string[];
    skills: { name: string; icon: IconType; color: string }[];
    projects: { name: string; description: string }[];
}

type ProjectDetailProp = 
{
    project : Project | null;
    onClose : () => void;
}

export default function ExperiencePortal({project , onClose} : ProjectDetailProp)
{
    useEffect(() => {
        const onKey = (e: KeyboardEvent) =>
        {
            if(e.key === "Escape")
            {
                onClose();
            }
        };
        document.addEventListener("keydown" , onKey);

        const preventOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return() =>
        {
            document.removeEventListener("keydown" , onKey);
            document.body.style.overflow = preventOverflow;
        }
    },[onClose])

    if(!project)
    {
        return createPortal(
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-gray-900/80 p-6 shadow-2xl backdrop-blur-xl">
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-4 right-4 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                    >
                        Close
                    </button>
                    <h2 className="mt-8 text-center text-xl font-semibold text-white">No Experience Found</h2>
                </div>
            </div>,
            document.body
        )
    }

    return createPortal(
        <div 
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity" 
            onClick={onClose}
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full max-w-2xl max-h-[85vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80 shadow-2xl backdrop-blur-xl transition-all"
            >
                {/* Header */}
                <div className="flex items-start justify-between border-b border-white/10 p-6 pb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-white">{project.company}</h2>
                        <p className="mt-1 text-sm font-medium text-indigo-400">
                            {project.role} <span className="text-gray-500 mx-2">•</span> {project.period}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                    >
                        Close
                    </button>
                </div>

                {/* Scrollable Body */}
                <div className="overflow-y-auto p-6">
                    <p className="text-sm font-medium text-gray-300 leading-relaxed mb-2">
                        {project.summary}
                    </p>
                    <p className="text-gray-400 leading-relaxed mb-8">
                        {project.description}
                    </p>

                    <h3 className="mb-3 text-lg font-semibold text-white">Key Responsibilities</h3>
                    <ul className="mb-8 flex flex-col gap-2">
                        {project.responsibilities.map((r, index) => (
                            <li key={index} className="flex items-start gap-3 text-gray-400">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                                <span className="leading-relaxed">{r}</span>
                            </li>
                        ))}
                    </ul>

                    <h3 className="mb-3 text-lg font-semibold text-white">Technologies Used</h3>
                    <div className="mb-8 flex flex-wrap gap-3">
                        {project.skills.map(({ name, icon: Icon, color }) => (
                            <div 
                                key={name} 
                                className="group flex items-center gap-2 rounded-lg border border-white/5 bg-gray-900/50 px-3 py-2 backdrop-blur-sm transition hover:border-indigo-500/30 hover:bg-gray-800/50"
                                title={name}
                            >
                                <Icon size={20} color={color} />
                                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                                    {name}
                                </span>
                            </div>
                        ))}
                    </div>

                    <h3 className="mb-3 text-lg font-semibold text-white">Key Projects</h3>
                    <div className="flex flex-col gap-4">
                        {project.projects.map(({ name, description }) => (
                            <div key={name} className="rounded-xl border border-white/5 bg-gray-900/50 p-4">
                                <h4 className="text-md font-semibold text-indigo-300 mb-1">{name}</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    )
}