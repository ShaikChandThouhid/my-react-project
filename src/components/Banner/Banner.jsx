import { useState, useEffect } from 'react';
import styles from './Banner.module.scss';
import bannerVideo from './assets/banner.mp4';
import bannerVideo2 from './assets/banner2.mp4';
import bannerVideo3 from './assets/banner3.mp4';
import author from './assets/bebe-redblack.png'
function Banner(){
  const slides=[
    {
    video: bannerVideo,
    title:"Tips and Tricks of Celebrity Makeup Artists",
    author: "By Team BeBe",
    buttonText: "Dive in!",
    buttonLink:"#",
    },
      {
    video: bannerVideo2,
    title:"Tips and Tricks of Celebrity Makeup Artists",
    author: "By Team BeBe",
    buttonText: "Dive in!",
    buttonLink:"#",
    },
      {
    video: bannerVideo3,
    title:"Tips and Tricks of Celebrity Makeup Artists",
    author: "By Team BeBe",
    buttonText: "Dive in!",
    buttonLink:"#",
    },
  ];
  const [current, setCurrent] =useState(0);
  useEffect(()=>{const interval=setInterval(()=>{
    setCurrent((prev)=>(prev+1)%slides.length);
  },5000);
  return()=>clearInterval(interval);
  },[slides.length]);
  const currentSlide=slides[current];
 return (
    <div className={styles.sliderBanner}>
      <div className={styles.banner}>
        <div className={styles.videoBanner}>
          {slides.map((slide, index) => (
            <video
              key={index}
              src={slide.video}
              autoPlay
              muted
              loop
              className={`${styles.slide} ${index === current ? styles.active : ''}`}
            ></video>
          ))}
        </div>

        <div className={styles.content}>
          <h2>{currentSlide.title}</h2>
          <div className={styles.author}>
            <div className={styles.authorImage}>
              <img src={author} alt={currentSlide.author} />
            </div>
            <div className={styles.divider}></div>
            <p>By {currentSlide.author}</p>
          </div>
          <div className={styles.bannerButton}>
            <a href={currentSlide.buttonLink}>
              {currentSlide.buttonText} <span></span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Banner;