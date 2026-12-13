"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { ImQuotesLeft } from "react-icons/im";
import { useLanguage } from "@/components/language/LanguageProvider";

import "swiper/css";
import "swiper/css/pagination";

const MyApproach = () => {
  const { t } = useLanguage();

  return (
    <Swiper
      loop={false}
      className="w-full max-w-[400px] sm:max-w-[600px] bg-secondary rounded-lg"
    >
      {t.about.approach.map((item) => (
        <SwiperSlide key={item.name}>
          <div className="flex px-8 py-6 gap-8">
            <ImQuotesLeft className="hidden xl:flex text-8xl text-accent shrink-0" />

            <div className="flex flex-col gap-2">
              <p>{item.message}</p>
              <p className="self-end text-accent font-semibold">
                {item.name}
              </p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default MyApproach;