"use client"

import { useRouter } from "next/router";
import { InternshipBannerData } from "../../../data/InternshipBannerData";
import styles from "@/app/styles/courseofInternship.module.scss";
import { MdDateRange } from "react-icons/md";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";

const InternshipBanner = () => {
  const router = useRouter();
  const { id } = router.query;
  const internship = InternshipBannerData[id as keyof typeof InternshipBannerData];

  if (!internship) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <section className={styles.banner}>
        <div className={styles.content}>
          <h1 className={styles.title}>StackSkool</h1>
          <h2 className={styles.subtitle}>
            Summer Internship in <br />
            {internship.title}
          </h2>
          <div className={styles.cohort}>
            <MdDateRange className={styles.calendaricon} />
            <p> Next Cohort Starting On {internship.cohortStart}</p>
          </div>
          <ul className={styles.details}>
            {internship.details.map((detail, index) => (
              <li key={index}>{detail}</li>
            ))}
          </ul>
          <div className={styles.buttons}>
            <button className={styles.enrollButton}>Enroll Now</button>
            <button className={styles.exploreButton}>Explore Curriculum</button>
          </div>
        </div>
        <div className={styles.image}>
          <img
            src={internship.imageUrl}
            alt={internship.title}
            className={styles.img}
          />
        </div>
      </section>

      <h3 className="text-2xl font-bold text-center mb-[-5rem] ">
        What will you learn?
      </h3>
      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-8 m-4 md:m-24 mt-24 rounded-3xl p-4">
        <Accordion type="single" collapsible className="w-full md:w-1/2">
          {internship.accordion.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-black font-bold">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <h2 className="text-lg font-semibold mt-4">Topics:</h2>
                <ul className="list-disc list-inside pl-4 text-gray-800">
                  {item.topics.map((topic, index) => (
                    <li key={index} className="mb-2">
                      {topic}
                    </li>
                  ))}
                </ul>
                <h2 className="text-lg font-semibold mt-4">
                  What you’ll learn:
                </h2>
                <ul className="list-disc list-inside pl-4 text-gray-800">
                  {item.whatYouWillLearn.map((learnItem, index) => (
                    <li key={index} className="mb-2">
                      {learnItem}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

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
