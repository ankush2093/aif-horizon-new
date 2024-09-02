import styles from "@/app/styles/courseofInternship.module.scss";
import { MdDateRange } from "react-icons/md";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"
// Placeholder for your data import
import { faqData } from "@/data/faqData"

const InternshipBanner = () => {
    return (
        <>
        {/* InternShipBanner */}
        <section className={styles.banner}>
            <div className={styles.content}>
                <h1 className={styles.title}>StackSkool</h1>
                {/* Chanageable Content ↓ */}
                <h2 className={styles.subtitle}>Summer Internship in <br/>Full Stack Web Development</h2>
                <div className={styles.cohort}>
                        <MdDateRange className={styles.calendaricon }/>
                          {/* Chanageable Content ↓ */}
                    <p> Next Cohort Starting On 20th August</p>
                </div>
                <ul className={styles.details}>
                 {/* Chanageable Content ↓↓ */}
                    <li>8 or 12 weeks internship duration</li>
                    <li>Daily Live session for Learning & Build Projects</li>
                    <li>No coding Experience Required</li>
                    <li>Suitable for final years, graduates and early professionals.</li>
                </ul>
                 {/* Chanageable Content Button Link ↓↓ */}
                <div className={styles.buttons}>
                    <button className={styles.enrollButton}>Enroll Now</button>
                    <button className={styles.exploreButton}>Explore Curriculum</button>
                </div>
            </div>
            <div className={styles.image}>
                {/* Chanageable Content ↓↓ */}
                <img src="https://stackskool.com/wp-content/uploads/2024/05/fsd-head-logo.png" alt="Internship Image" className={styles.img} />
            </div>
        </section>

        {/* course banner crateria of course */}
    <div style={{ backgroundColor: "rgba(187, 211, 255, 0.5)" }} className="flex flex-col md:flex-row items-center justify-center md:space-x-8 m-4 md:m-24 mt-24 rounded-3xl p-4">
       <h3 className="text-2xl font-bold mt-10">What will you learn?</h3>
       <Accordion
         type="single"
         collapsible
         className="w-full md:w-1/2"
       >
         {faqData.map((item) => (
           <AccordionItem key={item.id} value={item.id}>
             <AccordionTrigger className="text-black font-bold">{item.question}</AccordionTrigger>
             <AccordionContent>{item.answer}</AccordionContent>
           </AccordionItem>
         ))}
       </Accordion>
       
       {/* Image Section */}
       <div className="mt-6 md:w-1/2">
         <img
           src="https://stackskool.com/wp-content/uploads/2024/05/hside-heroo.png"
           alt="FAQ Section Image"
           width={500}
           height={500}
           className="object-contain rounded-lg"
         />
       </div>
     </div>

        </>
    );
};

export default InternshipBanner;

