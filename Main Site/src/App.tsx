import homeHero from './assets/image_20261016_143036.jpg'
import './App.css'

function App() {
  return (
    <main className="home-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Diplopharma home">
          diplopharma
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>
      </header>
      <img
        src={homeHero}
        className="home-hero"
        alt="Diplo Averma brightening cream treatment"
      />
      <footer className="site-footer">
        <div className="footer-grid">
          <section className="footer-column">
            <h2>Diplopharma</h2>
            <p>huuuuuuuuu.</p>
          </section>
          <section className="footer-column">
            <h2>Explore</h2>
            <a href="#products">Products</a>
            <a href="#about">About us</a>
          </section>
          <section className="footer-column">
            <h2>Contact</h2>
            <a href="mailto:info@diplopharma.com">info@diplopharma.com</a>
          </section>
        </div>
      </footer>
    </main>
  )
}

export default App
