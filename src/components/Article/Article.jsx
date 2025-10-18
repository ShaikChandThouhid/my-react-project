import styles from './Article.module.scss';
import banner from './assets/articlebanner.avif'
import scroll1 from './assets/141923973.avif'
import scroll2 from './assets/141996419.avif'
import scroll3 from './assets/142001759.avif'
import scroll4 from './assets/142038536.avif'
import scroll5 from './assets/142045118.avif'
import scroll6 from './assets/142065871.avif'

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
            <div className={styles.articlebanner}>
              <img src={banner} alt="banner"/>
            </div>
            <div className={styles.subbanners}>
              <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll1} alt="scroll1" />
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll2} alt="scroll1" />
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll3} alt="scroll1" />
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll4} alt="scroll1" />
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll5} alt="scroll1" />
                </div>
              </div>
               <div className={styles.subbanner}>
                <div className={styles.subbannerimg}>
                  <img src={scroll6} alt="scroll1" />
                </div>
              </div>

            </div>
          </div>

        </div>
        
      </div>
  );
}
export default Article;