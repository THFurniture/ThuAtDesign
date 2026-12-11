import { imageAttributes } from "../../image-attributes";
const companies = [
  { name: "The One Home Staging", url: "https://www.theonestaging.com/", detail: "Transforms vacant properties into inviting, memorable homes through carefully selected furnishings, art and finishing details." },
  { name: "TH Furniture", url: "https://www.thufurniture.ca/", detail: "Extends Thu’s design perspective into the pieces we live with every day: character, function and a refined finish." },
  { name: "Thu Edition", url: "https://www.thufinefurniture.ca", detail: "A collection of furniture rooted in classic forms, with distinctive upholstery and options to make each piece your own." },
  { name: "THU Luxury Homes", url: "https://www.thuluxuryhomes.ca/", detail: "Reflects Thu’s vision for exceptional living, where design, comfort and lasting appeal come together." },
  { name: "THU Design Projects", url: "https://www.thudesignprojects.ca/", detail: "A creative space for interiors shaped around the people who use them, brought to life through thoughtful choices in furniture, materials and detail." },
  { name: "Happy Wall Gallery", url: "https://www.happywallgallery.ca/", detail: "Celebrates the power of art to change how a space feels, bringing personality, colour and a sense of discovery to the walls around us." },
];

export function HomePage() {
  return <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="THU AT DESIGN home">THU <span>AT</span> DESIGN</a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#companies">Companies</a><a href="#press">Press</a></nav>
    </header>
    <main id="top">
      <section className="hero" aria-label="THU AT DESIGN">
        <img {...imageAttributes("/images/home/hero-image.webp")} className="hero-image" src="/images/home/hero-image.webp" alt="Warm contemporary interior with sculptural furniture" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-content"><p className="eyebrow">A world of considered design</p><h1>THU AT<br />DESIGN</h1><p className="hero-description">Spaces, objects and experiences shaped by an enduring appreciation for beauty.</p></div>
      </section>
      <section id="about" className="content-section intro-section">
        <div><p className="section-index">01 / THE DESIGNER</p><h2>Meet Thu.</h2></div>
        <div className="intro-copy">
          <p>For more than 20 years, Thu Watson has transformed homes through staging and design. Working on approximately 70 properties each year, she has developed an instinct for seeing what a space could become—and helping others see it too.</p>
          <p>Thu believes a home should create a connection from the moment someone walks in. She considers its architecture, its light and the people who might live there, then brings together furniture, art and carefully chosen details to tell its story.</p>
          <p>Her perspective has appeared in newspaper coverage and in <em>Vancouver Signature Interiors</em>, a book showcasing projects by leading interior designers.</p>
          <div className="signature">Thu</div>
        </div>
      </section>
      <section id="companies" className="content-section companies-section">
        <div className="companies-heading"><div><p className="section-index">02 / THE COMPANIES</p><h2>A creative world.</h2></div><p className="section-lede">Our ventures share a point of view: design that feels personal, refined and lasting.</p></div>
        <div className="company-list">{companies.map((company) => <a className="company-row" href={company.url} target="_blank" rel="noreferrer" key={company.name}><h3>{company.name}</h3><p>{company.detail}</p></a>)}</div>
      </section>
      <section className="closing-section"><p className="eyebrow">THU AT DESIGN</p><h2>Design is in<br />the details.</h2><span className="closing-line" aria-hidden="true" /></section>
      <section id="press" className="content-section press-section">
        <div className="press-heading">
          <div><p className="section-index">03 / PRESS</p><h2>In conversation.</h2></div>
          <p className="section-lede">A closer look at Thu’s approach to creating homes with character, warmth and a point of view.</p>
        </div>
        <div className="press-video">
          <iframe
            src="https://www.youtube.com/embed/CI3xr0evdg0?si=o09Fao1lgTCksvVy"
            title="Thu Watson on design and interiors"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            allowFullScreen
          />
        </div>
        <div className="book-feature">
          <img {...imageAttributes("/images/home/book.webp", "(max-width: 640px) 250px, 260px")} loading="lazy" src="/images/home/book.webp" alt="Cover of Vancouver Signature Interiors" />
          <div>
            <p className="section-index">PUBLICATION</p>
            <h3>Vancouver Signature Interiors</h3>
            <p>Thu is the author of a collection of interior design projects featuring the work and perspective of different artists and leading designers.</p>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><span>© 2026 THU AT DESIGN</span><span>CONTEMPORARY INTERIORS · CURATED LIVING</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}
