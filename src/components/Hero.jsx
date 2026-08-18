// Hero menerima props:
// - label        : teks kecil di atas judul (string)
// - title        : judul besar (string)
// - description  : paragraf penjelasan (string)
// - imageSrc     : path gambar banner (string)
// - imageAlt     : teks alt gambar (string)
// - primaryBtn   : teks tombol utama (string)
// - secondaryBtn : teks tombol kedua (string)

function Hero({ label, title, description, imageSrc, imageAlt, primaryBtn, secondaryBtn }) {
  return (
    <section className="hero" id="home">
      <div className="container hero__content">

        {/* Bagian teks kiri */}
        <div className="hero__text">
          <p className="hero__label">{label}</p>
          <h2 className="hero__title">{title}</h2>
          <p className="hero__description">{description}</p>

          <div className="hero__button">
            <a href="#produk" className="btn btn--primary">{primaryBtn}</a>
            <a href="#" className="btn btn--secondary">{secondaryBtn}</a>
          </div>
        </div>

        {/* Bagian gambar kanan */}
        <div className="hero__image">
          <img src={imageSrc} alt={imageAlt} />
        </div>

      </div>
    </section>
  )
}

export default Hero
