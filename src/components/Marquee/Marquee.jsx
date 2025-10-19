import styles from './Marquee.module.scss';

function Marquee() {
  const items = [
    'Beauty hacks',
    'Fresh takes',
    'Expert opinions',
    'Wellness guides',
    'Hot trends'
  ];

  const doubled = [...items, ...items, ...items];

  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {doubled.map((text, index) => (
          <div key={index} className={styles.item}>
            <span className={styles.star}></span>
            <span className={styles.text}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
