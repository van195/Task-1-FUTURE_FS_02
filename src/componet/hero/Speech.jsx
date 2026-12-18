 import { TypeAnimation } from 'react-type-animation';
 import { motion } from "motion/react"


const Speech =() => {
return(
    <motion.div
    animate={{opacity:[0,1]}} 
    transition={{duration:1}}
    className="bubbleContainer">
      <div className="bubble">

   

            <TypeAnimation
              sequence={[
                // Same substring at the start will only be typed out once, initially
                'Niftalem built a robust, high-converting custom e-commerce web application using the MERN stack.',
                2000, // wait 1s before replacing "Mice" with "Hamsters"
                
              ]}
              wrapper="span"
              speed={40}
              deletionSpeed={60}

              repeat={Infinity}
            />
          </div>
        <img src="/Screenshot 2026-12-18 121917-Photoroom.png" alt="" />
    </motion.div>
)
}
export default Speech