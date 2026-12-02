import { Link } from "react-router-dom"
import { Contacts } from "../data/contact"

export default function Contact()
{
    return(
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h1 className="inline-block text-3xl font-bold uppercase tracking-wide text-white border-b-2 border-indigo-500 pb-2 mb-8">
                CONTACT ME
            </h1>

            <p className="text-base md:text-lg text-gray-400 leading-relaxed mb-10 max-w-2xl">
                I am open to new job opportunities and projects. Feel free to contact me, and I will get back to you soon!
            </p>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                {
                    Contacts.map((c) => {
                        const Icon = c.icon;
                        
                        return (
                            <Link 
                                key={c.label}
                                to={c.href}
                                target={c.href.startsWith("http") ? "_blank" : undefined}
                                rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                                className="group flex items-center gap-4 rounded-xl border border-white/5 bg-gray-900/50 p-5 
                                           backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 
                                           hover:border-indigo-500/50 hover:bg-gray-800/50 hover:shadow-lg hover:shadow-indigo-600/20"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-300 transition-colors group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 group-hover:text-indigo-400">
                                    <Icon size={24} />
                                </div>
                                
                                <div className="flex flex-col overflow-hidden">
                                    <h2 className="text-sm font-medium text-gray-400 transition-colors group-hover:text-indigo-300">
                                        {c.label}
                                    </h2>
                                    <p className="truncate text-base font-semibold text-white">
                                        {c.value}
                                    </p>
                                </div>
                            </Link>
                        )
                    })
                }
            </div>
        </div>
    )
}