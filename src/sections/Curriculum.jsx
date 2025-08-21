import SectionTitle from "../components/SectionTitle"

export default function Curriculum(){
    return(
        <section className="curriculum r-height_section animation-fadeIn_section" id="cv">
            <SectionTitle title="Curriculum"/>

            <div className="curriculum-content r-flex">
                <a href="/alexis-praiz-portfolio/AlexisLeonel_Praiz_CV.pdf" download={true} rel="noopener noreferrer" className="curriculum-content_link" onClick={(e) => alert("El archivo se descargará automáticamente. Si no, haz clic derecho y selecciona 'Guardar enlace como...'")}>
                    Descargar
                </a>

                <object data="/alexis-praiz-portfolio/AlexisLeonel_Praiz_CV.pdf" type="application/pdf" className="curriculum-content_pdf r-scrollBar">
                    <p>Tu navegador no soporta la visualización de PDFs. <a href="/alexis-praiz-portfolio/AlexisLeonel_Praiz_CV.pdf" download={true} onClick={(e) => alert("El archivo se descargará automáticamente. Si no, haz clic derecho y selecciona 'Guardar enlace como...'")}>Descarga el PDF aquí</a>.</p>
                </object>
            </div>
        </section>
    )
}