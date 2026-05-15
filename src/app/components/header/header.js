import Image from "next/image";
import styles from "./header.module.css";
import Link from "next/link";

export default function Header() {
  return (

    <div className={styles.header}>
    <div className={styles.logo}>
      <Image src="/logo.svg" alt="Violin Shop" width={45} height={45} className={styles.logoImg} />
      <span className={styles.shopName}>Violin Shop</span>
    </div>
    
    <nav className={styles.nav}>
      <ul>
        <li className={styles.active}><Link href="/">Trang chủ</Link></li>
        <li>Sản phẩm</li>
        <li>Bộ sưu tập</li>
        <li><Link href="/blog">Blog</Link></li>
        <li><Link href="/about">Liên hệ</Link></li>
      </ul>
    </nav>

    <div className={styles.headerIcons}>
      <div className={styles.icon}>🔍</div>
      <div className={styles.icon}>
        🛒
        <span className={styles.cartBadge}>3</span>
      </div>
      <div className={styles.icon}>👤</div>
    </div>
  </div>
  );
}