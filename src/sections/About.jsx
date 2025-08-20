import SectionTitle from "../components/SectionTitle"

export default function About(){
    return(
        <section className="about r-height_section animation-fadeIn_section" id="about">
            <SectionTitle title="Sobre mí"/>

            <div className="about-content r-padding_section r-flex">
                <figure className="about-content_figure r-box-shadow">
                    <div className="about-content_figure__content">
                        <img src="/alexis-praiz-portfolio/images/others/profile_photo.png" alt="foto de perfil" className="about-content_figure__image"/>
                        <figcaption className="about-content_figure__text r-title-style">PROGRAMADOR WEB</figcaption>
                    </div>
                </figure>

                <div className="about-content_texts">
                    <div className="about-content_texts__hero">
                        <header>
                            <h2 className="texts-hero_header__greeting r-title-style">Hola</h2>
                        
                            <div className="texts-hero_header__name">
                                <span>soy</span>
                                <strong className="r-title-style">Alexis Leonel Praiz</strong>
                            </div>

                            <div className="texts-hero-header_links">
                                <a href="#cv" className="link">Curriculum</a>
                                <a href="/" className="link">Proyectos</a>
                            </div>
                        </header>

                        <img src="/alexis-praiz-portfolio/images/others/profile_photo.png" alt="foto de perfil" className="about-content_texts__hero__image r-box-shadow"/>
                    </div>

                    <p className="about-content_texts_paragraph">
                        Programador autodidacta con sólidos conocimientos en desarrollo frontend, enfocado 
                        en HTML, CSS, JavaScript y React
                    </p>

                    <p className="about-content_texts_paragraph">
                        Mi objetivo es entregar soluciones robustas. 
                        Me enfoco en escribir código limpio, modular y escalable,
                        aplicando buenas prácticas.
                    </p>
                </div>
            </div>
        </section>                                                          
    )
}