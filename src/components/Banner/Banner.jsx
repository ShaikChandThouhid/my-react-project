import { useEffect, useRef } from "react";
import styles from "./Banner.module.scss";
import bannerVideo from "./assets/banner.mp4";
import bannerVideo2 from "./assets/banner2.mp4";
import bannerVideo3 from "./assets/banner3.mp4";
import author from "./assets/bebe-redblack.png";

function Banner() {
  const bannerData = [
    {
      id: 1,
      video: bannerVideo,
      title: "The Best of Beauty: Every Iconic Beauty Look From Lakme Fashion Week 2025",
      author: "By Team BeBe",
      buttonText: "Dive in!",
    },
    {
      id: 2,
      video: bannerVideo2,
      title: "Redefining Glamour: Lakme Fashion Week Highlights 2025",
      author: "By Team BeBe",
      buttonText: "Explore!",
    },
    {
      id: 3,
      video: bannerVideo3,
      title: "Unveiling Trends: Beauty Takes Center Stage",
      author: "By Team BeBe",
      buttonText: "Discover!",
    },
  ];

  const bannerRef = useRef(null);
  const currentIndex = useRef(0);

  const scrollToIndex = (index) => {
    if (!bannerRef.current) return;
    bannerRef.current.scrollTo({
      left: index * bannerRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const scrollLeft = () => {
    if (!bannerRef.current) return;
    currentIndex.current =
      (currentIndex.current - 1 + bannerData.length) % bannerData.length;
    scrollToIndex(currentIndex.current);
  };

  const scrollRight = () => {
    if (!bannerRef.current) return;
    currentIndex.current = (currentIndex.current + 1) % bannerData.length;
    scrollToIndex(currentIndex.current);
  };

  // ✅ Auto-scroll every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      currentIndex.current = (currentIndex.current + 1) % bannerData.length;
      scrollToIndex(currentIndex.current);
    }, 4000);

    return () => clearInterval(interval);
  }, [bannerData.length]);

  return (
    <div className={styles.banner}>
      <button className={styles.leftarrow} onClick={scrollLeft}></button>
      <div className={styles.banneritems} ref={bannerRef}>
        {bannerData.map((item) => (
          <div key={item.id} className={styles.card}>
            <div className={styles.cardvd}>
              <video
                src={item.video}
                aria-label="banner video"
                autoPlay
                muted
                loop
                playsInline
              ></video>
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
                <a href="#">
                  {item.buttonText} <span></span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className={styles.rightarrow} onClick={scrollRight}></button>
    </div>
  );
}

export default Banner;
