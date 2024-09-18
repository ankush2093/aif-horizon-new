// "use client";
// import React from "react";
// import styles from "@/app/styles/landingpage.module.scss";
// import Image from "next/image";
// import { CarouselFunc } from "../Carousel";
// import { BsCheck2Circle } from "react-icons/bs";
// import Autoplay from "embla-carousel-autoplay";
// import WeOfferImg from '../../../public/images/we_offer.png';
// import CourseCrads from "./CourseCrads";
// import TopEducatorCarousel from "../TopEducatorCarousel";

// const LandingPage = () => {

//   return (
//     <div className={styles.main}>
//       {/* Front Page */}
//       <div className={styles.container}>
//         <div className={styles.content}>
//           <h2>
//             Intern with <span className={styles.headingspan}>AIFHorizon</span>
//           </h2>
//           <p>Your Skill Stack decides Your Career Growth</p>

//           <div className={styles.hiddenOnMobile}>
//             <p className="text-blue-700 text-sm">
//               Get Internship Certificate in:
//             </p>
//             <ul className="">
//               <li>Full Stack Development</li>
//               <li>Software Development</li>
//               <li>Digital Marketing</li>
//               <li>Data Science</li>
//             </ul>
//           </div>
//           <button className={styles.buttonRegister}>
//             Register for Internship
//           </button>
//         </div>

//         <div className={styles.image}>
//           <img
//             src="https://stackskool.com/wp-content/uploads/2024/05/Header-left-image.png"
//             alt="Internship"
//           />

//           {/* <Image
//       src="https://stackskool.com/wp-content/uploads/2024/05/Header-left-image.png"
//       alt="Internship"
//       width={800}
//       height={500}
//     /> */}

//           <button className={styles.buttonRegister_mobile_mobile_view}>
//             Register for Internship
//           </button>
//         </div>
//       </div>

//       {/* Crousal */}
//       <div className={styles.curusal_div}>
//         <h1 className={styles.curusalHeading}>Our Professionals work at​</h1>
//         <CarouselFunc />
//       </div>

//       {/* Intern with Internships & Courses */}
//       <h2 className="text-3xl font-bold text-center mt-20 mb-3">
//         Intern with <span className="bg-blue-800  ">Internships & Courses</span>{" "}
//       </h2>
//       <CourseCrads />

//       {/*Key Takeaways we offer section  */}
//       <div className="text-center mt-20 mb-8">
//         <h2 className="font-semibold text-3xl">Key Takeaways we offer</h2>
//         <p className="text-sm">
//           Learn various aspects of full-stack development and discover diverse
//           career opportunities as a front-end developer,
//         </p>
//         <p className="text-sm">
//           full-stack developer, back-end developer, and more
//         </p>
//       </div>

//       <section className={styles.KeyTakeawaysSection}>
//         <div className={styles.takeawayItems}>
//           <div className={styles.takeawayCard}>
//             <BsCheck2Circle className={styles.Circle_Icon} />
//             <h3>Industry Mentorship</h3>
//             <p>Network with industry experts and get mentored by them</p>
//           </div>
//           <div className={styles.takeawayCard}>
//             <BsCheck2Circle className={styles.Circle_Icon} />
//             <h3>Career Growth</h3>
//             <p>Get opportunities to elevate and fast track your career</p>
//           </div>
//           <div className={styles.takeawayCard}>
//             <BsCheck2Circle className={styles.Circle_Icon} />
//             <h3>Mock Interviews</h3>
//             <p>Get interviews and guidance from top mentors around India</p>
//           </div>
//           <div className={styles.takeawayCard}>
//             <BsCheck2Circle className={styles.Circle_Icon} />
//             <h3>Project Portfolio</h3>
//             <p>Build a job-ready profile with a dynamic portfolio</p>
//           </div>
//           <div className={styles.takeawayCard}>
//             <BsCheck2Circle className={styles.Circle_Icon} />
//             <h3>Certification</h3>
//             <p>Renowned certificates for internship and course completion</p>
//           </div>
//           <div className={styles.takeawayCard}>
//             <BsCheck2Circle className={styles.Circle_Icon} />
//             <h3>Alumni Network</h3>
//             <p>Leverage a high-impact alumni network of StackSkool</p>
//           </div>
//         </div>
//         <div className={styles.imageWrapper}>
//           <Image className={styles.imageweoffer}
//            src={WeOfferImg}
//             alt="Excited person"
//           />
//         </div>
//       </section>

//       {/* Get Certified with AIFHorizon */}
//       <section className={styles.certificationSection}>
//         <h2 className={styles.sectionTitle}>Get Certified with AIFHorizon</h2>
//         <div className={styles.contentWrapper}>
//           <div className={styles.textContent}>
//             <ul>
//               <li>
//                 <strong>Start today</strong>
//                 <br />
//                 You are just 2 months away from cracking your dream company.
//               </li>
//               <li>
//                 <strong>Coding is simple.</strong>
//                 <br />
//                 You just need the right guidance. Follow us and in just 2 months
//                 you will be Job/Placement ready for Tech companies.
//               </li>
//             </ul>
//             <button className={styles.ctaButton}>Internship Details</button>
//           </div>
//           <div className={styles.imageContent}>
//             <img src="https://stackskool.com/wp-content/uploads/2024/07/Certificate.png" />
//           </div>
//         </div>
//       </section>
//       {/* // Program Benefit section */}
//       <section className={styles.certificationSection}>
//         <h2 className={styles.sectionTitle}>Program Benefit</h2>
//         <div className={styles.contentWrapper}>
//           <div className={styles.textContent}>
//             <ul>
//               <li>
//                 <strong>Certification: </strong>
//                 Earn a certificate upon completing the program.
//               </li>
//               <li>
//                 <strong>Letter of Recommendation: </strong>
//                 personalized recommendation letter from our co-founders.
//               </li>
//               <li>
//                 <strong>Practical Projects: </strong>
//                 Work on real-world projects with access to all necessary
//                 resources and source codes.
//               </li>
//               <li>
//                 <strong>Career Guidance: </strong>
//                 Get expert advice and support from experienced mentors to
//                 jumpstart your career in data analytics.
//               </li>
//               <li>
//                 <strong>One-on-One Mentorship: </strong>
//                 Benefit from personalized support and assistance for any queries
//                 or issues.
//               </li>
//               <li>
//                 <strong>Networking: </strong>
//                 Connect with peers and industry experts to build your
//                 professional network.
//               </li>
//             </ul>
//             <button className={styles.ctaButton}>Enroll Now</button>
//           </div>
//           <div className={styles.imageContent}>
//             <img src="https://stackskool.com/wp-content/uploads/2024/07/side-image-410x410.png" />
//           </div>
//         </div>
//       </section>

//       {/*  */}
//       <h2 className="text-center text-3xl text-wrap font-bold mb-[-3rem] ">Learn New Skills Online With   <span className="bg-blue-800">Our Top Educators  </span>
//       </h2>
//       <TopEducatorCarousel />
//     </div>
//   );
// };

// export default LandingPage;

"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import styles from "@/app/styles/landingpage.module.scss";
import Image from "next/image";
import { CarouselFunc } from "../Carousel";
import { BsCheck2Circle } from "react-icons/bs";
import Autoplay from "embla-carousel-autoplay";
import WeOfferImg from "../../../public/images/we_offer.png";
import CourseCrads from "./CourseCrads";
import TopEducatorCarousel from "../TopEducatorCarousel";
import OurStudentsRatingCarousel from "./OurStudentsRatingCarousel";
import GotPlacedStudentBanner from "../../../public/images/GotPlacedStudentBanner.jpg";
import RegisterForm from "../RegisterForm";
import { FAQAccordion } from "../ FAQAccordion";
import Link from "next/link";
import HomeHero from '../../../public/images/homeHero.png'
import ProductMain from "../ProductMain";

const LandingPage = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      AOS.init({ duration: 1000 });
    }
  }, []);
  return (
    <div className={styles.main}>
      {/* Front Page */}
      {/* <div className={styles.container}>
        <div className={styles.content}>
          <h2>
            Intern with <span className={styles.headingspan}>AIFHorizon</span>
          </h2>
          <p>Your Skill Stack decides Your Career Growth</p>

          <div className={styles.hiddenOnMobile}>
            <p className="text-blue-700 text-sm">
              Get Internship Certificate in:
            </p>
            <ul className="">
              <li>Full Stack Development</li>
              <li>Software Development</li>
              <li>Digital Marketing</li>
              <li>Data Science</li>
            </ul>
          </div>
          <button className={styles.buttonRegister}>
            Register for Internship
          </button>
        </div>

        <div className={styles.image}>
          <img
            src="https://stackskool.com/wp-content/uploads/2024/05/Header-left-image.png"
            alt="Internship"
          />

          <button className={styles.buttonRegister_mobile_mobile_view}>
            Register for Internship
          </button>
        </div>
      </div> */}

<div className=" text-white min-h-screen flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 md:px-6 p-20 md:py-32">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16">
          <div className="space-y-4 md:space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Unlock Your Potential with Our Internship Program
            </h1>
            <p className="text-lg md:text-xl text-gray-300">
              Gain invaluable experience, build your skills, and jumpstart your career with our competitive internship
              opportunities.
            </p>
            <Link
              href="#"
              className="inline-flex items-center justify-center rounded-md bg-[#0070f3] px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-[#0055b1] focus:outline-none focus:ring-2 focus:ring-[#0070f3] focus:ring-offset-2"
              prefetch={false}
            >
              Apply Now
            </Link>
          </div>
          <div className="">
            <Image
              src={HomeHero}
              width="600"
              height="600"
              alt="Internship"
              className=" object-cover"
              style={{ aspectRatio: "600/400", objectFit: "cover" }}
            />
          </div>
        </div>
      </main>
    </div>

      {/* Crousal */}
      <div
        className={styles.curusal_div}
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        <h1 className={styles.curusalHeading}>Our Professionals work at​</h1>
        <CarouselFunc />
      </div>

      {/* Intern with Internships & Courses */}
      <h2
        className="text-3xl font-bold text-center mt-20 mb-3"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        Intern with <span className="bg-blue-800 ">Internships & Courses</span>{" "}
      </h2>
      {/* <CourseCrads /> */}
      <ProductMain/>

      {/*Key Takeaways we offer section  */}
      <div
        className="text-center mt-20 mb-8"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        <h2 className="font-semibold text-3xl">Key Takeaways we offer</h2>
        <p className="text-sm">
          Learn various aspects of full-stack development and discover diverse
          career opportunities as a front-end developer,
        </p>
        <p className="text-sm">
          full-stack developer, back-end developer, and more
        </p>
      </div>

      <section className={styles.KeyTakeawaysSection}>
        <div className={styles.takeawayItems}>
          <div
            className={styles.takeawayCard}
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <BsCheck2Circle className={styles.Circle_Icon} />
            <h3>Industry Mentorship</h3>
            <p>Network with industry experts and get mentored by them</p>
          </div>
          <div
            className={styles.takeawayCard}
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <BsCheck2Circle className={styles.Circle_Icon} />
            <h3>Career Growth</h3>
            <p>Get opportunities to elevate and fast track your career</p>
          </div>
          <div
            className={styles.takeawayCard}
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <BsCheck2Circle className={styles.Circle_Icon} />
            <h3>Mock Interviews</h3>
            <p>Get interviews and guidance from top mentors around India</p>
          </div>
          <div
            className={styles.takeawayCard}
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <BsCheck2Circle className={styles.Circle_Icon} />
            <h3>Project Portfolio</h3>
            <p>Build a job-ready profile with a dynamic portfolio</p>
          </div>
          <div
            className={styles.takeawayCard}
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <BsCheck2Circle className={styles.Circle_Icon} />
            <h3>Certification</h3>
            <p>Renowned certificates for internship and course completion</p>
          </div>
          <div
            className={styles.takeawayCard}
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <BsCheck2Circle className={styles.Circle_Icon} />
            <h3>Alumni Network</h3>
            <p>Leverage a high-impact alumni network of StackSkool</p>
          </div>
        </div>
        <div
          className={styles.imageWrapper}
          data-aos="flip-left"
          data-aos-easing="ease-out-cubic"
          data-aos-duration="5000"
        >
          <Image
            className={styles.imageweoffer}
            src={WeOfferImg}
            alt="Excited person"
          />
        </div>
      </section>

      {/* Get Certified with AIFHorizon */}
      <section className={styles.certificationSection}>
        <h2
          className={styles.sectionTitle}
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-offset="200"
        >
          Get Certified with AIFHorizon
        </h2>
        <div className={styles.contentWrapper}>
          <div
            className={styles.textContent}
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <ul>
              <li>
                <strong>Start today</strong>
                <br />
                You are just 2 months away from cracking your dream company.
              </li>
              <li>
                <strong>Coding is simple.</strong>
                <br />
                You just need the right guidance. Follow us and in just 2 months
                you will be Job/Placement ready for Tech companies.
              </li>
            </ul>
            <button className={styles.ctaButton}>Internship Details</button>
          </div>
          <div
            className={styles.imageContent}
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <img src="https://stackskool.com/wp-content/uploads/2024/07/Certificate.png" />
          </div>
        </div>
      </section>
      {/* // Program Benefit section */}
      <section className={styles.certificationSection}>
        <h2
          className={styles.sectionTitle}
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-offset="200"
        >
          Program Benefit
        </h2>
        <div className={styles.contentWrapper}>
          <div
            className={styles.textContent}
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <ul>
              <li>
                <strong>Certification: </strong>
                Earn a certificate upon completing the program.
              </li>
              <li>
                <strong>Letter of Recommendation: </strong>
                personalized recommendation letter from our co-founders.
              </li>
              <li>
                <strong>Practical Projects: </strong>
                Work on real-world projects with access to all necessary
                resources and source codes.
              </li>
              <li>
                <strong>Career Guidance: </strong>
                Get expert advice and support from experienced mentors to
                jumpstart your career in data analytics.
              </li>
              <li>
                <strong>One-on-One Mentorship: </strong>
                Benefit from personalized support and assistance for any queries
                or issues.
              </li>
              <li>
                <strong>Networking: </strong>
                Connect with peers and industry experts to build your
                professional network.
              </li>
            </ul>
            <button className={styles.ctaButton}>Enroll Now</button>
          </div>
          <div
            className={styles.imageContent}
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <img src="https://stackskool.com/wp-content/uploads/2024/07/side-image-410x410.png" />
          </div>
        </div>
      </section>

      {/*Learn New Skills Online With Our Top Educators  */}
      <h2
        className="text-center text-3xl text-wrap font-bold mb-[-3rem] "
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        Learn New Skills Online With{" "}
        <span className="bg-blue-800">Our Top Educators </span>
      </h2>
      <TopEducatorCarousel />

      {/* Hear it directly from   Our students ❤️  Carousel */}
      <div className="mt-28">
        <h2
          className="text-center text-3xl text-wrap font-bold mb-[-3rem] "
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-offset="200"
        >
          Hear it directly from{" "}
          <span className="bg-blue-800">Our students ❤️ </span>
        </h2>
        <div className={styles.studentRatingCrowserlDiv}>
          <OurStudentsRatingCarousel />
        </div>
      </div>

      {/* Our Interns Got Placed Many Comapanies Banner */}
      <section
        className={`${styles.ComapaniesBaneerMain} px-4 sm:px-6 md:px-8`}
      >
        <h2
          className="text-center text-2xl md:text-3xl font-bold mt-16 md:mt-28"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-offset="200"
        >
          Our Interns Got Placed
        </h2>
        <p className="text-center mt-4 mb-6 md:mb-10 leading-6 md:leading-7 text-sm md:text-base">
          Students who completed internship at StackSkool, work at
        </p>
        <div className="flex justify-center items-center">
          <Image
            src={GotPlacedStudentBanner}
            alt="image_studentBanner"
            // className="w-full max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl h-auto"
            className="h-2/3"
          />
        </div>
      </section>

      {/*INDIA'S MOST LOVED LEARNING COMMUNITY ❤️ Banner  */}
      <section className={styles.CommunityBannerDiv}>
        <div>
          <p>INDIA'S MOST LOVED LEARNING COMMUNITY ❤️</p>
        </div>
        <button>Subscribe Now</button>
      </section>
      {/* Internship for Students –   Application Form   */}
        <RegisterForm/>

        {/* Faq Section */}
        <FAQAccordion/>
    </div>

  );
};

export default LandingPage;
