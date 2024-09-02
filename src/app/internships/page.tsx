import React from "react";
import styles from "@/app/styles/internShips.module.scss";
import { MdKeyboardArrowRight } from "react-icons/md";
import { BsCheck2Circle } from "react-icons/bs";
import { FAQAccordion } from "@/components/ FAQAccordion";
import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";

const Internships = () => {
  return (
    <div className="mt-24">
      <section className={styles.CommunityBannerDiv}>
        <div>
          <h2>Join Our Dynamic</h2>
          <h2>Internship Program</h2>
          <p>
            Internships provide hands-on experience and industry exposure,
            bridging the gap{" "}
          </p>
          <p>between academic knowledge and professional skills.</p>
        </div>
        <button>
          Enroll Now <MdKeyboardArrowRight />
        </button>
        <button>
          Enroll Now <MdKeyboardArrowRight />
        </button>
      </section>
      {/*  Why Choose StackSkool Internship Program?*/}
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
                The Stackskool internship Program 2024 stands out for several
                reasons:
              </li>
              <li>
                <strong>Real-World Experience: </strong>
                Interns engage in actual projects that impact the company and
                its clients, providing a tangible understanding of their field.
              </li>
              <li>
                <strong>Expert Mentorship: </strong>
                Participants receive guidance and mentorship from amazing
                industry professionals, helping them navigate their career paths
                and enhance their skills.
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
            <img src="https://stackskool.com/wp-content/uploads/2022/07/home4-3.png" />
          </div>
        </div>
      </section>
      {/*  */}
      <section className={styles.certificationSection}>
        <h2
          className={styles.sectionTitle}
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-offset="200"
        >
          How to Apply for the StackSkool Internship Program?
        </h2>
        <div className={styles.contentWrapper}>
          <div
            className={styles.textContent}
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-offset="200"
          >
            <ul>
              <p>
                To apply for the Internship Programs for college students,
                follow these steps:
              </p>
              <li>
                <strong>Visit the Website: </strong>
                Go to the StackSkool website and navigate to the Internship
                Program section.
              </li>
              <li>
                <strong>Expert Mentorship: </strong>
                Participants receive guidance and mentorship from amazing
                industry professionals, helping them navigate their career paths
                and enhance their skills.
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
        </div>
      </section>
      {/*  */}
      <div
        className="text-center mt-20 mb-8"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-offset="200"
      >
        <h2 className="font-semibold text-3xl">
          Program Structure of StackSkool Internship Program.
        </h2>
        <p className="text-sm">
          The StackSkool Internship Program is structured to ensure a
          comprehensive learning experience:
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
            <h3>Orientation</h3>
            <p>
              Interns start with an orientation session to get acquainted with
              the company culture, policies, and expectations.
            </p>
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
      </section>
      {/*  */}
      <section>
        <h2 className="font-semibold text-3xl text-center mt-24 mb-[-4rem]">
        StackSkool Internship  ProgramFrequently Asked Questions (FAQs)
        </h2>
        <FAQAccordion/>
      </section>
    </div>
  );
};

export default Internships;
