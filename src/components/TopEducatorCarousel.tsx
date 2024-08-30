"use client";
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

type CarouselData = {
  img: string;
  name:string;
};

const data: CarouselData[] = [
  {
    img: `/images/img1.jpg`,
    name:`logotype`
  },
  {
    img: `/images/img2.jpg`,
    name:`logotype`
  },
  {
    img: `/images/img7.jpg`,
    name:`logotype`
  },
  {
    img: `/images/img4.jpg`,
    name:`logotype`
  },
  {
    img: `/images/img5.jpg`,
    name:`logotype`
  },
];

const TopEducatorCarousel: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      AOS.init({ duration: 1000 });
    }
  }, []);
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false, // Disable default arrows
    responsive: [
      {
        breakpoint: 767, // Mobile breakpoint (sm in Tailwind is 640px)
        settings: {
          slidesToShow: 2, // Show 1 slide on mobile
        },
      },
    ],
  };

  

  return (
    <div className="w-full sm:w-3/4 m-auto">
      <div className="mt-20 ">
        <Slider {...settings}>
          {data.map((d) => (
            <div key={d.name} className="h-auto text-white rounded-xl">
              <div className="h-56 text-white flex justify-center items-center m-5">
                <Image
                  src={d.img}
                  alt={d.name}
                  width={200}
                  height={300}
                  className="h-full w-auto object-cover border-2 border-blue-700 rounded-lg" 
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

export default TopEducatorCarousel;


