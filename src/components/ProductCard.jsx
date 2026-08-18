// ProductCard menerima props:
// - image        : path gambar produk (string)
// - alt          : teks alt gambar (string)
// - title        : nama produk (string)
// - creator      : nama kreator (string)
// - price        : harga produk, contoh "Rp15.000" (string)
// - btnText      : teks tombol beli (string)
// - onBeli       : fungsi saat tombol Beli diklik — langsung bayar (function)
// - onAddToCart  : fungsi saat tombol Keranjang diklik — simpan dulu (function)

function ProductCard({ image, alt, title, creator, price, btnText, onBeli, onAddToCart }) {
  return (
    <article className="product__card">
      <img src={image} alt={alt} />

      <div className="product__body">
        <h3>{title}</h3>
        <p className="product__creator">Oleh {creator}</p>
        <p className="product__price">{price}</p>

        <div className="product__actions">
          {/* Langsung bayar */}
          <button
            className="btn btn--primary"
            onClick={() => onBeli({ title, price })}
          >
            {btnText}
          </button>

          {/* Simpan ke keranjang dulu */}
          <button
            className="btn btn--secondary"
            onClick={() => onAddToCart({ title, price })}
          >
            + Keranjang
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
