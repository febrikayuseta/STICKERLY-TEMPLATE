// Footer menerima props:
// - brand     : nama brand (string)
// - description : deskripsi singkat (string)
// - year      : tahun copyright (number)
// - waLink    : link WhatsApp lengkap, contoh "https://wa.me/6281234567890" (string)

function Footer({ brand, description, year, waLink }) {
  return (
    <footer className="footer" id="kontak">
      <div className="container">

        <h2>{brand}</h2>
        <p>{description}</p>

        <p className="footer__contact-label">Hubungi Kami</p>
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="footer__wa">
          WhatsApp
        </a>

        <p className="footer__copy">© {year} {brand}. All Rights Reserved.</p>

      </div>
    </footer>
  )
}

export default Footer
