import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import { animate } from "motion";
import { motion, useInView } from "motion/react";
import { transition } from "three/examples/jsm/tsl/display/TransitionNode.js";
import { useRef } from "react";
import slide_image1 from "/p1.jpg"
import slide_image2 from "/p2.jpg"
import slide_image3 from "/p3.jpg"
import slide_image4 from "/p4.jpg"
import slide_image5 from "/p5.jpg"

import "./swiper.css"
const Swip = () =>{

const textVariants ={
initial:{
    
    y:-100,
    opacity:0,
},
animate:{
    
    y:0,
    opacity:1,
    transition:{
        duration:1,
    }
}
}

const ListVariants ={
initial:{
    y:100,
  
    opacity:0,
},
animate:{
    y:0,
   
    opacity:1,
    transition:{
        duration:1,
        staggerChildren:0.5,
    }
}
}


const ref = useRef();
    const isInView = useInView(ref,{margin:"-200px"});
  
    return(


        <div className="container-swiper" ref={ref }>
      
      <motion.h1 variants={textVariants} animate={isInView ? "animate":"initial"} className="heading">The Projects I been deal With</motion.h1>
      <motion.div variants={ListVariants} animate={isInView ? "animate":"initial"} className="the-slide-one">
          <Swiper 
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
            }}
            pagination={{ el: '.swiper-pagination', clickable: true }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
              clickable: true,
            }}
            modules={[EffectCoverflow, Pagination, Navigation]}
            className="swiper_container"
          >
            <SwiperSlide >
              <img src={slide_image1} alt="slide_image" />
              <h3>Blog app</h3>
            </SwiperSlide>
            <SwiperSlide>
              <img src={slide_image2} alt="slide_image" />
              <h3>Ecommerce Websites</h3>
            </SwiperSlide>
            <SwiperSlide>
              <img src={slide_image3} alt="slide_image" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={slide_image4} alt="slide_image" />
              <h3>Social media app</h3>
            </SwiperSlide>
            <SwiperSlide>
              <img src={slide_image5} alt="slide_image" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={slide_image5} alt="slide_image" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={slide_image4} alt="slide_image" />
            </SwiperSlide>

            <div className="slider-controler">
              <div className="swiper-button-prev slider-arrow">
                <ion-icon name="arrow-back-outline"></ion-icon>
              </div>
              <div className="swiper-button-next slider-arrow">
                <ion-icon name="arrow-forward-outline"></ion-icon>
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </Swiper>
        </motion.div>
    </div>
  );
}

export default Swip;