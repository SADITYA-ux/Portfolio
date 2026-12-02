import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import SideBar from "./components/Sidebar";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import AboutMe from "./pages/AboutMe";
import CertificateViewer from "./components/CertificateView";

export default function App()
{
  return(
    <div>
        <Routes>
          <Route element = {<SideBar/>}>
            <Route path = "/" element = {<Home/>} />
            <Route path = "/projects" element = {<Projects/>} />
            <Route path = "/contact" element = {<Contact/>} />
            <Route path = "/skills" element = {<Skills/>} />
            <Route path = "/contact" element = {<Contact/>} />
            <Route path = "/experience" element = {<Experience/>} />
            <Route path = "/aboutme" element = {<AboutMe/>} />
            <Route path = "/aboutme/:id" element = {<CertificateViewer/>} />
          </Route>
        </Routes>
    </div>
  )
}