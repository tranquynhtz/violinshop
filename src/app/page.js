import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "./components/header/header.js"; 
import Footer from "./components/footer/footer.js"; 

export default function Home() {
  // Cập nhật danh sách sản phẩm Acutis từ hình ảnh
  const products = [
    { id: 0, img: "/violin_ayv3006.jpg", name: "Đàn violin Acutis AYV3006 size 3/4, 4/4", price: "2.000.000₫", old: "2.300.000₫", remain: 15, total: 20 },
    { id: 1, img: "/violin_ayv3005.jpg", name: "Đàn violin Acutis AYV3005 giá rẻ", price: "2.000.000₫", old: "2.300.000₫", remain: 10, total: 15 },
    { id: 2, img: "/violin_ayv3003.jpg", name: "Đàn violin Acutis AYV3003 cỡ 4/4", price: "2.000.000₫", old: "2.300.000₫", remain: 8, total: 12 },
    { id: 3, img: "/violin_ahv2103.jpg", name: "Đàn violin Acutis AHV2103 tặng vĩ", price: "2.800.000₫", old: "3.200.000₫", remain: 5, total: 10 },
    { id: 4, img: "/violin_ahv2203.jpg", name: "Đàn violin Acutis AHV2203 học tập", price: "3.000.000₫", old: "3.400.000₫", remain: 12, total: 20 },
    { id: 5, img: "/violin_ahv3302.jpg", name: "Đàn violin Acutis AHV3302 chất lượng", price: "4.000.000₫", old: "4.400.000₫", remain: 6, total: 10 },
  ];

  const categories = ["Violin 4/f4", "Violin 3/4", "Violin 1/2", "Violin 1/4", "Phụ kiện"];
  
  const promotions = [
    { icon: "🚚", title: "Miễn phí vận chuyển", desc: "Cho đơn hàng từ 5 triệu" },
    { icon: "🛡️", title: "Bảo hành 12 tháng", desc: "Chính hãng 100%" },
    { icon: "🎁", title: "Quà tặng hấp dẫn", desc: "Kèm phụ kiện cao cấp" },
    { icon: "💳", title: "Thanh toán linh hoạt", desc: "Trả góp 0% lãi suất" },
  ];

  return (
    <div className={styles.container}>
      <Header/>
      
      {/* Banner */}
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <h1 className={styles.bannerTitle}>Âm thanh <span className={styles.highlight}>đẳng cấp</span></h1>
          <button className={styles.bannerBtn}>Xem ngay</button>
        </div>
        <div className={styles.bannerImage}>
          <Image src="/R.jpg" alt="Violin" width={450} height={280} className={styles.bannerImg} />
        </div>
      </div>

      {/* Categories */}
      <div className={styles.categories}>
        <h2 className={styles.sectionTitle}>Danh mục sản phẩm</h2>
        <div className={styles.categoryList}>
          {categories.map((item, i) => (
            <div key={i} className={styles.categoryItem}>
              <div className={styles.categoryIcon}>🎻</div>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className={styles.featuredSection}>
        <h2 className={styles.sectionTitle}>Sản phẩm nổi bật</h2>
        <div className={styles.mainContent}>
          {products.map((p) => (
            <div key={p.id} className={styles.product}>
              <div className={styles.productBadge}>HOT</div>
              
              {/* Link ảnh */}
              <Link href={`/chitietsanpham?id=${p.id}`} className={styles.productLink}>
                <div className={styles.productImage}>
                  {/* Chú ý: Hãy đảm bảo file ảnh này có trong thư mục public của bạn */}
                  <img src={p.img} alt={p.name} className={styles.productImg} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                </div>
              </Link>

              <div className={styles.productInfo}>
                {/* Link tên sản phẩm */}
                <Link href={`/chitietsanpham?id=${p.id}`} className={styles.nameLink}>
                  <h3 className={styles.productName}>{p.name}</h3>
                </Link>
                
                <div className={styles.productPrice}>
                  <strong className={styles.price}>{p.price}</strong>
                  <span className={styles.oldPrice}>{p.old}</span>
                </div>

                <div className={styles.stockStatus}>
                  Tình trạng: <span className={styles.inStock}>Còn hàng</span>
                </div>

                <div className={styles.productRemain}>
                  <div className={styles.stockBar}>
                    <div className={styles.stockFill} style={{ width: `${(p.remain / p.total) * 100}%` }}></div>
                  </div>
                  <span className={styles.stockText}>Còn {p.remain}/{p.total} suất ưu đãi</span>
                </div>

                <div className={styles.productActions}>
                  <Link href={`/chitietsanpham?id=${p.id}`} className={styles.buyBtn}>
                    Mua ngay
                  </Link>
                  <button className={styles.cartBtn}>🛒</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promotions */}
      <div className={styles.promotion}>
        {promotions.map((item, i) => (
          <div key={i} className={styles.promoBox}>
            <div className={styles.promoIcon}>{item.icon}</div>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div className={styles.newsletter}>
        <h3>Đăng ký nhận ưu đãi</h3>
        <p>Nhận thông tin sản phẩm mới và khuyến mãi đặc biệt</p>
        <div className={styles.subscribeForm}>
          <input type="email" placeholder="Nhập email của bạn" className={styles.emailInput} />
          <button className={styles.subscribeBtn}>Đăng ký</button>
        </div>
      </div>
      
      <Footer/>
    </div>
  );
}