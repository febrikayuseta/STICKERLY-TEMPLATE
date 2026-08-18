import ProductCard from './ProductCard'

// ProductSection menerima props:
// - title          : judul section (string)
// - products       : array data produk [{image, alt, title, creator, price}]
// - btnText        : teks tombol beli untuk semua card (string)
// - onBeli        : fungsi saat tombol Beli diklik (function)
// - onAddToCart   : fungsi saat tombol Keranjang diklik (function)

function ProductSection({ title, products, btnText, onBeli, onAddToCart }) {
  return (
    <section className="product" id="produk">
      <div className="container">

        <h2 className="section-title">{title}</h2>

        <div className="product__grid">
          {/* Loop setiap produk dan render ProductCard */}
          {products.map((item) => (
            <ProductCard
              key={item.title}
              image={item.image}
              alt={item.alt}
              title={item.title}
              creator={item.creator}
              price={item.price}
              btnText={btnText}
              onBeli={onBeli}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default ProductSection
