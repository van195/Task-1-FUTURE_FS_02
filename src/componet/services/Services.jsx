import "./services.css";
import Counter from "./counter"

import ComputerModelContainer from "./computer/ComputerModelContainer";
import { animate } from "motion";
import { motion, useInView } from "motion/react";
import { transition } from "three/examples/jsm/tsl/display/TransitionNode.js";
import { useRef } from "react";

const textVariants ={
initial:{
    x:-100,
    y:-100,
    opacity:0,
},
animate:{
    x:0,
    y:0,
    opacity:1,
    transition:{
        duration:1,
    }
}
}


const ListVariants ={
initial:{
    x:-100,
  
    opacity:0,
},
animate:{
    x:0,
   
    opacity:1,
    transition:{
        duration:1,
        staggerChildren:0.5,
    }
}
}


const services = [
  {
    id: 1,
    img:"/service1.png",
    title:"Web Developmemt",
    counter:12,
  },
  {
    id: 2,
    img:"/service2.png",
    title:"Product Design",
    counter:15,
  },
  {
    id: 3,
    img:"/service3.png",
    title:"Branding",
    counter:9,
  },

];


const Services = () => {
    const ref = useRef();
    const isInView= useInView(ref,{margin:"-200px"});
    return(
        <div className="services" ref={ref }>
            <div className="sSection left">

                 <motion.h1 variants={textVariants} animate={isInView ? "animate":"initial"} className="sTitle">How do I help?</motion.h1>

                <motion.div  variants={ListVariants} animate={isInView ? "animate":"initial"} className="serviceList"
                
                >
                    {services.map((service) => (
                      <motion.div variants={ListVariants} className="service" key={service.id}>
                        <div className="serviceIcon">
                            <img src={service.img} alt="" />
                        </div>
                        <div className="serviceInfo">
                            <h2>{service.title}</h2>
                            <h3>{service.counter} Projects</h3>
                        </div>
                      </motion.div>
                    ))}
                    
                </motion.div>
                <div className="counterList">
                 <Counter from={0} to={15} text="Projects Completed"/>
                 <Counter from={0} to={12} text="Happy Clients"/>
                </div>
           </div>
           <div className="sSection right">
              <div className="theResumeContainer">
                <div className="theResumeUpper">
                  <p className="theParagraph">
                    Hello, I'm a passionate Full-Stack Developer with a strong interest in building modern, user-friendly, and impactful web applications. I enjoy bringing ideas to life through clean design, thoughtful problem-solving, and practical technology solutions.

                   My development journey has allowed me to work on projects ranging from dynamic e-commerce platforms to systems designed to solve real-world problems. 
                   </p>
                   <p className="theParagraph"> 
                    I have experience working with technologies such as React, JavaScript, Node.js, Express.js, PostgreSQL, and Docker, building applications from the user interface to the backend architecture.

                   I believe great software is more than just writing code; it's about understanding people's needs, creating meaningful experiences, and building solutions that make a difference. I'm continuously exploring new technologies, improving my skills, and challenging myself through new projects and collaborations.

                   I'm always excited to connect with people, exchange ideas, and turn ambitious concepts into reality.
                   </p>
                </div>
                <div className="theResumeLower">
                    <img src="202612180830-89b40c25-58c9-4da2-8985-a8f50dd39552.png" alt="" className="theProfile" />
                </div>
              </div>
           </div>
        </div>
    )
} 
export default Services;