import homeHero from './assets/image_20261016_143036.jpg'
import './App.css'

function App() {
  return (
    <main className="home-page">
      <img
        src={homeHero}
        className="home-hero"
        alt="Diplo Averma brightening cream treatment"
      />
    </main>
  )
}

export default App
