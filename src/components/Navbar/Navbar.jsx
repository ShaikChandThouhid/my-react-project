import logo from './assets/bebe-logo.png'
import styles from './Navbar.module.css'
import search from './assets/bebe-search.svg'
import cart from './assets/bebe-cart.svg'
function Navbar(){
  return(
    <header>
      <div className={styles.width}>
       <div className={styles.headerlogo}>
        <img src={logo} alt="logo" />
       </div>
       <div className={styles.navlinks}>
        <ul>
          <li><a href="#">Skin</a></li>
          <li><a href="#">Hair</a></li>
          <li><a href="#">Makeup</a></li>
          <li><a href="#">Wellbeing</a></li>
          <li><a href="#">Lifestyle</a></li>
          <li><a href="#">Men</a></li>
          <li><a href="#">Bepicks</a></li>
          <li><a href="#">About Us</a></li>
        </ul>
       </div>
       <div className={styles.navicons}>
        <button className={styles.search}><img src={search} alt="search" /></button>
        <button className={styles.cart}><img src={cart} alt="cart" /></button>
       </div>
       </div>
    </header>

  );
}
export default Navbar;