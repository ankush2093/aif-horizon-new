import * as React from "react";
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
      src: "https://wallpapers.com/images/hd/tata-group-logo-blue-background-9vd42blt9qbkojyn-2.jpg",
      alt: "Tata Group",
    },
    {
      src: "https://assets.weforum.org/organization/image/zi9nDJtala6zQPx3QnYXeyv9fCkCkvMiJFF6dVir1kE.jpeg",
      alt: "Tata",
    },
    {
      src: "https://www.pc-tablet.co.in/wp-content/uploads/2024/06/Xerox-Partners-with-TCS-for-IT-Upgrade-Using-Cloud-and-AI.png",
      alt: "Schneider Electric",
    },
    { src: "/images/tcs.png", alt: "TCS" },
    {
        src: "https://wallpapers.com/images/hd/tata-group-logo-blue-background-9vd42blt9qbkojyn-2.jpg",
        alt: "Tata Group",
      },
      {
        src: "https://assets.weforum.org/organization/image/zi9nDJtala6zQPx3QnYXeyv9fCkCkvMiJFF6dVir1kE.jpeg",
        alt: "Tata",
      },
      {
        src: "https://www.pc-tablet.co.in/wp-content/uploads/2024/06/Xerox-Partners-with-TCS-for-IT-Upgrade-Using-Cloud-and-AI.png",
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
      className="w-full py-10"
    >
      <CarouselContent className="flex gap-5 sm:gap-20 items-center">
        {images.map((image, index) => (
          <CarouselItem key={index} className="basis-1/3 lg:basis-1/6">
            <img
              src={image.src}
              alt={image.alt}
              className="h-9 sm:h-14 object-contain"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

