import { IconClose, IconBurger } from "../assets/Icons"

export default function Menu(){
    const links = [
        ["Proyectos", "#"],
        ["Sobre mí", "#about"],
        ["Tecnologías", "#tech"],
        ["Curriculum", "#cv"],
        ["Contacto", "#contact"]
    ];
    
    return(
        <header className="header r-flex">
            <h1 className="header-title r-title-style r-neon">Portfolio</h1>

            <nav className="header-menu r-flex">
                <button type="button" title="Cerrar menú" className="btn button-close r-button" onClick={(e) => e.target.parentElement.classList.toggle("show-menu")}>
                    <IconClose/>
                </button>

                {   links.map(([linkName, path], index) => (
                        <a href={path} className="header-menu_link r-neon">
                            { linkName }
                        </a>
                    ))
                }
            </nav>
                
            <button type="button" title="Abrir menú" className="btn button-open r-button" onClick={(e) => e.target.previousElementSibling.classList.toggle("show-menu")}>
                <IconBurger/>
            </button>
        </header>
    )
}