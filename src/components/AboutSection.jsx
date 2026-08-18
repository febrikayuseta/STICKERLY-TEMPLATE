// AboutSection menerima props:
// - title    : judul section (string)
// - features : array keunggulan [{title, description}]

function AboutSection({ title, features }) {
  return (
    <section className="about">
      <div className="container">

        <h2 className="section-title">{title}</h2>

        <div className="about__grid">
          {/* Loop setiap fitur */}
          {features.map((item) => (
            <div key={item.title} className="about__card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AboutSection
