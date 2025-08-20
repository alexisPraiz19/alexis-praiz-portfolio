import { useState } from "react"
import SectionTitle from "../components/SectionTitle"
import { tech } from "../assets/data"
import Stars from "../components/Stars"
/---/

export default function Tech(){
    const [skill, setSkill] = useState("html");

    return(
        <section className="tech r-height_section animation-fadeIn_section" id="tech">
            <Stars/>
            <SectionTitle title="Tecnologías"/>

            <div className="tech-content r-padding_section">
                <article className="tech-content_article">
                    <h3 className="article-title r-title-style">Tecnologías</h3>

                    <ul className="article-list" onClick={(e) => {
                        const target = e.target;
                        if(target.tagName == "LI"){
                            setSkill(target.dataset.name);
                            Array.from(target.parentElement.children).forEach(item => item != target ? item.classList.remove("active") : item.classList.add("active"))
                        }}
                    }>
                        {
                            tech.logos.map(({URL_logo, tech_name}, index) => (
                                <li key={ index } className={`${index == 0 && "active"} article-list_item r-flex`} data-name={tech_name.toLocaleLowerCase()}>
                                    <img src={ URL_logo } alt={`${tech_name}-logo`}  className="r-box-shadow"/>
                                    <span>{ tech_name }</span>
                                </li>
                            ))
                        }
                    </ul>
                </article>

                <article className="tech-content_article r-box-shadow">
                    <h3 className="article-title r-title-style r-flex">Habilidades <span>(entre otras)</span></h3>

                    <ul className="article-list">
                        {
                            tech.skills[skill].map((skill, index) => (
                                <li key={ index } className="article-list_item r-flex">
                                    <span className="check-circle"></span>
                                    { skill }
                                </li>
                            ))
                        }
                    </ul>
                </article>
            </div>
        </section>
    )
}