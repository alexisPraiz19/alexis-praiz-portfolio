import Sidebar from "../_contact/SideBar"
import ProjectCard from "./ProjectCard"
import { projects } from "../../assets/data"
/---/

export default function Projects(){
    return(
        <main className="projects r-height_section r-flex" id="#">
            <Sidebar/>

            <div className="projects-content">
                {
                    projects.map(({ image, title, repo, demo, landing, description, tags }, index) => (
                        <ProjectCard
                            key         = { index }
                            image       = { image }
                            title       = { title }
                            repo        = { repo }
                            demo        = { demo }
                            landing     = { landing }
                            description = { description }
                            tags        = { tags }
                        />
                    ))
                }
            </div>
        </main>
    )
}