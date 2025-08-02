'use client';

import React from 'react';
import { CardCarousel } from '../ui/card-carousel';

export default function CardCarouselSection() {
  const images = [
    { src: '/carousel/1.png', alt: 'Image 1' },
    { src: '/carousel/2.png', alt: 'Image 2' },
    { src: '/carousel/3.png', alt: 'Image 3' },
    { src: '/carousel/4.png', alt: 'Image 4' },
  ];

  return (
    <div className="w-full py-8">
      {/* Optional heading */}
      {/* <h2 className="mb-4 text-center text-2xl font-semibold text-white">School Highlights</h2> */}

      <CardCarousel
        images={images}
        autoplayDelay={2000}
        showPagination={true}
        showNavigation={true}
      />
    </div>
  );
}
