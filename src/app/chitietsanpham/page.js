'use client'

import React from "react";
import SimpleSlider from "../components/slider/slider.js"; 
import Header from "../components/header/header.js";
import Footer from "../components/footer/footer.js";
import styles from "./chitietsanpham.module.css";

// IMPORT ĐÚNG ĐƯỜNG DẪN THEO CẤU TRÚC THƯ MỤC CỦA BẠN
import { productData, htmlContent } from "../components/product.js";

export default function ChiTietSanPham() {
  return (
    <div className={styles.container}>
      <Header />
      
      <main className={styles.mainContent}>
        {/* BREADCRUMB */}
        <div className={styles.breadcrumb}>
          <span>Bộ Dây & Bộ Kèn</span> <span>Nhạc Cụ Bộ Dây</span> <span>Đàn Violin</span> 
          <span className={styles.activeBreadcrumb}>{productData.name}</span>
        </div>

        <div className={styles.productTopSection}>
          <div className={styles.leftColumn}>
            <SimpleSlider /> 
          </div>

          <div className={styles.rightColumn}>
            <h1 className={styles.productName}>{productData.name}</h1>
            
            <div className={styles.metaRow}>
              <span>Mã sản phẩm: <strong>{productData.idCode}</strong></span>
              <span>Tình trạng: <strong>{productData.stock}</strong></span>
            </div>

            <div className={styles.priceContainer}>
              Giá: <span className={styles.oldPrice}>{productData.oldPrice} đ</span>
              <span className={styles.currentPrice}>{productData.currentPrice} đ</span>
            </div>

            <div className={styles.actionButtons}>
              <button className={styles.buyNowBtn}><strong>MUA NGAY</strong></button>
              <button className={styles.addToCartBtn}>🛒 Thêm vào giỏ</button>
            </div>

            <div className={styles.policyBlock}>
              <h3 className={styles.blockTitleRed}>Trọn bộ gồm</h3>
                <ol className={styles.policyList}>
                  {productData.policy.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
            </div>

        <div className={styles.descriptionSection}>
          <h2 className={styles.descriptionTitle}>Thông tin chi tiết sản phẩm</h2>
            <div className={styles.mota}>
              <div dangerouslySetInnerHTML={{ __html: htmlContent }}></div>
            </div>
          </div>
        </div>
      </div>
      </main>

      <Footer />
    </div>
  );
}