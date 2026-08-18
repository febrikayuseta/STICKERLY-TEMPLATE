import CategoryCard from './CategoryCard'

// CategorySection menerima props:
// - title      : judul section (string)
// - categories : array data kategori [{image, alt, title}]

function CategorySection({ title, categories }) {
  return (
    <section className="category" id="kategori">
      <div className="container">

        <h2 className="section-title">{title}</h2>

        <div className="category__grid">
          {/* Loop setiap kategori dan render CategoryCard */}
          {categories.map((item) => (
            <CategoryCard
              key={item.title}
              image={item.image}
              alt={item.alt}
              title={item.title}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default CategorySection
