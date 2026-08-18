import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategorySection from './components/CategorySection'
import ProductSection from './components/ProductSection'
import AboutSection from './components/AboutSection'
import Footer from './components/Footer'
import PaymentModal from './components/PaymentModal'
import CartModal from './components/CartModal'
import CtaSection from './components/CtaSection'

// ============================================================
// DATA
// ============================================================

const navLinks = [
  { label: 'Home',               href: '#home' },
  { label: 'Kategori',           href: '#kategori' },
  { label: 'Produk',             href: '#produk' },
  { label: 'Kontak',             href: '#kontak' },
  { label: 'Explore Collection', href: '#kontak' },
]

const categories = [
  { image: 'images/hati.jpeg',        alt: 'Sticker Pack',       title: 'Sticker Pack' },
  { image: 'images/stickerpack.jpeg', alt: 'Illustration',       title: 'Illustration' },
  { image: 'images/wallpaper.png',    alt: 'Wallpaper',          title: 'Wallpaper' },
  { image: 'images/iconpack.jpeg',    alt: 'Icon Pack',          title: 'Icon Pack' },
  { image: 'images/pastel.jpeg',      alt: 'Art 3D',             title: 'Art 3D' },
  { image: 'images/banner.jpeg',      alt: 'Desain Undangan',    title: 'Desain Undangan' },
  { image: 'images/cat.jpeg',         alt: 'Jasa Website',       title: 'Jasa Website' },
  { image: 'images/hati.jpeg',        alt: 'Karya Lainnya',      title: 'Karya Lainnya' },
]

const products = [
  { image: 'images/cat.jpeg',     alt: 'Sticker Kucing',        title: 'Cat Sticker Pack',        creator: 'Nina Studio',    price: 'Rp15.000' },
  { image: 'images/banner.jpeg',  alt: 'Sticker Love',          title: 'Love Sticker',            creator: 'Fie Studio',     price: 'Rp18.000' },
  { image: 'images/pastel.jpeg',  alt: 'Wallpaper Pastel',      title: 'Wallpaper Pastel',        creator: 'Sky Studio',     price: 'Rp20.000' },
  { image: 'images/iconpack.jpeg',alt: 'Icon Pack UI',          title: 'Icon Pack UI',            creator: 'Pixel Studio',   price: 'Rp25.000' },
  { image: 'images/pastel.jpeg',  alt: 'Art 3D Karakter',       title: 'Art 3D Karakter',         creator: 'Raka Studio',    price: 'Rp35.000' },
  { image: 'images/banner.jpeg',  alt: 'Desain Undangan Nikah', title: 'Desain Undangan Nikah',   creator: 'Aura Design',    price: 'Rp50.000' },
  { image: 'images/hati.jpeg',    alt: 'Desain Undangan Ulang', title: 'Desain Undangan Ultah',   creator: 'Aura Design',    price: 'Rp30.000' },
  { image: 'images/cat.jpeg',     alt: 'Jasa Website Undangan', title: 'Jasa Website Undangan',   creator: 'Webbie Studio',  price: 'Rp150.000' },
]

const features = [
  { title: 'Mudah Digunakan',  description: 'Cari dan beli produk digital dengan cepat.' },
  { title: 'Harga Terjangkau', description: 'Banyak pilihan produk mulai dari Rp15.000.' },
  { title: 'Kreator Lokal',    description: 'Mendukung karya ilustrator Indonesia.' },
]

// ============================================================
// COMPONENT UTAMA
// ============================================================

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart]                       = useState([])
  const [isCartOpen, setIsCartOpen]           = useState(false)

  // Tambah produk ke keranjang (cegah duplikat)
  function handleAddToCart(product) {
    const sudahAda = cart.find((item) => item.title === product.title)
    if (!sudahAda) {
      setCart([...cart, product])
    }
  }

  // Hapus produk dari keranjang
  function handleRemoveFromCart(title) {
    setCart(cart.filter((item) => item.title !== title))
  }

  function handleBeli(product) {
    setSelectedProduct(product)
  }

  return (
    <>
      <Header
        logo="Cahayakreasi"
        navLinks={navLinks}
        ctaText="Jual Karya"
        ctaLink="#kontak"
        cartCount={cart.length}
        onCartClick={() => setIsCartOpen(true)}
      />

      <Hero
        label="Marketplace Digital Karya Lokal"
        title="Temukan Karya Digital Favoritmu"
        description="Cahayakreasi adalah marketplace untuk membeli sticker, art 3D, desain undangan, jasa website undangan, illustration, dan karya digital lainnya dari kreator Indonesia."
        imageSrc="images/banner utama.jpeg"
        imageAlt="Ilustrasi sticker digital"
        primaryBtn="Jelajahi Produk"
        secondaryBtn="Mulai Jual"
      />

      <CategorySection
        title="Kategori"
        categories={categories}
      />

      <ProductSection
        title="Produk Populer"
        products={products}
        btnText="Beli"
        onBeli={handleBeli}
        onAddToCart={handleAddToCart}
      />

      <AboutSection
        title="Kenapa Cahayakreasi?"
        features={features}
      />

      <CtaSection
        title="Mulai Jual Karya Digitalmu"
        subtitle="Bergabung bersama kreator lainnya di Cahayakreasi."
        btnText="Mulai Sekarang"
        targetId="kontak"
      />

      <Footer
        brand="Cahayakreasi"
        description="Marketplace karya digital lokal — sticker, art 3D, desain undangan, jasa website, illustration, dan masih banyak lagi."
        year={2026}
        waLink="https://wa.me/6281234567890"
      />

      {/* Modal langsung beli */}
      {selectedProduct && (
        <PaymentModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Modal keranjang */}
      {isCartOpen && (
        <CartModal
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onRemove={handleRemoveFromCart}
        />
      )}
    </>
  )
}

export default App
