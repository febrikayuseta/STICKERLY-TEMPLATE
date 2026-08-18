// CategoryCard menerima props:
// - image : path gambar kategori (string)
// - alt   : teks alt gambar (string)
// - title : nama kategori (string)

function CategoryCard({ image, alt, title }) {
  return (
    <div className="category__card">
      <img src={image} alt={alt} />
      <h3>{title}</h3>
    </div>
  )
}

export default CategoryCard
