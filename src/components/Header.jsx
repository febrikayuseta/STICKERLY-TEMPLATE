// Header menerima props:
// - logo        : nama brand (string)
// - navLinks    : array link navigasi [{label, href}]
// - ctaText     : teks tombol kanan (string)
// - ctaLink     : id section tujuan, contoh "kontak" (string)
// - cartCount   : jumlah item di keranjang (number)
// - onCartClick : fungsi saat icon keranjang diklik (function)

function Header({ logo, navLinks, ctaText, ctaLink, cartCount, onCartClick }) {

  // Fungsi scroll — kalau href diawali #, scroll ke section, kalau tidak buka link biasa
  function handleNavClick(e, href) {
    if (href.startsWith('#')) {
      e.preventDefault()
      document.getElementById(href.slice(1)).scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="header">
      <div className="container header__content">

        <h1 className="header__logo">{logo}</h1>

        <nav className="navbar">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button className="cart-btn" onClick={onCartClick}>
            🛒
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </button>

          <button
            className="btn btn--primary"
            onClick={(e) => handleNavClick(e, ctaLink)}
          >
            {ctaText}
          </button>
        </div>

      </div>
    </header>
  )
}

export default Header
