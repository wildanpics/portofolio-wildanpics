"use client";
import { useState, useEffect, useRef } from "react";
import { animate, motion } from "framer-motion";
import styles from "./style.module.scss";
import HeroText from "./HeroText";
import { CldImage } from 'next-cloudinary';
import Magnetic from "../Magnetic";

const MaskCursor = () => {
  const divRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const size = isHovered ? 400 : 0;

  const [mousePosition, setMousePosition] = useState({ x: null, y: null });

  const { x, y } = mousePosition;
  const updateMousePosition = (e) => {
    const rect = divRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  useEffect(() => {
    const divElement = divRef.current;

    divElement.addEventListener("mousemove", updateMousePosition);
    return () =>
      divElement.removeEventListener("mousemove", updateMousePosition);
  }, [divRef]);

  return (
    <main className={styles.main} ref={divRef}>
      {/* Gambar latar belakang */}
      <div className={styles.backgroundImage}>
        <CldImage
          src='https://res.cloudinary.com/dbjzmg1su/image/upload/v1724481716/asoji.jpg'
          className='object-cover'
          fill={true}
          sizes='1080vw'
          alt='wildanpics'
          priority // Prioritize loading this image
        />
      </div>
      
      <motion.div
        className={styles.mask}
        initial={{ opacity: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          WebkitMaskPosition: `${x - size / 2}px ${y - size / 2}px`,
          WebkitMaskSize: `${size}px`,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      >
        <div
          className={styles.maskContent}
          onMouseEnter={() => {
            setIsHovered(true);
          }}
          onMouseLeave={() => {
            setIsHovered(false);
          }}
        >
          <HeroText />
        </div>
        
      </motion.div>

      
      <div className={styles.body}>
        <HeroText />
      </div>

      <Magnetic>
      <div className={styles.freelanceContainer}>
      <svg width="17" height="17" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 8.5C8.27614 8.5 8.5 8.27614 8.5 8L8.5 3.5C8.5 3.22386 8.27614 3 8 3C7.72386 3 7.5 3.22386 7.5 3.5V7.5H3.5C3.22386 7.5 3 7.72386 3 8C3 8.27614 3.22386 8.5 3.5 8.5L8 8.5ZM0.646447 1.35355L7.64645 8.35355L8.35355 7.64645L1.35355 0.646447L0.646447 1.35355Z" fill="white" />
        </svg>
       
        <div data-scroll data-scroll-speed={0.1} className={styles.freelanceTop}>Freelance</div>
        <div data-scroll data-scroll-speed={0.1} className={styles.freelanceBottom}>Designer &amp; Developer</div>
     
        </div>
  </Magnetic>
    </main>
  );
};

export default MaskCursor;