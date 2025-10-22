import styles from './Bannerlingo.module.scss'
import dog from './assets/140144439.mp4'
function Bannerlingo(){
  return(
    <div className={styles.bannerlingo}>
      <div className={styles.title}>
        <h2>Beauty lingo: <br/> from A to Z</h2>
        <div className={styles.button}>
          <a href="#">Open Beautypedia <span className={styles.arrow1}></span></a>
        </div>
      </div>
      <div className={styles.veido}>
        <video src={dog} autoPlay loop muted playsInline></video>
      </div>
      <div className={styles.button2}>
        <a href="#">Open Beautypedia  <span className={styles.arrow}></span></a>
       
      </div>
    </div>
  );
}
export default Bannerlingo;