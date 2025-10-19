import styles from './Products.module.scss'
import product1 from './assets/product1.avif'
import product2 from './assets/product2.avif'
import product3 from './assets/product3.avif'
import product4 from './assets/product4.avif'
import product5 from './assets/product5.avif'
import product6 from './assets/product6.avif'
import { useState, useEffect, useRef } from 'react'

function Products(){
  const listRef =useRef(null);

  const [canScrollLeft, setCanScroll]=useState(false);
  const scrollLeft=()=>{
    listRef.current.scrollBy({left:-375, behavior:"smooth"});
    setTimeout(()=>{
      setCanScroll(listRef.current.scrollLeft>0);
    },375);
  };
  const scrollright=()=>{
    listRef.current.scrollBy({left:375, behavior:"smooth"});
    setCanScroll(true);
  };
  const productData=[
    {
      id:1,
      image: product1,
      title: "Natural Argan Oil & Lavender Sulfate Free Anti-Frizz Shampoo - 400ml",
      price: "₹ 658",
      tax: "(MRP Inclusive of taxes)",
      buttonText: "View",
    },
     {
      id:2,
      image: product2,
      title: "Natural Argan Oil & Lavender Sulfate Free Anti-Frizz Shampoo - 400ml",
      price: "₹ 658",
      tax: "(MRP Inclusive of taxes)",
      buttonText: "View",
    },
     {
      id:3,
      image: product3,
      title: "Natural Argan Oil & Lavender Sulfate Free Anti-Frizz Shampoo - 400ml",
      price: "₹ 658",
      tax: "(MRP Inclusive of taxes)",
      buttonText: "View",
    },
     {
      id:4,
      image: product4,
      title: "Natural Argan Oil & Lavender Sulfate Free Anti-Frizz Shampoo - 400ml",
      price: "₹ 658",
      tax: "(MRP Inclusive of taxes)",
      buttonText: "View",
    },
     {
      id:5,
      image: product5,
      title: "Natural Argan Oil & Lavender Sulfate Free Anti-Frizz Shampoo - 400ml",
      price: "₹ 658",
      tax: "(MRP Inclusive of taxes)",
      buttonText: "View",
    },
     {
      id:6,
      image: product6,
      title: "Natural Argan Oil & Lavender Sulfate Free Anti-Frizz Shampoo - 400ml",
      price: "₹ 658",
      tax: "(MRP Inclusive of taxes)",
      buttonText: "View",
    },
  ]
  return(
    <div className={styles.product}>
      <div className={styles.title}>
        <h3>Be Picks</h3>
      </div>
      <div className={styles.listing} ref={listRef}>
       {productData.map((pd)=>(
         <div key={pd.id} className={styles.item}>
          <div className={styles.itemimg}>
              <img src={pd.image} alt="product" />
          </div>
          <div className={styles.itemcontent}>
            <h4>{pd.title}</h4>
            <p className={styles.price}>{pd.price}</p>
            <p className={styles.taxes}>{pd.tax}</p>
          </div>
          <div className={styles.button}>
            <a href="#">{pd.buttonText} <span></span></a>
          </div>
        </div>
       )
      )}
      </div>
      <div className={styles.nav}>
            <div 
          className={`${styles.leftarrow} ${!canScrollLeft ? styles.disabled : ''}`} 
          onClick={canScrollLeft ? scrollLeft : null}
        ></div>
         <div className={styles.rightarrow} onClick={scrollright}>
      </div>
      </div>
      <div className={styles.productbutton}>
        <a href="#">Let's dive in! <span></span></a>
      </div>
    </div>
  );
}
export default Products 