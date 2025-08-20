import { useForm, ValidationError } from '@formspree/react'
import { IconSend } from "../../assets/Icons"
import SectionTitle from "../../components/SectionTitle"
/---/

export default function Contact(){
    const [state, handleSubmit] = useForm("xgvydeed");

    if(state.succeeded) {
        const form_modal = document.getElementById("form-modal");
        form_modal.setAttribute("open", "true");
        setTimeout(() => form_modal.close(), 4000);

        document.getElementById("contact").querySelector(".contact-form").querySelectorAll(".form-group_input").forEach(input => input.value = "")
    }

    return(
        <section className="contact r-height_section animation-fadeIn_section" id="contact">
            <SectionTitle title="Contacto"/>

            <form className="contact-form r-animation-fadeIn r-box-shadow" onSubmit={handleSubmit}>
                <div className="r-flex">
                    <div className="form-group">
                        <label htmlFor="name" className="form-group_label">Nombre y Apellido</label>
                        <input type="text" id="name" name="name" required placeholder="Lucas Andrade" className="form-group_input"/>
                        <ValidationError 
                            prefix="Name" 
                            field="name"
                            errors={state.errors}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email" className="form-group_label">Email</label>
                        <input type="email" id="email" name="email" required placeholder="lucasandrade@mail.com" className="form-group_input "/>
                        <ValidationError 
                         prefix="Email" 
                         field="email"
                         errors={state.errors}
                       />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="subject" className="form-group_label">Asunto</label>
                    <input type="text" id="subject" name="subject" required placeholder="Hiring" className="form-group_input"/>
                    <ValidationError 
                      prefix="Subject" 
                      field="subject"
                      errors={state.errors}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message" className="form-group_label">Mensaje</label>
                    <textarea id="message" name="message" required placeholder="Hola Alexis, tu perfil es interesante..." className="form-group_textarea form-group_input"></textarea>
                    <ValidationError 
                      prefix="Message" 
                      field="message"
                      errors={state.errors}
                    />
                </div>

                <button type="submit" title="enviar mensaje" disabled={state.submitting} className="contact-form_btnSend r-button r-title-style r-flex">Enviar Mensaje <IconSend/> </button>
            </form>

            <dialog className="form-modal" id="form-modal">
                <div className="form-modal_content">
                    <h2>¡Gracias por tu mensaje!</h2>
                    <p>Fue recibido fuerte y claro 🙂 ✅</p>
                </div>
            </dialog>
        </section>
    )
}