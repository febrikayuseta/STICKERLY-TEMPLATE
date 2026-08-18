import { useState } from 'react'

// PaymentModal menerima props:
// - product  : produk yang dibeli {title, price} (object)
// - onClose  : fungsi untuk menutup modal (function)

function PaymentModal({ product, onClose }) {
  // step 1 = form pembayaran, step 2 = sukses
  const [step, setStep] = useState(1)
  const [metodeBayar, setMetodeBayar] = useState('Transfer Bank')

  function handleBayar() {
    setStep(2)
  }

  return (
    // Overlay gelap di belakang modal
    <div className="modal-overlay" onClick={onClose}>

      {/* Box modal - onClick stopPropagation agar klik di dalam tidak menutup modal */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        {/* Tombol tutup */}
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* ===== STEP 1: Form Pembayaran ===== */}
        {step === 1 && (
          <>
            <h2 className="modal-title">Pembayaran</h2>

            <div className="modal-product">
              <p className="modal-product-name">{product.title}</p>
              <p className="modal-product-price">{product.price}</p>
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

        {/* ===== STEP 2: Sukses ===== */}
        {step === 2 && (
          <div className="modal-success">
            <div className="modal-success-icon">✓</div>
            <h2>Pembayaran Berhasil!</h2>
            <p>Terima kasih sudah membeli <strong>{product.title}</strong>.</p>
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

export default PaymentModal
