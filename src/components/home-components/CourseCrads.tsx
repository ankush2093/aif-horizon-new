import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import React from 'react'
import { BsFillArrowUpRightCircleFill} from "react-icons/bs";
import styles from '@/app/styles/courseCard.module.scss'

const CourseCrads = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      AOS.init({ duration: 1000 });
    }
  }, []);
  return (
   <>
     <section className={styles.CourseMainSection}>
       
       <div className={styles.courseCard} data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200">
         <div className={styles.courseText}>
           <h2>Full Stack Web Development</h2>
           <a href="#">
             <BsFillArrowUpRightCircleFill className="text-blue-700 text-2xl" />{" "}
             Learn more
           </a>
         </div>
         <img
           src="https://stackskool.com/wp-content/uploads/2024/07/1.png"
           alt="Full Stack Web Development"
           className={styles.courseImage}
         />
       </div>
       <div className={styles.courseCard} data-aos="fade-left">
         <div className={styles.courseText}>
           <h2>Data Analytics</h2>

           <a href="#">
             <BsFillArrowUpRightCircleFill className="text-blue-700 text-2xl" />
             Learn more
           </a>
         </div>
         <img
           src="https://w0.peakpx.com/wallpaper/266/297/HD-wallpaper-python-logo-python-code-computer-programming-logo.jpg"
           alt="Data Analytics"
           className={styles.courseImage}
         />
       </div>
       <div className={styles.courseCard} data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200">
         <div className={styles.courseText}>
           <h2>Python Internship</h2>
           <a href="#">
             <BsFillArrowUpRightCircleFill className="text-blue-700 text-2xl" />{" "}
             Learn more
           </a>
         </div>
         <img
           src="path-to-image.jpg"
           alt="Python Internship"
           className={styles.courseImage}
         />
       </div>
       <div className={styles.courseCard} data-aos="fade-left">
         <div className={styles.courseText}>
           <h2>MERN Stack Development</h2>
           <a href="#">
             <BsFillArrowUpRightCircleFill className="text-blue-700 text-2xl" />{" "}
             Learn more
           </a>
         </div>
         <img
           src="path-to-image.jpg"
           alt="MERN Stack Development"
           className={styles.courseImage}
         />
       </div>

       <div className={styles.courseCard} data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200">
         <div className={styles.courseText}>
           <h2>Digital Marketing</h2>
           <a href="#">
             <BsFillArrowUpRightCircleFill className="text-blue-700 text-2xl" />{" "}
             Learn more
           </a>
         </div>
         <img
           src="path-to-image.jpg"
           alt="Digital Marketng"
           className={styles.courseImage}
         />
       </div>

       <div className={styles.courseCard} data-aos="fade-left">
         <div className={styles.courseText}>
           <h2>Digital Marketing</h2>
           <a href="#">
             <BsFillArrowUpRightCircleFill className="text-blue-700 text-2xl" />{" "}
             Learn more
           </a>
         </div>
         <img
           src="path-to-image.jpg"
           alt="Digital Marketng"
           className={styles.courseImage}
         />
       </div>
     </section>
   </>
  )
}

export default CourseCrads