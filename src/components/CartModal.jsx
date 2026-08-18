import { useState } from 'react'

// CartModal menerima props:
// - cart    : array produk di keranjang [{title, price}]
// - onClose : fungsi untuk menutup modal (function)
// - onRemove: fungsi untuk hapus item dari keranjang (function)

function CartModal({ cart, onClose, onRemove }) {
  // step 1 = checklist, step 2 = pilih metode bayar, step 3 = sukses
  const [step, setStep] = useState(1)

  // checkedItems menyimpan title produk yang dicentang
  const [checkedItems, setCheckedItems] = useState([])
  const [metodeBayar, setMetodeBayar]   = useState('Transfer Bank')

  function handleCheck(title) {
    if (checkedItems.includes(title)) {
      // Kalau sudah dicentang → hapus dari list
      setCheckedItems(checkedItems.filter((t) => t !== title))
    } else {
      // Kalau belum → tambahkan ke list
      setCheckedItems([...checkedItems, title])
    }
  }

  function handleLanjut() {
    setStep(2)
  }

  function handleBayar() {
    setStep(3)
  }

  // Produk yang dicentang saja
  const selectedItems = cart.filter((item) => checkedItems.includes(item.title))

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose}>✕</button>

        {/* ===== STEP 1: Checklist Keranjang ===== */}
        {step === 1 && (
          <>
            <h2 className="modal-title">🛒 Keranjang Saya</h2>

            {cart.length === 0 ? (
              <p className="cart-empty">Keranjang masih kosong.</p>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((item) => (
                    <label key={item.title} className="cart-item">
                      <input
                        type="checkbox"
                        checked={checkedItems.includes(item.title)}
                        onChange={() => handleCheck(item.title)}
                      />
                      <div className="cart-item-info">
                        <p className="cart-item-title">{item.title}</p>
                        <p className="cart-item-price">{item.price}</p>
                      </div>
                      <button
                        className="cart-item-remove"
                        onClick={() => onRemove(item.title)}
                      >
                        🗑
                      </button>
                    </label>
                  ))}
                </div>

                <button
                  className="btn btn--primary modal-btn"
                  onClick={handleLanjut}
                  disabled={checkedItems.length === 0}
                >
                  Beli yang Dipilih ({checkedItems.length})
                </button>
              </>
            )}
          </>
        )}

        {/* ===== STEP 2: Pilih Metode Bayar ===== */}
        {step === 2 && (
          <>
            <h2 className="modal-title">Metode Pembayaran</h2>

            <div className="modal-product">
              {selectedItems.map((item) => (
                <div key={item.title} className="cart-summary-item">
                  <p className="modal-product-name">{item.title}</p>
                  <p className="modal-product-price">{item.price}</p>
                </div>
              ))}
            </div>

            <p className="modal-label">Pilih Metode Pembayaran:</p>
            <div className="modal-methods">
              {['Transfer Bank', 'QRIS', 'GoPay', 'OVO'].map((metode) => (
                <label key={metode} className="modal-method-option">
                  <input
                    type="radio"
                    name="metode"
                    value={metode}
                    checked={metodeBayar === metode}
                    onChange={() => setMetodeBayar(metode)}
                  />
                  {metode}
                </label>
              ))}
            </div>

            <button className="btn btn--primary modal-btn" onClick={handleBayar}>
              Bayar Sekarang
            </button>
          </>
        )}

        {/* ===== STEP 3: Sukses ===== */}
        {step === 3 && (
          <div className="modal-success">
            <div className="modal-success-icon">✓</div>
            <h2>Pembayaran Berhasil!</h2>
            <p>Terima kasih sudah berbelanja di Sticker Fie.</p>
            <p>Dibayar via <strong>{metodeBayar}</strong>.</p>
            <button className="btn btn--primary modal-btn" onClick={onClose}>
              Selesai
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default CartModal
