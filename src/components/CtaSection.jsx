// CtaSection menerima props:
// - title    : judul utama (string)
// - subtitle : teks kecil di bawah judul (string)
// - btnText  : teks tombol (string)
// - targetId : id section tujuan scroll, contoh "kontak" (string)

function CtaSection({ title, subtitle, btnText, targetId }) {
  function handleScroll() {
    // Cari element dengan id tersebut lalu scroll ke sana
    document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="cta">
      <div className="container cta__content">
        <h2 className="cta__title">{title}</h2>
        <p className="cta__subtitle">{subtitle}</p>
        <button onClick={handleScroll} className="btn cta__btn">{btnText}</button>
      </div>
    </section>
  )
}

export default CtaSection
