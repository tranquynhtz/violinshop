'use client'

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./simpleslider.module.css";

export default function SimpleSlider() {
  const images = [
    "/violin_ayv3005.jpg",
    "/violin2.jpg",
    "/violin3.jpg",
    "/violin_ayv3006.jpg"
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Hiện 3 ảnh nhỏ
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
  };

  return (
    <div className={styles.verticalStack}>
      {/* 1. KHUNG ẢNH CHÍNH Ở TRÊN */}
      <div className={styles.mainImageContainer}>
        <img src={images[0]} alt="Main product" className={styles.bigImg} />
      </div>

      {/* 2. SLIDER NẰM NGANG Ở DƯỚI (ẢNH NHỎ) */}
      <div className={styles.bottomSlider}>
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index} className={styles.thumbItem}>
              <div className={styles.thumbBox}>
                <img src={img} alt={`Thumb ${index}`} />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}