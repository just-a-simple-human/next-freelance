"use client";

import { StatCard } from "./stat-card";
import { IStat } from "./stats.type";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

interface IProps {
  stats: IStat[];
}

export function StatsCarousel({ stats }: IProps) {
  return (
    <Swiper
      className="max-w-full"
      direction="horizontal"
      spaceBetween={16}
      loop={true}
      centeredSlides={false}
      watchSlidesProgress={true}
      breakpoints={{
        320: {
          slidesPerView: 1.75,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 24,
          enabled: false,
        },
      }}
      modules={[Autoplay]}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      onSwiper={(swiper) => {
        if (stats.length <= 3) {
          swiper.loopDestroy();
        }
      }}
    >
      {stats.map((stat) => (
        <SwiperSlide key={stat.title}>
          <StatCard {...stat} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
