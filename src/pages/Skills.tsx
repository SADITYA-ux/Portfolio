import { skillCategories } from "../data/skills";

export default function Skills()
{
    return(
        <div className="max-w-6xl mx-auto px-6 py-0">
            <h1 className="inline-block text-3xl font-bold uppercase tracking-wide text-white border-b-2 border-indigo-500 pb-2 mb-10">
                MY SKILLS
            </h1>

            <div className="flex flex-col gap-10">
                {
                    skillCategories.map((s) => (
                        <section key={s.title} className="flex flex-col gap-4">
                            
                            <h2 className="text-2xl font-semibold text-indigo-400">
                                {s.title}
                            </h2>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {s.skills.map(({ name, icon: Icon, color }) => (
                                    <div 
                                        key={name}
                                        className="group flex flex-col items-center justify-center gap-3 rounded-xl 
                                                   border border-white/5 bg-gray-900/50 p-6 backdrop-blur-sm
                                                   transition-all duration-300 hover:-translate-y-1 
                                                   hover:border-indigo-500/30 hover:bg-gray-800/50 hover:shadow-lg 
                                                   hover:shadow-indigo-600/10"
                                    >
                                        <div className="transition-transform duration-300 group-hover:scale-110">
                                            <Icon size={36} color={color} />
                                        </div>
                                        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                                            {name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))
                }
            </div>
        </div>
    )
}