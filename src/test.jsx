import { motion } from "motion/react"
const Tester = ()=>{
return(

    <div 
     animate={{
                  x:[200,0],
                  opacity:[0,1],
                }}
                transition={
                  {duration:2,}
                }
                className="test-the-motion">
        
    </div>
)
}
export default Tester