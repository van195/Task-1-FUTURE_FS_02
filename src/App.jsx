
import Hero from './componet/hero/Hero';
import Contact from './componet/contact/Contact';
import Services from './componet/services/Services';
import Swip from './componet/swipe-slide/Swip';

import './App.css'

function App() {
  
  return (
    
      <div className='container'>
        <section id="#home">
           <Hero />
        </section>
        <section id="#service">
         <Services/>
        </section>
    
        <section id="#service">
         
        <Swip/>

        </section>
        
        <section  id="#contact">
          <Contact/>
        </section>
        
      </div>
      
  )

}

export default App
