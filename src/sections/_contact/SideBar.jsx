import { IconGitHub, IconLinkedin, IconEmail, IconPickGPS, IconPhone } from "../../assets/Icons"

export default function Sidebar(){
    return(
        <aside className="sidebar r-flex">
            <h2 className="sidebar-title r-title-style">CONTACTO</h2>

            <div className="sidebar-list r-flex" onClick={(e) =>{
                const target = e.target;
                if(target.tagName == "BUTTON"){
                    const text_container = target.querySelector(".sidebar-list_item__link");
                    text_container.classList.toggle("sidebar-list_item__link__active");

                    if(text_container.classList.contains("sidebar-list_item__link__active")){
                        navigator.clipboard.writeText(text_container.textContent).then(() => {
                            const copied = target.querySelector(".copied");
                            copied.classList.add("copied_active");
                            setTimeout(() => copied.classList.remove("copied_active"), 1500)
                        })
                    }
                }
            }}>
                <a href="https://www.linkedin.com/in/alexis-praiz-880392265/" target="_blank" title="Go Linkedin" className="sidebar-list_item r-button"> <IconLinkedin/> </a>
                <a href="https://github.com/alexisPraiz19" target="_blank" title="Go GitHub" className="sidebar-list_item r-button"> <IconGitHub/> </a>

                <a href="#contact" title="Send Email" className="sidebar-list_item r-button"> 
                    <IconEmail/>
                    <span className="sidebar-list_item__link">alexisleonelpraiz@gmail.com</span>
                </a>

                <button type="button" title="Argentina, Buenos Aires" className="sidebar-list_item r-button"> 
                    <IconPickGPS/> 
                    <span className="sidebar-list_item__link">Argentina, Buenos Aires</span>
                    <span className="copied">copied</span>
                </button>

                <button type="button" title="+54 1125778654" className="sidebar-list_item r-button"> 
                    <IconPhone/>
                    <span className="sidebar-list_item__link">+54 1125778654</span>
                    <span className="copied">copied</span>
                </button>
            </div>
        </aside>
    )
}