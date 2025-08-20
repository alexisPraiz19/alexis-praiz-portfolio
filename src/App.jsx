import Projects from "./sections/_projects/Projects"
import Menu from "./components/Menu"
import About from "./sections/About"
import Tech from "./sections/Tech"
import Curriculum from "./sections/Curriculum"
import Contact from "./sections/_contact/Contact"
/---/

export default function App(){
  return(
    <>
      <Projects/>
      
      <div className="wrapper-app">
        <Menu/>
        <About/>
        <Tech/>
        <Curriculum/>
        <Contact/>
      </div>
    </>
  )
}
