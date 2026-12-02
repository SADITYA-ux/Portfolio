import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const Links = 
[
    { to : "/" , label : "Home"},
    { to : "/projects" , label : "Projects" },
    { to : "/skills" , label : "Skills" },
    { to : "/contact" , label : "Contact" },
    { to : "/experience" , label : "Experience" },
    { to : "/aboutme" , label : "About Me"}
]

export default function SideBar()
{
    const [open , setOpen] = useState(false);

    const closeOnMobile = () =>
    {
        if(window.innerWidth < 768)
        {
            setOpen(false);
        }
    }

    return(
        <div className="relative flex min-h-screen bg-gray-950 font-sans text-gray-50 overflow-hidden">
            
            <div className="pointer-events-none fixed -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[100px]" />
            <div className="pointer-events-none fixed top-[60%] -right-[10%] h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[100px]" />

            <button
                onClick = { () => setOpen(!open)}
                aria-label = "Toggle menu"
                className="fixed top-4 left-4 z-[1000] rounded-xl border border-white/10 bg-white/5 px-3.5 py-2
                           text-xl leading-none text-white shadow-lg backdrop-blur-md
                           transition-all hover:bg-white/10 active:scale-95"
            >
                { open ? "X" : "☰" }
            </button>

            { open && (
                <div
                    onClick = { () => setOpen(false) }
                    className="fixed inset-0 z-[998] bg-black/40 backdrop-blur-sm md:hidden"
                />
            )}

            <aside
                className={`fixed top-0 left-0 z-[999] h-screen w-64
                            border-r border-white/10 bg-gray-900/40 px-6 pt-20 pb-6 box-border
                            shadow-[4px_0_24px_rgba(0,0,0,0.2)] backdrop-blur-2xl
                            transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                            ${ open ? "translate-x-0" : "-translate-x-full" }`}
            >
                <nav className="flex flex-col gap-3">
                    { Links.map((link) => 
                    (
                        <NavLink
                            key = {link.to}
                            to = {link.to}
                            end = { link.to === "/" }
                            onClick = {closeOnMobile}
                            className={ ({ isActive }) =>
                                `relative block overflow-hidden rounded-xl px-4 py-3 text-[0.95rem] transition-all duration-300
                                 ${
                                    isActive
                                        ? "border border-indigo-400/30 bg-indigo-500/15 font-semibold text-indigo-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                                        : "border border-transparent text-gray-300 font-medium hover:bg-white/5 hover:text-white"
                                 }`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}

                    <a
                        href = "/CV.pdf"
                        target = "_blank"
                        rel="noopener noreferrer"
                        className="mt-4 block rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-4 py-3 text-center text-[0.95rem] font-semibold text-indigo-300 transition-all duration-300 hover:bg-indigo-500/20 hover:text-indigo-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                    >
                        My CV
                    </a>
                </nav>
            </aside>

            <main
              className={`relative z-10 min-w-0 flex-1 px-6 pt-20 pb-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "md:ml-64" : "ml-0"
              }`}
            >
              <Outlet />
            </main>
            
        </div> 
    )
}