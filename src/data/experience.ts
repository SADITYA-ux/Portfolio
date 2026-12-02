import type { IconType } from "react-icons";
import { FaCode } from "react-icons/fa";
import { SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiJsonwebtokens, SiNodedotjs, SiPostgresql, SiPostman, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";

export interface ExperienceItems 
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

export const experiences : ExperienceItems[] = 
[
    {
        id: "channakyasoft",
        company: "Channakya Software",
        role: "FullStack Intern",
        period: "Jul 2026 – Oct 2026 · 3 months",
        summary: "Full-stack development intern building features across the frontend and backend of web applications.",
        description:
            "Channakya Software provides specialized software solutions for financial cooperatives, banking, hospitality, retail, and enterprise operations. I joined as a full-stack developer intern, working on task managment system where i helped team with different frontend and backend tasks.",
        responsibilities: [
                        "Built the database backend including schemas, controller, routes, tokens etc",
                        "Built reusable React components for the dashboard.",
                        "Fixed UI bugs and improved mobile responsiveness.",
                        "Testing of diffrent function of the software"
                        ],
        skills: [
                { name: "HTML", icon: SiHtml5, color: "#E34F26" },
                { name: "CSS", icon: SiCss, color: "#1572B6" },
                { name: "Typescript", icon: SiTypescript, color: "#F7DF1E" },
                { name: "React", icon: SiReact, color: "#61DAFB" },
                { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
                { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
                { name: "Express", icon: SiExpress, color: "#ffffff" },
                { name : "RestAPI" , icon : FaCode , color: "#00A98F" },
                { name : "JWT" , icon : SiJsonwebtokens , color : "#D63AFF"},
                { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
                { name: "Git", icon: SiGit, color: "#F05032" },
                { name: "GitHub", icon: SiGithub, color: "#ffffff" },
                { name: "Postman", icon: SiPostman, color: "#FF6C37" },
        ],
        projects: [
            {
                name: "Task Managment System",
                description: "Made Schema,Controller,Tokens,middleware,common components,Ui fixes,and testing of system",
            },
        ],
    }
] 