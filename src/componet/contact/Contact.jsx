import "./contact.css";
import ContactSvg from "./ContactSvg";
const Contact = () =>{
    return(
        <div className="contact">
          <div className="cSection">
            <form action="">
                  <h1 className="cTitle">
                    <h1>
                       Get in <span className="gradient-text">touch</span>
                    </h1>
                  </h1>
                <div className="formItem">
                   <h4>Hit me up, we can do a lot of cool stuf... </h4>
                    
                </div>
                <div className="formItem">
                   <h4></h4>
                </div>
            </form>
          </div>
          <div className="cSection"><ContactSvg/></div>
        </div>
    )
} 
export default Contact;