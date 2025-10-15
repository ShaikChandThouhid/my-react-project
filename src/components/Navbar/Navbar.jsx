import {use, useState} from 'react'
import logo from './assets/bebe-logo.png'
import styles from './Navbar.module.scss'
import search from './assets/bebe-search.svg'
import cart from './assets/bebe-cart.svg'
function Navbar(){
  const [menuOpen, setMenuOpen]=useState(false);
  const toggleMenu=()=>{
    setMenuOpen((prev)=>!prev);
  }
  const navItems = [
  "Skin",
  "Hair",
  "Makeup",
  "Wellbeing",
  "Lifestyle",
  "Men",
  "Bepicks",
  "About Us"
];
  return(
    <header>
       <div className={styles.navbar}>
        <div className={styles.hamburger} onClick={toggleMenu}>
        </div>
        <div className={styles.headerlogo}>
          <img src={logo} alt="logo" />
        </div>
        <div className={`${styles.mobilemenu} ${menuOpen ? styles.active : ''}`}>
           <ul>
            {navItems.map((item, index)=>(
              <li key={index}> <a href="#">{item}</a></li>
            ))}
          </ul>

        </div>
        <div className={styles.navlinks}>
        <ul>
            {navItems.map((item, index)=>(
              <li key={index}> <a href="#">{item}</a></li>
            ))}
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