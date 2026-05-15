import Image from "next/image";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <div className={styles.item3}>
      <div className={styles.footerContent}>
        <div className={styles.footerCol}>
          <h4>Violin Shop</h4>
          <p>Chuyên cung cấp violin chính hãng</p>
          <p>📍 123 Đường ABC, Quận 12, TP.HCM</p>
          <p>📞 0123 456 789</p>
          <p>✉️ info@violinshop.com</p>
        </div>
        <div className={styles.footerCol}>
          <h4>Liên kết</h4>
          <ul>
            <li>Giới thiệu</li>
            <li>Sản phẩm</li>
            <li>Tin tức</li>
            <li>Tuyển dụng</li>
          </ul>
        </div>
        <div className={styles.footerCol}>
          <h4>Hỗ trợ</h4>
          <ul>
            <li>Hướng dẫn mua hàng</li>
            <li>Chính sách đổi trả</li>
            <li>Bảo hành</li>
            <li>Thanh toán</li>
          </ul>
        </div>
      </div>
      <div className={styles.copyright}>
        © 2026 Violin Shop. All rights reserved.
      </div>
    </div>
  );
}
