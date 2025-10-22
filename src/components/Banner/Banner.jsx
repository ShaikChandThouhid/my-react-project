import { useState, useEffect } from 'react';
import styles from './Banner.module.scss';
import bannerVideo from './assets/banner.mp4';
import bannerVideo2 from './assets/banner2.mp4';
import bannerVideo3 from './assets/banner3.mp4';
import author from './assets/bebe-redblack.png'
function Banner(){
  const bannerData=[
    {
      id:1,
      video: bannerVideo,
      title:"The Best of Beauty: Every Iconic Beauty Look From Lakme Fashion Week 2025",
      author:"By Team BeBe",
      buttonText: "Dive in!",
    },
      {
      id:2,
      video: bannerVideo2,
      title:"The Best of Beauty: Every Iconic Beauty Look From Lakme Fashion Week 2025",
      author:"By Team BeBe",
      buttonText: "Dive in!",
    },
      {
      id:3,
      video: bannerVideo3,
      title:"The Best of Beauty: Every Iconic Beauty Look From Lakme Fashion Week 2025",
      author:"By Team BeBe",
      buttonText: "Dive in!",
    },
  ]
  return(
    <div className={styles.banner}>
      <div className={styles.banneritems}>
        {bannerData.map((item)=>(
          <div key={item.id} className={styles.card}>
          <div className={styles.cardvd}>
            <video src={item.video} aria-label='banner video' autoPlay muted loop playsInline></video>
          </div>
          <div className={styles.cardcontent}>
            <h2>{item.title}</h2>
            <div className={styles.cardauthor}>
              <div className={styles.authorimg}>
                <img src={author} alt="author" />
              </div>
              <div className={styles.divider}></div>
              <p>{item.author}</p>
            </div>
            <div className={styles.bannerbutton}>
              <a href="#">{item.buttonText} <span></span></a>
            </div>
          </div>
        </div>
        )
        )}
      </div>
    </div>
  );
}
export default Banner;