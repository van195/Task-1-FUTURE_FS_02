import "./hero.css";
import Speech from "./Speech"
import Shape from "./sphere"
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "motion/react"

const aeardVariant = {
  initial:{
    x:-100,
    opacity:0,
  },
  animate:{
    x:0,
    opacity:1,
    transition:{
      duration:1,
      staggerChildren:0.2,
    }
  }
};
const aeardVariantfollow = {
  initial:{
    y:-100,
    opacity:0,
  },
  animate:{
    y:0,
    opacity:1,
    transition:{
      duration:1,
      staggerChildren:0.2,
    }
  }
};

const Hero = () =>{
    return(
        <div className="hero">
            
            <div className="hsection left">
                {/*TITLE*/ }
                <motion.h1
                initial={{y:-100, opacity:0}}
                animate={{y:0, opacity:1}}
                transition={{duration:1}}
                
                className="htitle">
                    Hey,There
                    <br />
                    <span>I'm Niftalem!</span>
                </motion.h1>
                    {/*AWARDS*/ }
                <motion.div 
                variants={aeardVariant}
                initial="initial"
                animate="animate"
                className="awards">

                        <motion.h2  variants={aeardVariant}>Top Rated Designer </motion.h2>
                        <motion.p  variants={aeardVariant}>it's been a while since i start to develop, so i got a much experience</motion.p>
                        <motion.div  variants={aeardVariant} className="awardList">
                            <motion.img  variants={aeardVariant} src="/award1.png" alt="" />
                            <motion.img  variants={aeardVariant} src="/award2.png" alt="" />
                            <motion.img  variants={aeardVariant} src="/award3.png" alt="" />
                        </motion.div>
                </motion.div>
                 {/*SCROLL SVG*/ }
            </div>
            <div className="hsection right">
              <motion.div 
              variants={aeardVariantfollow}
                initial="initial"
                animate="animate"
              className="FOLOW">
                <motion.a variants={aeardVariantfollow} href="https://www.linkedin.com/in/niftalem-nigussie-83756333b/">
                 <img src="/LinkedIn.png" alt="" />
                </motion.a>
                 <motion.a variants={aeardVariantfollow} href="t.me/MedusaEcommers">
                <img src="/telegram.png" alt="" />
                </motion.a>
                 <motion.a variants={aeardVariantfollow} href="/">
                <img src="/instagram.png" alt="" />
                </motion.a>
                <motion.div variants={aeardVariantfollow} className="followTextContainer">
                    <div className="followText">Follow Me</div>
                </motion.div>
              </motion.div>
               {/*THE TEXT EFFECT*/ }
               <Speech />
                {/*CERTIFICATE*/ }
                <div className="certificate">
                    <img src="/certificate.png" alt="" />
                    LMA CERTIFIED<br/>
                     PROFESSIONAL<br/>
                     UI DESIGNER<br/>
                </div>
                <motion.a 
                href="/#contact"
                 className="contactLink"
                ></motion.a>
                <motion.div
                animate={{
                  rotate:[0,360]
                }}
                 transition={{
                    duration:10,
                    repeat:Infinity,
                    ease:"linear"
                  }}
                
                className="contact-btn">
                    <svg viewBox=" 0 0 200 200" width="150" height="150">
                      <circle cx="100" cy="100" r="90" fill="pink"/>
                      <path
                      id="innerCirclePath"
                      fill="none"
                      d="M 100,100 m -60,0 a 60,60  0 1,1 120,0 a 60,60 0 1,1 -120,0"
                      />
                      <text className="circleText">
                          <textPath href="#innerCirclePath">Hire me .</textPath>
                      </text>
                      <text className="circleText">
                          <textPath href="#innerCirclePath" startOffset="44%">Contact me .</textPath>
                      </text>
                    </svg>
                    <div className="arrow">
                      <svg xmlns = "http://www.w3.org/2000/svg"
                      viewBox=" 0 0 24 24"
                      width="10"
                      height="50"
                      fill="none"
                      stroke="black"
                      strokeWidth="2"
                      className="theArrowArea"
                      >
                          <line x1= "6" y1="18" x2="18" y2="6"/>
                          <polyline points="9 6 18 6 18 15"/>

                      </svg>
                    </div>
                </motion.div>
            </div>
          <div className="bg">
            <Canvas>
              <Suspense>
                <Shape/>
              </Suspense>
            </Canvas>
            <div className="himg">
              <img src="/backgroundremovedImageOfMIne.png" alt="" />
            </div>
          </div>
        </div>
    )
} 
export default Hero;