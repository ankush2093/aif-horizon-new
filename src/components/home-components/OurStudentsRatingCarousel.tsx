

// "use client";
// import { useEffect } from 'react';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Image from "next/image";

// type StudentsRating = {
//   img: string;
//   name: string;
// };

// const data: StudentsRating[] = [
//   {
//     img: `/images/rating1.jpg`,
//     name: `logotype`
//   },
//   {
//     img: `/images/rating2.jpg`,
//     name: `logotype`
//   },
//   {
//     img: `/images/rating3.jpg`,
//     name: `logotype`
//   },
//   {
//     img: `/images/rating4.jpg`,
//     name: `logotype`
//   },
//   {
//     img: `/images/rating1.jpg`,
//     name: `logotype`
//   },
// ];

// const OurStudentsRatingCarousel: React.FC = () => {
//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       AOS.init({ duration: 1000 });
//     }
//   }, []);

//   const settings = {
//     infinite: true,
//     speed: 500,
//     slidesToShow: 2, // Default to showing 2 slides
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     arrows: true, // Disable default arrows
//     responsive: [
//       {
//         breakpoint: 640, // Mobile breakpoint (sm in Tailwind is 640px)
//         settings: {
//           slidesToShow: 1, // Show 1 slide on mobile
//         },
//       },
//     ],
//   };

//   return (
//     <div className="w-full sm:w-3/4 m-auto">
//       <div className="mt-20">
//         <Slider {...settings}>
//           {data.map((d) => (
//             <div key={d.name} className=" text-white rounded-xl">
//               <div className=" min-h-6 min-w-72 m-5  text-white flex justify-center items-center">
//                 <Image
//                   src={d.img}
//                   alt={d.name}
//                   width={600}
//                   height={200}
//                   className="h-full w-auto object-cover border-none rounded-lg" 
//                   data-aos="zoom-in" 
//                 />
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default OurStudentsRatingCarousel;


"use client";
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

type StudentsRating = {
  img: string;
  name: string;
};

const data: StudentsRating[] = [
  {
    img: `/images/rating1.jpg`,
    name: `logotype`
  },
  {
    img: `/images/rating2.jpg`,
    name: `logotype`
  },
  {
    img: `/images/rating3.jpg`,
    name: `logotype`
  },
  {
    img: `/images/rating4.jpg`,
    name: `logotype`
  },
  {
    img: `/images/rating1.jpg`,
    name: `logotype`
  },
];

const OurStudentsRatingCarousel: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      AOS.init({ duration: 1000 });
    }
  }, []);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 2, // Default to showing 2 slides
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true, // Disable default arrows
    responsive: [
      {
        breakpoint: 767, // Mobile breakpoint (sm in Tailwind is 640px)
        settings: {
          slidesToShow: 1, // Show 1 slide on mobile
          arrows: false,
        },
      },
    ],
  };

  return (
    <div className="w-full sm:w-3/4 m-auto">
      <div className="mt-20">
        <Slider {...settings}>
          {data.map((d) => (
            <div key={d.name} className="text-white rounded-xl">
              <div className="min-h-6 min-w-72 m-5 text-white flex justify-center items-center">
                <Image
                  src={d.img}
                  alt={d.name}
                  width={600}
                  height={400} // Adjust height to show full content
                  className="h-auto w-full object-cover border-none rounded-lg" 
                  data-aos="zoom-in" 
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default OurStudentsRatingCarousel;
