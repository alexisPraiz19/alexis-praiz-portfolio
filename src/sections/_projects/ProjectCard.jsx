import { IconGitHub, IconGoLink } from "../../assets/Icons"

export default function ProjectCard({ image, title, repo, demo, landing, description, tags }){
    return(
        <article className="projects-content__item r-box-shadow">
            <div className="image-container">
                <img src={ image } alt={`miniatura del proyecto "${title}"`} className="image-container_img"/>
                
                <div className="image-container_overlay r-flex">
                    <p className="image-container_overlay__description">{ description }</p>
                </div>
            </div>
        
            <div className="texts-container">
                <div className="texts-container_links r-flex">
                    <a href={ repo } target="_blank" rel="noopener noreferrer" title="ver repositorio" className="texts-container_links__link r-neon r-flex"> 
                        <IconGitHub/>
                        GitHub
                    </a>
        
                    <a href={ demo } target="_blank" rel="noopener noreferrer" title="ver sitio web" className="texts-container_links__link r-flex r-neon"> 
                        <IconGoLink/>
                        Demo
                    </a>
                </div>

                <h3 className="texts-container_title r-title-style">
                    { title }
                    { landing 
                        ? <span> landing page</span> 
                        : <span> multipage</span>
                    }
                </h3>

        
                <div className="texts-container_tags">
                    <div className="slider-track r-flex">
                        {tags.map((tag, index) => (
                            <small key={index} className="tag">{ tag }</small>
                        ))}
                        
                        {/* Duplicamos para animación infinita */}
                        {tags.map((tag, index) => (
                            <small key={index} className="tag">{ tag }</small>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    )
}