export default function SectionTitle({ title }){
    return(
        <div className="r-section_title r-flex r-title-style">
            <div className="r-section_title__line line_left"></div>
            <h2 className="title r-neon">{ title }</h2>
            <div className="r-section_title__line line_right"></div>
        </div>
    )
}