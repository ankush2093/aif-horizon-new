import React from "react";
import { getSingleProduct } from "@/helpers";
import styles from "@/app/styles/courseofInternship.module.scss";
import { MdDateRange } from "react-icons/md";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

import { IntershipBannerData } from "@/data/InternshipBannerData";

type Props = {
  searchParams: { [key: string]: string | string[] | undefined };
};

const SingleProduct = async ({ searchParams }: Props) => {
  const _idString = searchParams?.id as string; // Cast to string
  const _id = Number(_idString); // Convert the string ID to a number
  const product = await getSingleProduct(_id); // Fetch single product details

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div>
      <h1>Single Product Page</h1>
      <p>Product Name: {product.title}</p>
      <p>Price: Rs {product.price}</p>

      {/* Add more product details here */}
      {/* InternShipBanner */}
      <section className={styles.banner}>
        <div className={styles.content}>
          <h1 className={styles.title}>StackSkool</h1>
          {/* Chanageable Content ↓ */}
          <h2 className={styles.subtitle}>
            {product.title}
          </h2>
          <div className={styles.cohort}>
            <MdDateRange className={styles.calendaricon} />
            {/* Chanageable Content ↓ */}
            <p> Next Cohort Starting On 20th August</p>
          </div>
          <ul className={styles.details}>
            {/* Chanageable Content ↓↓ */}
            <li>8 or 12 weeks internship duration</li>
            <li>Daily Live session for Learning & Build Projects</li>
            <li>No coding Experience Required</li>
            <li>
              Suitable for final years, graduates and early professionals.
            </li>
          </ul>
          {/* Chanageable Content Button Link ↓↓ */}
          <div className={styles.buttons}>
            <button className={styles.enrollButton}>Enroll Now</button>
            <button className={styles.exploreButton}>Explore Curriculum</button>
          </div>
        </div>
        <div className={styles.image}>
          {/* Chanageable Content ↓↓ */}
          <img
            src="https://stackskool.com/wp-content/uploads/2024/05/fsd-head-logo.png"
            alt="Internship Image"
            className={styles.img}
          />
        </div>
      </section>

      {/* course banner crateria of course */}
      <h3 className="text-2xl font-bold text-center mb-[-5rem] ">
        What will you learn?
      </h3>
      <div
        style={{ backgroundColor: "rgba(187, 211, 255, 0.5)" }}
        className="flex flex-col md:flex-row items-center justify-center md:space-x-8 m-4 md:m-24 mt-24 rounded-3xl p-4"
      >
        <Accordion type="single" collapsible className="w-full md:w-1/2">
          {IntershipBannerData.map((item) => (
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
    </div>
  );
};

export default SingleProduct;
