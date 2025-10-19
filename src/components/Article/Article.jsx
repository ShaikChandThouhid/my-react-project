import styles from './Article.module.scss';
import banner from './assets/articlebanner.avif'
import scroll1 from './assets/141923973.avif'
import scroll2 from './assets/141996419.avif'
import scroll3 from './assets/142001759.avif'
import scroll4 from './assets/142038536.avif'
import scroll5 from './assets/142045118.avif'
import scroll6 from './assets/142065871.avif'
import bebeicon from './assets/bebe-icon.png'
import shopbag from './assets/shop-bag.png'
import shopgicon from './assets/shop-gicon.svg'
import subauthor1 from './assets/141870942.avif'

function Article(){
  return(
      <div className={styles.article}>
        <div className={styles.articlelinks}>
          <ul>
            <li><a href="#">All</a></li>
            <li><a href="#">Skin</a></li>
            <li><a href="#">Makeup</a></li>
            <li><a href="#">Hair</a></li>
            <li><a href="#">Lifestyle</a></li>
          </ul>
        </div>
        <div className={styles.articlecontent}>
          <div className={styles.articleitem}>
           <div className={styles.banner}>
           
             <div className={styles.articlebanner}>
               <button className={styles.share}></button>
              <img src={banner} alt="banner"/>
              <div className={styles.shadow}></div>
            </div>
            <div className={styles.bannertext}>
              <div className={styles.bannerauthor}>
                <div className={styles.divider1}></div>
                <div className={styles.authorimg}>
                  <img src={bebeicon} alt="bebe-icon" />
                </div>
                <p>Shivani Pathak</p>
                <div className={styles.divider2}></div>
              </div>
              <h2>Long Haircuts for Women: 30+ Trendy Styles to Transform Your Look</h2>
              <div className={styles.bannerdate}>
                <p>5 MIN READ</p>
                <p className={styles.dots}></p>
                <p>09 OCT 25</p>
                <p className={styles.dots}></p>
                <div className={styles.dateimg}>
                  <img src={shopbag} alt="cart" />
                </div>
              </div>
            </div>
           </div>
            <div className={styles.subbanners}>
              <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll1} alt="scroll1" />
                  <button className={styles.subshare}></button>
                </div>
                <div className={styles.subbannercontent}>
                  <div className={styles.subbannerdate}>
                    <p>3 MIN READ</p>
                    <p className={styles.subdots}></p>
                    <p>7 OCT '25</p>
                    <div className={styles.subcart}>
                      <img src={shopgicon} alt="cart" />

                    </div>

                  </div>
                  <h3>How to Stop Balding: Causes, Treatments, and Prevention Tips</h3>
                  <div className={styles.subauthor}>
                    <div className={styles.subauthorimg}>
                      <img src={subauthor1} alt="" />
                    </div>
                    <p>Pallavi Mehra</p>


                  </div>

                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll2} alt="scroll1" />
                   <button className={styles.subshare}></button>
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll3} alt="scroll1" />
                   <button className={styles.subshare}></button>
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll4} alt="scroll1" />
                   <button className={styles.subshare}></button>
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll5} alt="scroll1" />
                   <button className={styles.subshare}></button>
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll6} alt="scroll1" />
                   <button className={styles.subshare}></button>
                </div>
              </div>

            </div>
          </div>

        </div>
        
      </div>
  );
}
export default Article;