import styles from './Footer.module.scss'
import footerlogo from './assets/logo.svg'
function Footer(){
  return(
    <footer>
      <div className={styles.footer}>
        <div className={styles.content}>
          <h2>Join the club</h2>
          <p>Your exlusive access to all things beauty</p>
          <div className={styles.email}>
           <label htmlFor=""> <input type="email" placeholder='Enter Your Email Address'/></label>
            <button type="button">SIGN ME UP</button>
          </div>
          <div className={styles.terms}>
            <input type="checkbox" />
            <p>By continuing, I agree to receiving marketing communications (news, updates, offers) and online advertising tailored to my interests from trusted</p>
          </div>
          <div className={styles.footericons}>
            <a href="#" className={styles.facebook} target='_blank' aria-label='visit facebook'></a>
            <a href="#" className={styles.instagram} target='_blank' aria-label='visit instagram'></a>
            <a href="#" className={styles.youtube} target='_blank' aria-label='visit youtube'></a>
            <a href="#" className={styles.pintrest} target='_blank' aria-label='visit pintrest'></a>
          </div>
        </div>
        <div className={styles.footerbottom}>
          <img src={footerlogo} alt="logo" />
        </div>
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} BeBeautiful</p>

        </div>
      </div>
    </footer>

  );
}
export default Footer;