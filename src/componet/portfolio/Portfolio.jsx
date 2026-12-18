import { link } from "motion/react-client";
import "./portfolio.css";
import { useScroll, useTransform ,motion } from "motion/react";
import { useEffect ,useState,useRef } from "react";
const items = [
    {
        id:1,
        img:"/p1.jpg",
        title: "Full Stack bLOG Application",
        desc:"",
        link:"",

    },
     {
        id:2,
        img:"/p3.jpg",
        title: "Real-time Chat Application",
        desc:"",
        link:"",

    },

]   
const ListItem = ({item})=>{
    return(
        <div className="pItem">
            <div className="pImg">
                <img src={item.img}  width="300" height="300" alt=""/>
            </div>
            <div className="pText">
              <h1>{item.title}</h1>
              <p>{item.desc}</p>
              <a href={item.link}>
                <button>
                    View project
                </button>
              </a>
            </div>
        </div>
    )

} 

const Portfolio = () => {

    const  [containerDistance, setContainerDistance ]= useState(0);
    
    
    const ref = useRef(null);

    useEffect(()=>{
        if (ref.current){
            const rect = ref.current.getBoundingClientRect();
            setContainerDistance(rect.left);
        }
    },[])
    const {scrollYProgress} = useScroll({target:ref});
    const xTranslate =useTransform(
        scrollYProgress,
        [0,1],
        [0,-window.innerWidth * items.length]
    )
    return(
        <div className="portfolio" ref={ref}>
            <motion.div className="pList" style={{x:xTranslate}}>
                <div className="empty" style={{
                    width:window.innerWidth - containerDistance,
                    backgroundColor:"pink"
                }}>

                </div>
                {items.map((item) => (
                    <ListItem item={item} key={item.id}/>
                ))}
            </motion.div>
             <section/>
             <section/>
             <section/>
             <section/>
             <section/>
        </div>
    )
} 
export default Portfolio;            