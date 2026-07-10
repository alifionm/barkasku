"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const ads = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&h=400&q=80",
    title: "Promo Elektronik",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&w=1200&h=400&q=80",
    title: "Diskon Perabotan Kos",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1512418490979-92798cec1380?auto=format&fit=crop&w=1200&h=400&q=80",
    title: "Jual Beli Gadget",
  }
];

export default function AdsCarousel() {
  const plugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      <Carousel
        plugins={[plugin.current]}
        className="w-full relative group rounded-2xl overflow-hidden"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {ads.map((ad) => (
            <CarouselItem key={ad.id}>
              <div className="relative w-full aspect-[21/9] md:aspect-[3/1] rounded-2xl overflow-hidden bg-gray-100">
                <Image
                  src={ad.image}
                  alt={ad.title}
                  fill
                  className="object-cover"
                  priority={ad.id === 1}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center p-6 md:p-12">
                  <h2 className="text-white text-2xl md:text-4xl font-bold max-w-md drop-shadow-md">
                    {ad.title}
                  </h2>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
          <CarouselPrevious className="left-4 bg-white/80 hover:bg-white border-none" />
          <CarouselNext className="right-4 bg-white/80 hover:bg-white border-none" />
        </div>
      </Carousel>
    </div>
  );
}
