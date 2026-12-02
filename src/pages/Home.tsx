import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";

export default function App()
{
    const featured = projects.filter((p) => p.featured).slice(0, 3);

    return(
        <main className="flex flex-col">
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-left pt-10 pb-10 px-6  text-center">
                <div className="max-w-3xl">
                    <h2 className="text-xl md:text-2xl text-gray-400 mb-2 font-medium">
                        Hello I am
                    </h2>
                    
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
                        SADITYA ADHIKARI
                    </h1>
                    
                    <h2 className="text-xl md:text-2xl font-semibold text-indigo-400 mb-6">
                        A Full-stack developer : React, Node.js, PostgreSQL
                    </h2>
                    
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed mb-10">
                        I'm a Full Stack Developer with a passion for building websites. Ever since I was a kid, I was fascinated
                        by web design, especially gaming websites. What started as a childhood interest in games eventually grew
                        into a passion for creating and developing web applications.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        to="/projects"
                        className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 hover:shadow-indigo-600/20"
                    >
                        View Projects
                    </Link>

                    <Link
                        to="/contact"
                        className="rounded-lg border border-gray-700 bg-gray-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 hover:border-gray-600"
                    >
                        Contacts
                    </Link>
                </div>
            </section>

            {/* Featured Projects Section */}
            <section className="flex flex-col items-center justify-center px-6 py-16 border-t border-gray-900">
                <div className="text-center mb-10">
                    <h2 className="text-2xl font-bold mb-4">Want to see more?</h2>
                    <Link
                        to="/projects"
                        className="inline-block text-indigo-400 hover:text-indigo-300 font-medium underline underline-offset-4"
                    >
                        See All Projects &rarr;
                    </Link>
                </div>

                <div className="w-full max-w-5xl grid gap-5 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
                    {featured.map((f) => (
                        <Link
                            key={f.id}
                            to="/projects"
                            className="group flex flex-col bg-gray-900/50 border border-white/5 rounded-xl p-5 text-left
                                       shadow-sm transition duration-300 backdrop-blur-sm
                                       hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20
                                       hover:border-indigo-500/50 hover:bg-gray-800/50"
                        >
                            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                                {f.title}
                            </h3>
                            
                            <p className="text-sm leading-relaxed text-gray-400 mb-4 flex-1">
                                {f.short}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {f.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="text-[0.72rem] font-medium tracking-wide
                                                   text-indigo-300 bg-indigo-500/10 border border-indigo-500/30
                                                   rounded-full px-2.5 py-0.5"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Skills Preview Section */}
            <section className="flex flex-col items-center justify-center px-6 py-16 border-t border-gray-900">
                <div className="text-center mb-10">
                    <h2 className="text-2xl font-bold mb-4">My Toolkit</h2>
                    <Link
                        to="/skills"
                        className="inline-block text-indigo-400 hover:text-indigo-300 font-medium underline underline-offset-4"
                    >
                        See All Skills &rarr;
                    </Link>
                </div>

                <div className="w-full max-w-5xl grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {skillCategories.map((s) => (
                        <Link
                            key={s.title}
                            to="/skills"
                            className="group flex items-center justify-center bg-gray-900/50 border border-white/5 rounded-xl p-8 text-center
                                       shadow-sm transition duration-300 backdrop-blur-sm
                                       hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-600/20
                                       hover:border-indigo-500/50 hover:bg-gray-800/50"
                        >
                            <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                                {s.title}
                            </h3>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}