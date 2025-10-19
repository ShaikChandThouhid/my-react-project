import styles from './Skincare.module.scss';
import banner from './assets/skincarebanner.avif'
import scroll1 from './assets/first.avif'
import scroll2 from './assets/first1.avif'
import scroll3 from './assets/first2.avif'
import scroll4 from './assets/first3.avif'
import scroll5 from './assets/first4.avif'
import scroll6 from './assets/first5.avif'
import skinscroll1 from './assets/sec.avif'
import skinscroll2 from './assets/sec2.avif'
import skinscroll3 from './assets/sec3.avif'
import skinscroll4 from './assets/sec4.avif'
import skinscroll5 from './assets/sev5.avif'
import skinscroll6 from './assets/sec6.avif'
import banner3 from './assets/banner3.avif'
import makeup1 from './assets/makeup1.avif'
import makeup2 from './assets/makeup2.avif'
import makeup3 from './assets/makeup3.avif'
import makeup4 from './assets/makeup4.avif'
import makeup5 from './assets/makeup5.avif'
import makeup6 from './assets/makeup6.avif'
import banner4 from './assets/banner4.avif'
import hair1 from './assets/hair1.avif'
import hair2 from './assets/hair2.avif'
import hair3 from './assets/hair3.avif'
import hair4 from './assets/hair4.avif'
import hair5 from './assets/hair5.avif'
import hair6 from './assets/hair6.avif'
import banner5 from './assets/banner5.avif'
import life2 from './assets/life2.avif'
import life3 from './assets/life3.avif'
import life4 from './assets/life4.avif'
import life5 from './assets/life5.avif'
import life6 from './assets/life6.avif'
import bebeicon from './assets/bebe-icon.png'
import shopbag from './assets/shop-bag.png'
import shopgicon from './assets/shop-gicon.svg'
import subauthor1 from './assets/141870942.avif'
import { useState, useEffect } from 'react';


function Article(){
  const categories =["All", "Skin", "Makeup", "Hair", "Lifestyle"];
  const [activeCategory, setActiveCategory] = useState("All");
  const banners={
   All:{
        image: banner,
    author: "Shivani Pathak",
    title: "Long Haircuts for Women: 30+ Trendy Styles to Transform Your Look",
    readtime: "5 MIN READ",
    Datetime: "09 OCT 25",
   },
   Skin:{
    image: banner,
    author: "Shivani Pathak",
    title: "Long Haircuts for Women: 30+ Trendy Styles to Transform Your Look",
    readtime: "5 MIN READ",
    Datetime: "09 OCT 25",
   },
   Makeup:{
    image: banner3,
    author: "Shivani Pathak",
    title: "Long Haircuts for Women: 30+ Trendy Styles to Transform Your Look",
    readtime: "5 MIN READ",
    Datetime: "09 OCT 25",
   },
    Hair:{
    image: banner4,
    author: "Shivani Pathak",
    title: "Long Haircuts for Women: 30+ Trendy Styles to Transform Your Look",
    readtime: "5 MIN READ",
    Datetime: "09 OCT 25",
   },
   Lifestyle:{
    image: banner5,
    author: "Shivani Pathak",
    title: "Long Haircuts for Women: 30+ Trendy Styles to Transform Your Look",
    readtime: "5 MIN READ",
    Datetime: "09 OCT 25",
   },
  };

  const scrollArticles=[
    {
      id:1,
      categories: "All",
      image: scroll1,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Frizzy Hair: : Causes, How to Get Rid of Frizz, Remedies & Effective Treatments",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
    {
      id:2,
      categories: "All",
      image: scroll2,
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "Pixie Cut Hairstyles: 30+ Chic and Trending Styles for Your Next Haircut",
      authorimg: subauthor1,
      authorName: "Shivani Pathak",
    },
     {
      id:3,
      image: scroll3,
      categories: "All",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
     {
      id:4,
      categories: "All",
      image: scroll4,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Derma Roller for Hair Growth: Benefits, How to Use & Side Effects You Must Know",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
      {
      id:5,
      categories: "All",
      image: scroll5,
      readTime: "3 MIN READ",
      dateTime: "3 OCT '25",
      title: "Trending Butterfly Cut: Who It Suits, Styling Tips & Care",
      authorimg: subauthor1,
      authorName: "Shivani Pathak",
    },
    {
      id:6,
      categories: "All",
      image: scroll6,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
       {
      id:7,
      categories: "Skin",
      image: skinscroll1,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
     {
      id:8,
      categories: "Skin",
      image: skinscroll2,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
     {
      id:9,
      categories: "Skin",
      image: skinscroll3,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
     {
      id:10,
      categories: "Skin",
      image: skinscroll4,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
     {
      id:11,
      categories: "Skin",
      image: skinscroll5,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
     {
      id:12,
      categories: "Skin",
      image: skinscroll6,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
    {
      id:13,
      categories: "Makeup",
      image: makeup1,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
    {
      id:14,
      categories: "Makeup",
      image: makeup2,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
   {
      id:15,
      categories: "Makeup",
      image: makeup3,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
    {
      id:16,
      categories: "Makeup",
      image: makeup4,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
  {
      id:17,
      categories: "Makeup",
      image: makeup5,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
   {
      id:18,
      categories: "Makeup",
      image: makeup6,
      readTime: "3 MIN READ",
      dateTime: "6 OCT '25",
      title: "Face Pack for Dry Skin: 10 Best DIY Recipes for Soft, Hydrated Skin",
      authorimg: subauthor1,
      authorName: "Sophin C",
    },
     {
      id:19,
      image: hair1,
      categories: "Hair",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:20,
      image: hair2,
      categories: "Hair",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:21,
      image: hair3,
      categories: "Hair",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:22,
      image: hair4,
      categories: "Hair",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:23,
      image: hair5,
      categories: "Hair",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:24,
      image: hair6,
      categories: "Hair",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:25,
      image: hair3,
      categories: "Lifestyle",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:26,
      image: life2,
      categories: "Lifestyle",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:27,
      image: life3,
      categories: "Lifestyle",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:28,
      image: life4,
      categories: "Lifestyle",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:29,
      image: life5,
      categories: "Lifestyle",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
      {
      id:30,
      image: life6,
      categories: "Lifestyle",
      readTime: "3 MIN READ",
      dateTime: "7 OCT '25",
      title: "How to Stop Balding: Causes, Treatments, and Prevention Tips",
      authorimg: subauthor1,
      authorName: "Pallavi Mehra",
    },
  ];
 
 const filteredArticles= activeCategory==="All"?scrollArticles:scrollArticles.filter((item)=>item.categories===activeCategory);
 const currentBanner=banners[activeCategory];
  return(
      <div className={styles.article}>
        <div className={styles.articlelinks}>
          <ul>
            {categories.map((cat,id)=>(
              <li key={id}><a href="#" onClick={(e)=>{e.preventDefault();setActiveCategory(cat);}}   className={activeCategory === cat ? styles.active : ""}>{cat}</a></li>
            ))}
          </ul>
        </div>
        <div className={styles.articlecontent}>
          <div className={styles.articleitem}>
           <div className={styles.banner}>
           
             <div className={styles.articlebanner}>
               <button className={styles.share}></button>
              <img src={currentBanner.image} alt="banner"/>
              <div className={styles.shadow}></div>
            </div>
            <div className={styles.bannertext}>
              <div className={styles.bannerauthor}>
                <div className={styles.divider1}></div>
                <div className={styles.authorimg}>
                  <img src={bebeicon} alt="bebe-icon" />
                </div>
                <p>{currentBanner.author}</p>
                <div className={styles.divider2}></div>
              </div>
              <h2>{currentBanner.title}</h2>
              <div className={styles.bannerdate}>
                <p>{currentBanner.readtime}</p>
                <p className={styles.dots}></p>
                <p>{currentBanner.Datetime}</p>
                <p className={styles.dots}></p>
                <div className={styles.dateimg}>
                  <img src={shopbag} alt="cart" />
                </div>
              </div>
            </div>
           </div>
            <div className={styles.subbanners}>
              {filteredArticles.map((item)=>(
                <div key={item.id} className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={item.image} alt="scroll1" />
                  <button className={styles.subshare}></button>
                </div>
                <div className={styles.subbannercontent}>
                  <div className={styles.subbannerdate}>
                    <p>{item.readTime}</p>
                    <p className={styles.subdots}></p>
                    <p>{item.dateTime}</p>
                    <div className={styles.subcart}>
                      <img src={shopgicon} alt="cart" />
                    </div>
                  </div>
                  <h3>{item.title}</h3>
                  <div className={styles.subauthor}>
                    <div className={styles.subauthorimg}>
                      <img src={item.authorimg} alt="" />
                    </div>
                    <p>{item.authorName}</p>
                  </div>
                </div>
              </div>
              ))}
            </div>
            
          </div>
           {(activeCategory ==="Skin" || activeCategory ==="Makeup" || activeCategory ==="Hair" || activeCategory ==="Lifestyle") && (
               <div className={styles.button}>
                <a href="#" className={styles.button}>Dive in <span></span></a>
               </div>
              )}
        </div>
      </div>
  );
}
export default Article;