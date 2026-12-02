import { useParams, Link } from "react-router-dom";
import { Certificates } from "../data/myData";

export default function CertificateViewer()
{
    const { id } = useParams();

    const certificate = Certificates.find(
        (item) => item.id === id
    );

    if(!certificate)
    {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <h2 className="text-2xl font-bold text-white mb-4">No Certificate Found</h2>
                <Link 
                    to="/aboutme" 
                    className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
                >
                    &larr; Back to About
                </Link>
            </div>
        )
    }

    return(
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col h-[calc(100vh-4rem)]">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">
                        {certificate.title}
                    </h1>
                    <p className="text-sm font-medium text-indigo-400">
                        {certificate.type}
                    </p>
                </div>
                
                <div className="flex gap-3">
                    <Link
                        to="/aboutme"
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-white/20"
                    >
                        &larr; Back
                    </Link>
                    <a
                        href={certificate.file}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
                    >
                        Open in New Tab 
                    </a>
                </div>
            </div>

            {/* Glass Container for Iframe */}
            <div className="flex-1 rounded-2xl border border-white/10 bg-gray-900/50 p-2 backdrop-blur-sm overflow-hidden shadow-2xl">
                <iframe
                    src={certificate.file}
                    title={certificate.title}
                    className="w-full h-full rounded-xl bg-white"
                />
            </div>
        </div>
    )
}