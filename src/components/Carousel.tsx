// import * as React from "react";
// import Image from "next/image";
// import { useState, useEffect } from "react";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel";
// import Autoplay from "embla-carousel-autoplay";

// export function CarouselFunc() {
//   const images = [
//     {
//       src: "../../public/images/comapnies-logo/pic.PNG",
//       alt: "Tata Group",
//     },
//     {
//       src: "../../public/images/comapnies-logo/pic1.PNG",
//       alt: "Tata",
//     },
//     {
//       src: "../../public/images/comapnies-logo/pic2.PNG",
//       alt: "Schneider Electric",
//     },
//     { src: "/images/tcs.png", alt: "TCS" },
//     {
//         src:"../../public/images/comapnies-logo/pic3.PNG",
//         alt: "Tata Group",
//       },
//       {
//         src: "../../public/images/comapnies-logo/pic4.PNG",
//         alt: "Tata",
//       },
//       {
//         src: "../../public/images/comapnies-logo/pic5.PNG",
//         alt: "Schneider Electric",
//       },
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) =>
//         prevIndex === images.length - 1 ? 0 : prevIndex + 1
//       );
//     }, 2000); // Autoplay speed in milliseconds

//     return () => clearInterval(interval);
//   }, [images.length]);

//   return (
//     <Carousel
//       plugins={[
//         Autoplay({
//           delay: 2000,
//         }),
      
//       ]}
//       className="w-full py-10"
//     >
//       <CarouselContent className="flex gap-5 sm:gap-20 items-center overflow-hidden">
//         {images.map((image, index) => (
//           <CarouselItem key={index} className="basis-1/3 lg:basis-1/6">
//             <Image
//               src={image.src}
//               alt={image.alt}
//               className="h-9 sm:h-14 object-contain"
//               width={300}
//               height={500}
//             />
//           </CarouselItem>
//         ))}
//       </CarouselContent>
//     </Carousel>
//   );
// }


import * as React from "react";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export function CarouselFunc() {
  const images = [
    {
      src: "/images/comapnies-logo/pic.png",
      alt: "Tata Group",
    },
    {
      src: "/images/comapnies-logo/pic1.png",
      alt: "Tata",
    },
    {
      src: "/images/comapnies-logo/pic2.png",
      alt: "Schneider Electric",
    },
    { src: "/images/comapnies-logo/pic3.png",
       alt: "TCS" },
    {
      src: "/images/comapnies-logo/pic4.png",
      alt: "Tata Group",
    },
    {
      src: "/images/comapnies-logo/pic5.png",
      alt: "Tata",
    },
    {
      src: "/images/comapnies-logo/pic6.png",
      alt: "Schneider Electric",
    },
    {
      src: "/images/comapnies-logo/pic7.png",
      alt: "Schneider Electric",
    },
    {
      src: "/images/comapnies-logo/pic8.png",
      alt: "Schneider Electric",
    },
    {
      src: "/images/comapnies-logo/pic9.png",
      alt: "Schneider Electric",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000); // Autoplay speed in milliseconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      className="w-full py-10 overflow-hidden"
    >
      <CarouselContent className="flex gap-5 sm:gap-20 items-center">
        {images.map((image, index) => (
          <CarouselItem
            key={index}
            className="basis-1/3 lg:basis-1/6 overflow-hidden"
          >
            <Image
              src={image.src}
              alt={image.alt}
              className="h-10 sm:h-14 object-contain w-full"
              width={300}
              height={500}
              style={{ objectFit: "contain" }}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
