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
                   <div className="theNameSection">
                     <input type="text" className="FirstName"  placeholder="First Name"/>
                     <input type="text" className="LastName"  placeholder="Last Name"/>
                   </div>
                   <input type="email" className="theRest" placeholder="Email" />
                   <input type="text" className="theRest"  placeholder="Phone Number"/>
                   <textarea name="text" className="theTextBox" ></textarea>
                   <input type="submit" value='send it' className="theRest submit" />
                </div>
            </form>
          </div>
          <div className="cSection"><ContactSvg/></div>
        </div>
    )
} 
export default Contact;