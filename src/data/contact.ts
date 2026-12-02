import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export interface ContactDetail
{
    label : string;
    value : string;
    href : string;
    icon : IconType;
}


export const Contacts : ContactDetail[] = 
[
    {
        label : "email",
        value : "sadityaadhikari@gmail.com",
        href : "mailto: sadiyaadhikari@gmail.com",
        icon : FaEnvelope
    },
    {
        label : "Github",
        value : "SADITYA-ux",
        href : "https://github.com/SADITYA-ux",
        icon : FaGithub
    },
        {
        label : "Linkedln",
        value : "Saditya Adhikari",
        href : "https://www.linkedin.com/in/saditya-adhikari-1756bb376/",
        icon : FaLinkedin
    }
] 