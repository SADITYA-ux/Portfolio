import { useEffect } from "react";
import { createPortal } from "react-dom";

type Project = {
    title: string;
    short: string;
    description: string;
    features: string[];
    github: string;
};

type ProjectDetailProp = {
    project: Project | null;
    onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProp)
{
    useEffect(() =>
    {
        const onKey = (e: KeyboardEvent) => 
        {
            if(e.key === "Escape")
            {
                onClose();
            }
        };

        document.addEventListener("keydown", onKey);

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () =>
        {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        }
    }, [onClose]);

    if(!project)
    {
        return createPortal(
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-gray-900/80 p-6 shadow-2xl backdrop-blur-xl">
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-4 right-4 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
                    >
                        Close
                    </button>
                    <h2 className="mt-8 text-center text-xl font-semibold text-white">No Project Found</h2>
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
                className="relative flex w-full max-w-2xl max-h-[85vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80 shadow-2xl backdrop-blur-xl transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between border-b border-white/10 p-6 pb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-white">{project.title}</h2>
                        <p className="mt-1 text-sm font-medium text-indigo-400">{project.short}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="close"
                        className="rounded-lg border border-white/10 bg-red-500/5 px-3 py-1.5 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-white-400"
                    >
                        Close
                    </button>
                </div>

                <div className="overflow-y-auto p-6">
                    <p className="text-gray-300 leading-relaxed mb-8">
                        {project.description}
                    </p>

                    <h3 className="mb-3 text-lg font-semibold text-white">Features</h3>
                    <ul className="mb-8 flex flex-col gap-2">
                        {project.features.map((f, index) => (
                            <li key={index} className="flex items-start gap-3 text-gray-400">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                                <span className="leading-relaxed">{f}</span>
                            </li>
                        ))}
                    </ul>

                    {project.github && (
                        <div className="mt-8 border-t border-white/10 pt-6">
                            <a 
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 hover:shadow-indigo-600/20"
                            >
                                View on GitHub &rarr;
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    )
}